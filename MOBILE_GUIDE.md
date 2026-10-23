# GoBabyGo Cabs — Mobile App Guide (Android & iOS)

This guide covers how to run the **GBG Cabs** application on both **Android** and **iOS** devices using the newly configured **Capacitor Native Runtime** and **Progressive Web App (PWA)** setup.

---

## Architecture Overview

1. **Native Mobile Shell**: Powered by `@capacitor/core`, `@capacitor/android`, and `@capacitor/ios`.
2. **Instant PWA Mode**: Complete with `manifest.webmanifest`, iOS standalone tags, splash icons, and full-screen navigation for instant testing on any iPhone/Android without an app store.
3. **Smart Network Bridge**: [api.js](file:///a:/GBGCabs/api.js) automatically resolves `10.0.2.2:8000` for Android emulators and host IPs for physical devices over Wi-Fi.

---

## 1. Quick Mobile Scripts

| Command | Action |
|---|---|
| `npm run dev:mobile` | Starts Vite dev server exposed on local network (`http://192.168.2.106:5173`) |
| `npm run server:mobile` | Starts PHP backend reachable on local network (`http://192.168.2.106:8000`) |
| `npm run cap:sync` | Builds Vite (`npm run build`) and copies assets to Android & iOS folders |
| `npm run android:open` | Opens the Android project in **Android Studio** (`A:\ANDROID`) |
| `npm run android:run` | Deploys directly to a connected Android emulator or USB phone |
| `npm run ios:open` | Opens the iOS project in Xcode (macOS) |

---

## 2. Running on Android

### Option A: Via Android Studio (Recommended)
1. In your terminal, run:
   ```bash
   npm run android:open
   ```
2. Android Studio (installed at `A:\ANDROID`) will launch with `a:\GBGCabs\android`.
3. In Android Studio, select your virtual device (e.g. `Pixel_9`) or plug in an Android phone via USB with USB Debugging enabled.
4. Click the green **Run ▶** button.
5. The GBG Cabs native app will install and boot!

### Option B: Command Line (CLI)
Make sure your emulator or USB device is attached (`adb devices`), then run:
```bash
npx cap run android
```

---

## 3. Running on iOS

### Option A: Instant iPhone/iPad Testing (PWA - No Mac Required)
Because Windows cannot run native Xcode simulators directly, you can run the full standalone app on your iPhone immediately over Wi-Fi:

1. In terminal 1, start the mobile-ready frontend:
   ```bash
   npm run dev:mobile
   ```
2. In terminal 2, start the mobile-ready backend:
   ```bash
   npm run server:mobile
   ```
3. Connect your iPhone to the **same Wi-Fi network**.
4. On your iPhone, open **Safari** and go to:
   ```
   http://192.168.2.106:5173
   ```
5. Tap the **Share** button (box with upward arrow) at the bottom of Safari.
6. Tap **"Add to Home Screen"** and press **Add**.
7. Tap the newly created **GBG Cabs** icon on your home screen. It launches in **standalone mode** (no browser URL bar, custom splash, full-screen native feel).

### Option B: Native iOS Xcode Build (Requires macOS or Cloud Build)
The native iOS project has been generated in [ios/](file:///a:/GBGCabs/ios).
- If you have a Mac: Copy the project or git repo, run `npm install`, then run `npm run ios:open` to launch Xcode.
- Cloud builds: Compatible with **Ionic Appflow**, **EAS Build**, or **GitHub Actions** for compiling `.ipa` files.

---

## 4. Live Reload During Mobile Development

Want changes in your code to reflect instantly on your phone or emulator without rebuilding every time?

1. Open [capacitor.config.json](file:///a:/GBGCabs/capacitor.config.json).
2. Point the `server.url` to your computer's local IP address:
   ```json
   {
     "appId": "com.gbgcabs.app",
     "appName": "GBG Cabs",
     "webDir": "dist",
     "server": {
       "url": "http://192.168.2.106:5173",
       "cleartext": true
     }
   }
   ```
3. Run `npx cap copy` once.
4. Now, any change you save in [LuxuryWatchStore.jsx](file:///a:/GBGCabs/LuxuryWatchStore.jsx) or [GBGModals.jsx](file:///a:/GBGCabs/GBGModals.jsx) updates live on your phone screen!
5. When ready for final production release, remove `"url"` from `capacitor.config.json` and run `npm run cap:sync`.
