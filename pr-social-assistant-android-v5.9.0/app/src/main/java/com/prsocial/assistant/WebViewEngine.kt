package com.prsocial.assistant

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Bitmap
import android.os.Handler
import android.os.Looper
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONObject

data class BotLiveState(
    val status: String = "ARRÊTÉ",
    val badge: String = "Prêt",
    val message: String = "Ouvrez PR.Social & Instagram pour vous connecter",
    val follows: Int = 0,
    val likes: Int = 0,
    val sessionEarnings: Double = 0.0,
    val todayEarnings: Double = 0.0
)

class WebViewEngine private constructor(private val appContext: Context) {
    private val mainHandler = Handler(Looper.getMainLooper())

    var liveState: BotLiveState = BotLiveState()
        private set

    var onStateChanged: ((BotLiveState) -> Unit)? = null
    var onRequestTabSwitch: ((String) -> Unit)? = null

    val prSocialWebView: BackgroundWebView = createConfiguredWebView("pr")
    val instagramWebView: BackgroundWebView = createConfiguredWebView("ig")

    private val pageHooksJs: String by lazy { loadAsset("bot/page-hooks.js") }
    private val bridgeJs: String by lazy { loadAsset("bot/android-bridge.js") }
    private val engineJs: String by lazy { loadAsset("bot/bot-engine.js") }

    init {
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(prSocialWebView, true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(instagramWebView, true)
        prSocialWebView.loadUrl(PR_TASKS_URL)
        instagramWebView.loadUrl(IG_HOME_URL)
    }

    private fun loadAsset(path: String): String {
        return try {
            appContext.assets.open(path).bufferedReader(Charsets.UTF_8).use { it.readText() }
        } catch (_: Exception) {
            ""
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun createConfiguredWebView(tabKey: String): BackgroundWebView {
        val wv = BackgroundWebView(appContext)
        wv.layoutParams = ViewGroup.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
        )

        val settings = wv.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.javaScriptCanOpenWindowsAutomatically = false
        settings.setSupportMultipleWindows(false)
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.mediaPlaybackRequiresUserGesture = false

        // Retire "; wv" pour éviter le blocage des connexions Instagram / PR.Social
        val defaultUa = settings.userAgentString ?: ""
        if (defaultUa.contains("; wv")) {
            settings.userAgentString = defaultUa.replace("; wv", "")
        }

        wv.addJavascriptInterface(BotBridge(appContext, tabKey, this), "PRSocialAndroid")
        wv.webChromeClient = WebChromeClient()
        wv.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val url = request?.url?.toString() ?: return false
                // Garde les liens Instagram à l'intérieur de l'application
                if (tabKey == "pr" && url.matches(Regex("https?://(?:www\\.)?(?:instagram\\.com|instagr\\.am)/.*", RegexOption.IGNORE_CASE))) {
                    openInstagramUrl(url, false)
                    return true
                }
                if (url.startsWith("intent://") || url.startsWith("instagram://")) {
                    return true
                }
                return false
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                super.onPageStarted(view, url, favicon)
                injectEarlyScripts(view, url)
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                CookieManager.getInstance().flush()
                injectBotEngine(view, url)
            }
        }
        return wv
    }

    private fun isSupportedHost(url: String?): Boolean {
        if (url.isNullOrBlank()) return false
        return url.startsWith("https://pr.social") ||
            url.startsWith("https://www.pr.social") ||
            url.startsWith("https://instagram.com") ||
            url.startsWith("https://www.instagram.com")
    }

    private fun injectEarlyScripts(view: WebView?, url: String?) {
        if (view == null || !isSupportedHost(url)) return
        if (pageHooksJs.isNotEmpty()) view.evaluateJavascript(pageHooksJs, null)
        if (bridgeJs.isNotEmpty()) view.evaluateJavascript(bridgeJs, null)
    }

    private fun injectBotEngine(view: WebView?, url: String?) {
        if (view == null || !isSupportedHost(url)) return
        if (bridgeJs.isNotEmpty()) view.evaluateJavascript(bridgeJs, null)
        if (engineJs.isNotEmpty()) view.evaluateJavascript(engineJs, null)
    }

    fun openInstagramUrl(url: String, switchToTab: Boolean) {
        if (url.isBlank()) return
        instagramWebView.resumeTimers()
        instagramWebView.loadUrl(url)
        if (switchToTab) {
            onRequestTabSwitch?.invoke("instagram")
        }
    }

    fun closeInstagramTab() {
        // Garde les cookies Instagram intacts, vide simplement la page active
        instagramWebView.loadUrl("about:blank")
    }

    fun broadcastStorageChange(sourceTab: String, key: String, jsonValue: String?) {
        val target = if (sourceTab == "pr") instagramWebView else prSocialWebView
        val safeKey = JSONObject.quote(key)
        val safeVal = if (jsonValue == null) "null" else JSONObject.quote(jsonValue)
        val js = "if (globalThis.__prAndroidOnValueChanged) globalThis.__prAndroidOnValueChanged($safeKey, $safeVal);"
        mainHandler.post {
            target.evaluateJavascript(js, null)
        }
    }

    fun deliverXhrResult(sourceTab: String, quotedId: String, quotedPayload: String) {
        val target = if (sourceTab == "pr") prSocialWebView else instagramWebView
        val js = "if (globalThis.__prAndroidOnXhrResult) globalThis.__prAndroidOnXhrResult($quotedId, $quotedPayload);"
        target.evaluateJavascript(js, null)
    }

    fun sendCommandToPr(cmd: String, patchJson: String? = null) {
        val safeCmd = JSONObject.quote(cmd)
        val safePatch = if (patchJson == null) "null" else JSONObject.quote(patchJson)
        mainHandler.post {
            prSocialWebView.evaluateJavascript(
                "if (globalThis.__prAndroidCommand) globalThis.__prAndroidCommand($safeCmd, $safePatch);",
                null
            )
        }
    }

    fun updateLiveState(state: BotLiveState) {
        liveState = state
        mainHandler.post {
            onStateChanged?.invoke(state)
        }
    }

    fun keepAlivePulse() {
        mainHandler.post {
            prSocialWebView.resumeTimers()
            instagramWebView.resumeTimers()
            prSocialWebView.evaluateJavascript("if (window.bgTimer && window.bgTimer.flushDue) window.bgTimer.flushDue();", null)
        }
    }

    companion object {
        const val PR_TASKS_URL = "https://pr.social/tasks"
        const val IG_HOME_URL = "https://www.instagram.com/"

        @Volatile
        private var instance: WebViewEngine? = null

        fun get(context: Context): WebViewEngine {
            return instance ?: synchronized(this) {
                instance ?: WebViewEngine(context.applicationContext).also { instance = it }
            }
        }
    }
}
