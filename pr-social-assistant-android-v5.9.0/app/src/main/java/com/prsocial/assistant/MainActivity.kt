package com.prsocial.assistant

import android.Manifest
import android.annotation.SuppressLint
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.PowerManager
import android.provider.Settings
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import java.util.Locale

class MainActivity : AppCompatActivity() {
    private lateinit var engine: WebViewEngine

    private lateinit var containerPr: FrameLayout
    private lateinit var containerIg: FrameLayout
    private lateinit var containerSettings: ScrollView

    private lateinit var tabPr: Button
    private lateinit var tabIg: Button
    private lateinit var tabSettings: Button

    private lateinit var tvTopStatus: TextView
    private lateinit var tvTopStats: TextView
    private lateinit var tvLastMessage: TextView
    private lateinit var btnQuickStart: Button
    private lateinit var btnQuickPause: Button
    private lateinit var btnToggleService: Button

    private var currentTab = "pr"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        engine = WebViewEngine.get(this)

        containerPr = findViewById(R.id.containerPrSocial)
        containerIg = findViewById(R.id.containerInstagram)
        containerSettings = findViewById(R.id.containerSettings)

        tabPr = findViewById(R.id.tabPrSocial)
        tabIg = findViewById(R.id.tabInstagram)
        tabSettings = findViewById(R.id.tabSettings)

        tvTopStatus = findViewById(R.id.tvTopStatus)
        tvTopStats = findViewById(R.id.tvTopStats)
        tvLastMessage = findViewById(R.id.tvLastMessage)
        btnQuickStart = findViewById(R.id.btnQuickStart)
        btnQuickPause = findViewById(R.id.btnQuickPause)
        btnToggleService = findViewById(R.id.btnToggleService)

        attachWebView(engine.prSocialWebView, containerPr)
        attachWebView(engine.instagramWebView, containerIg)

        tabPr.setOnClickListener { switchTab("pr") }
        tabIg.setOnClickListener { switchTab("instagram") }
        tabSettings.setOnClickListener { switchTab("settings") }

        btnQuickStart.setOnClickListener {
            ensureServiceStarted()
            engine.sendCommandToPr("toggleStart")
        }
        btnQuickPause.setOnClickListener {
            engine.sendCommandToPr("togglePause")
        }

        btnToggleService.setOnClickListener {
            if (BotForegroundService.isRunning) {
                val i = Intent(this, BotForegroundService::class.java).apply {
                    action = BotForegroundService.ACTION_STOP_SERVICE
                }
                startService(i)
                btnToggleService.text = "Activer le service arrière-plan"
            } else {
                ensureServiceStarted()
                btnToggleService.text = "Arrêter le service arrière-plan"
            }
        }

        findViewById<Button>(R.id.btnBatteryOpt).setOnClickListener { requestIgnoreBatteryOptimizations() }
        findViewById<Button>(R.id.btnSyncTasks).setOnClickListener { engine.sendCommandToPr("sync") }
        findViewById<Button>(R.id.btnReloadPr).setOnClickListener {
            engine.prSocialWebView.loadUrl(WebViewEngine.PR_TASKS_URL)
            switchTab("pr")
        }
        findViewById<Button>(R.id.btnReloadIg).setOnClickListener {
            engine.instagramWebView.loadUrl(WebViewEngine.IG_HOME_URL)
            switchTab("instagram")
        }

        engine.onStateChanged = { state -> renderLiveState(state) }
        engine.onRequestTabSwitch = { tab -> switchTab(tab) }
        renderLiveState(engine.liveState)

        requestNotificationPermissionIfNeeded()
        ensureServiceStarted()

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                when {
                    currentTab == "instagram" && engine.instagramWebView.canGoBack() -> engine.instagramWebView.goBack()
                    currentTab == "pr" && engine.prSocialWebView.canGoBack() -> engine.prSocialWebView.goBack()
                    else -> moveTaskToBack(true) // Reste actif en arrière-plan au lieu de fermer
                }
            }
        })
    }

    private fun attachWebView(wv: View, parent: FrameLayout) {
        (wv.parent as? ViewGroup)?.removeView(wv)
        parent.addView(wv)
    }

    private fun switchTab(tab: String) {
        currentTab = tab
        containerPr.visibility = if (tab == "pr") View.VISIBLE else View.GONE
        containerIg.visibility = if (tab == "instagram") View.VISIBLE else View.GONE
        containerSettings.visibility = if (tab == "settings") View.VISIBLE else View.GONE

        val activeColor = ContextCompat.getColor(this, R.color.pr_accent)
        val mutedColor = ContextCompat.getColor(this, R.color.pr_muted)
        tabPr.setTextColor(if (tab == "pr") activeColor else mutedColor)
        tabIg.setTextColor(if (tab == "instagram") activeColor else mutedColor)
        tabSettings.setTextColor(if (tab == "settings") activeColor else mutedColor)
    }

    private fun renderLiveState(state: BotLiveState) {
        tvTopStatus.text = "PR.Social • ${state.status} • ${state.badge}"
        tvTopStats.text = String.format(
            Locale.US,
            "Follows %d · Likes %d · +$%.4f · Jour $%.2f",
            state.follows,
            state.likes,
            state.sessionEarnings,
            state.todayEarnings
        )
        tvLastMessage.text = "Journal : ${state.message}"
        btnQuickStart.text = if (state.status == "ARRÊTÉ") "Start" else "Stop"
        btnQuickPause.text = if (state.status == "PAUSE") "Go" else "Pause"
        btnToggleService.text = if (BotForegroundService.isRunning) {
            "Arrêter le service arrière-plan"
        } else {
            "Activer le service arrière-plan"
        }
    }

    private fun ensureServiceStarted() {
        val intent = Intent(this, BotForegroundService::class.java)
        ContextCompat.startForegroundService(this, intent)
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED
            ) {
                ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.POST_NOTIFICATIONS), 101)
            }
        }
    }

    @SuppressLint("BatteryLife")
    private fun requestIgnoreBatteryOptimizations() {
        try {
            val pm = getSystemService(POWER_SERVICE) as? PowerManager ?: return
            if (!pm.isIgnoringBatteryOptimizations(packageName)) {
                val intent = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS).apply {
                    data = Uri.parse("package:$packageName")
                }
                startActivity(intent)
            }
        } catch (_: Exception) {}
    }

    override fun onDestroy() {
        // Détache les WebViews sans les détruire : le BotForegroundService continue en arrière-plan
        (engine.prSocialWebView.parent as? ViewGroup)?.removeView(engine.prSocialWebView)
        (engine.instagramWebView.parent as? ViewGroup)?.removeView(engine.instagramWebView)
        super.onDestroy()
    }
}
