# RS AI — Always With You

A starter project for the RS AI website and Android app, using the supplied RS AI logo.

## What is included
- Responsive Bengali-first chat UI in `www/`
- PWA manifest
- Express backend proxy in `server/` (keeps the AI API key on the server)
- Capacitor configuration for generating an Android Studio project

## Run the website locally
1. Install Node.js 20 or later.
2. Run `npm install`
3. Copy `server/.env.example` to `server/.env` and add your AI provider API key.
4. Run `npm start`
5. Open `http://localhost:3000`

Do not put an API key in `www/app.js` or any Android client code.

## Create the Android project
1. Run `npm install`
2. Run `npx cap add android`
3. Run `npx cap sync android`
4. Run `npx cap open android`
5. In Android Studio, build an APK or AAB.

Before building Android, set `window.RS_AI_API_BASE` in `www/config.js` to your deployed HTTPS backend URL. Do not ship a private API key inside the APK.

## Important
This is the first working UI/backend scaffold, not a finished production AI service. The chat UI works, but real AI replies require a valid provider API key and a deployed backend. Authentication, database-backed chat history, voice, image understanding, admin tools, and payments are not included yet.

## About the supplied ZIP
The provided `RS AI.zip` contains an unpacked Android APK structure (DEX files, Android resources and packaged assets), not a normal editable Android Studio source project. Some bundled web assets can be inspected, but the original app cannot safely be rebuilt as a clean source project from this archive alone. This RS AI project is a fresh implementation scaffold.


## Android app launching and voice
- `android-native/` contains a Capacitor Android plugin template for listing installed apps with launcher activities, opening a selected app, and speaking replies with Android Text-to-Speech.
- After `npx cap add android`, copy `RSAssistantPlugin.java` into the matching Android app Java package and register it in `MainActivity` as shown in `MainActivity.java.example`.
- This lists apps that expose a launcher activity and are visible to the Android package manager. It cannot open apps that are not installed, hidden, disabled, or do not provide a launchable activity. Android and Google Play visibility/privacy rules still apply.
- Voice quality and voice gender depend on the voices installed on the phone. The user can select a preferred Bengali voice in Android Text-to-Speech settings. A natural-sounding voice cannot be guaranteed by the app alone.
- The AI can answer broadly only when connected to a capable model through the backend. No AI can guarantee correct answers to every possible question; verify important information.
- Do not request every Android permission by default. Ask only when a feature needs it and explain why; the user must grant runtime/special permissions.


## API key settings (v3 update)
- Open Settings in the website and choose Gemini or OpenAI.
- Create a key from the provider link shown, paste it, then press Verify & Save.
- The key is held in `sessionStorage` for the current browser tab/session and sent to the backend only when verifying or chatting. It is not persisted in the server `.env`.
- Use HTTPS in production. Do not use this on shared devices; clear the browser session when finished. For a public multi-user product, add authentication, quotas, abuse protection, and a secure per-user secret store before launch.
