package com.prsocial.assistant

import android.content.Context
import android.content.SharedPreferences
import android.os.Handler
import android.os.Looper
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

class BotBridge(
    context: Context,
    private val sourceTab: String,
    private val engine: WebViewEngine
) {
    private val prefs: SharedPreferences =
        context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
    private val mainHandler = Handler(Looper.getMainLooper())
    private val ioExecutor = Executors.newCachedThreadPool()

    @JavascriptInterface
    fun getValue(key: String): String {
        return prefs.getString(key, MISSING_SENTINEL) ?: MISSING_SENTINEL
    }

    @JavascriptInterface
    fun setValue(key: String, jsonValue: String) {
        prefs.edit().putString(key, jsonValue).apply()
        engine.broadcastStorageChange(sourceTab, key, jsonValue)
    }

    @JavascriptInterface
    fun removeValue(key: String) {
        prefs.edit().remove(key).apply()
        engine.broadcastStorageChange(sourceTab, key, null)
    }

    @JavascriptInterface
    fun openIgTab(url: String, active: Boolean) {
        mainHandler.post {
            engine.openInstagramUrl(url, active)
        }
    }

    @JavascriptInterface
    fun closeIgTab() {
        mainHandler.post {
            engine.closeInstagramTab()
        }
    }

    @JavascriptInterface
    fun showIgTab() {
        mainHandler.post {
            engine.onRequestTabSwitch?.invoke("instagram")
        }
    }

    @JavascriptInterface
    fun updateNotification(
        status: String,
        badge: String,
        message: String,
        follows: Int,
        likes: Int,
        sessionEarnings: Double,
        todayEarnings: Double
    ) {
        val state = BotLiveState(
            status = status,
            badge = badge,
            message = message,
            follows = follows,
            likes = likes,
            sessionEarnings = sessionEarnings,
            todayEarnings = todayEarnings
        )
        engine.updateLiveState(state)
    }

    @JavascriptInterface
    fun xmlHttpRequest(
        reqId: String,
        method: String,
        urlStr: String,
        headersJson: String,
        data: String,
        timeoutMs: Int
    ) {
        ioExecutor.execute {
            val result = JSONObject()
            var conn: HttpURLConnection? = null
            try {
                val url = URL(urlStr)
                val connection = (url.openConnection() as HttpURLConnection).apply {
                    requestMethod = method.ifBlank { "GET" }
                    connectTimeout = timeoutMs.coerceIn(2000, 30000)
                    readTimeout = timeoutMs.coerceIn(2000, 30000)
                    instanceFollowRedirects = true
                }
                conn = connection

                // Injecte automatiquement les cookies persistés (PR.Social & Instagram)
                val cookies = CookieManager.getInstance().getCookie(urlStr)
                if (!cookies.isNullOrBlank()) {
                    connection.setRequestProperty("Cookie", cookies)
                }

                if (headersJson.isNotBlank()) {
                    val hdrs = JSONObject(headersJson)
                    val keys = hdrs.keys()
                    while (keys.hasNext()) {
                        val k = keys.next()
                        connection.setRequestProperty(k, hdrs.optString(k))
                    }
                }

                if (data.isNotEmpty() && connection.requestMethod != "GET" && connection.requestMethod != "HEAD") {
                    connection.doOutput = true
                    OutputStreamWriter(connection.outputStream, Charsets.UTF_8).use { writer ->
                        writer.write(data)
                        writer.flush()
                    }
                }

                val code = connection.responseCode
                val stream = if (code >= 400) connection.errorStream else connection.inputStream
                val body = if (stream != null) {
                    BufferedReader(InputStreamReader(stream, Charsets.UTF_8)).use { it.readText() }
                } else ""

                val headerLines = StringBuilder()
                connection.headerFields?.forEach { (k, vals) ->
                    if (k != null && vals != null) {
                        for (v in vals) {
                            headerLines.append(k).append(": ").append(v).append("\r\n")
                        }
                    }
                }

                result.put("status", code)
                result.put("responseText", body)
                result.put("responseHeaders", headerLines.toString())
                result.put("finalUrl", connection.url?.toString() ?: urlStr)
            } catch (e: Exception) {
                result.put("error", true)
                result.put("timeout", e is java.net.SocketTimeoutException)
                result.put("status", 0)
                result.put("responseText", "")
                result.put("responseHeaders", "")
            } finally {
                conn?.disconnect()
            }

            val payload = JSONObject.quote(result.toString())
            val safeId = JSONObject.quote(reqId)
            mainHandler.post {
                engine.deliverXhrResult(sourceTab, safeId, payload)
            }
        }
    }

    companion object {
        const val PREFS_NAME = "prsocial_bot_prefs"
        const val MISSING_SENTINEL = "__PR_MISSING__"
    }
}
