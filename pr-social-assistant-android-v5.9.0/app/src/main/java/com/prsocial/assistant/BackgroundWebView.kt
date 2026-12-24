package com.prsocial.assistant

import android.content.Context
import android.view.View
import android.webkit.WebView

/**
 * WebView persistante qui continue d'exécuter les timers JS, MutationObservers et requêtes
 * même lorsque l'utilisateur bascule vers une autre application ou éteint l'écran.
 */
class BackgroundWebView(context: Context) : WebView(context) {
    override fun onWindowVisibilityChanged(visibility: Int) {
        // Maintient le moteur Chromium actif en arrière-plan (ne met pas en veille les tâches)
        super.onWindowVisibilityChanged(View.VISIBLE)
    }

    override fun onVisibilityChanged(changedView: View, visibility: Int) {
        super.onVisibilityChanged(changedView, View.VISIBLE)
    }
}
