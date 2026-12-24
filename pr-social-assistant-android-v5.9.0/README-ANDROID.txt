PR.Social Assistant — Application Android Native (v5.9.0)
================================================================

Cette application combine PR.Social + Instagram + le moteur du bot v5.9.0
dans une seule application Android avec service arrière-plan (Foreground Service + WakeLock).

IMPORTANT — STRUCTURE DU ZIP :
Tous les fichiers sont placés DIRECTEMENT à la racine de ce ZIP (aucun dossier parent) :
  - settings.gradle.kts, build.gradle.kts, gradle.properties
  - gradlew, gradlew.bat, gradle/wrapper/gradle-wrapper.properties
  - .github/workflows/main.yml
  - app/build.gradle.kts, app/src/main/AndroidManifest.xml, ...

OPTION A — COMPILER L'APK SUR GITHUB ACTIONS (SANS ANDROID STUDIO) :
1. Créez un dépôt privé gratuit sur GitHub.
2. Décompressez ce ZIP et envoyez TOUS les fichiers et dossiers (y compris le dossier
   caché .github/) directement à la racine du dépôt GitHub.
   Astuce : via Git, faites simplement `git add -A && git commit -m "Init" && git push`.
   Si vous uploadez par navigateur, affichez les fichiers cachés (Ctrl+H / Cmd+Shift+.)
   et ne glissez pas le dossier parent — glissez son contenu !
3. Allez dans l'onglet « Actions » sur GitHub : le workflow « Build Android APK »
   (.github/workflows/main.yml) se lance automatiquement (ou cliquez sur Run workflow).
4. Après ~3 minutes, téléchargez l'artifact « app-debug » et installez l'APK sur Android.

OPTION B — COMPILER AVEC ANDROID STUDIO :
1. Décompressez ce ZIP dans un dossier (ex. Documents/PRSocialAssistantAndroid).
2. Ouvrez Android Studio -> Open -> sélectionnez ce dossier.
3. Laissez Gradle synchroniser (Gradle 8.7 / AGP 8.5.2 / Kotlin 1.9.24 / SDK 34).
4. Build -> Build Bundle(s) / APK(s) -> Build APK(s).
5. Récupérez l'APK dans app/build/outputs/apk/debug/app-debug.apk.

PREMIER LANCEMENT SUR TÉLÉPHONE :
1. Ouvrez l'onglet « PR.Social » et connectez-vous à votre compte PR.Social.
2. Ouvrez l'onglet « Instagram » et connectez-vous une seule fois à votre compte Instagram.
3. Ouvrez l'onglet « Contrôle » -> appuyez sur « Désactiver l'optimisation batterie ».
4. Revenez sur PR.Social et appuyez sur « Start » : vous pouvez maintenant quitter l'app !
