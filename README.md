# 🌱 Thulir Park — Android app

Thulir Park is split into three repositories:

| Repo | What |
|---|---|
| [thulir-park-api](https://github.com/Hariharan191/thulir-park-api) | ASP.NET Core (.NET 10) API: Google sign-in, JWT, Excel storage, paging |
| [thulir-park-web](https://github.com/Hariharan191/thulir-park-web) | React website (the games) |
| [thulir-park-android](https://github.com/Hariharan191/thulir-park-android) | Android app (Capacitor) that packages the website |

This repo holds the Capacitor Android project. The app's screens are the website from
`thulir-park-web`, built and copied into `www/` at build time, so the games are written once.

On Android, sign-in uses native Google sign-in (`@capgo/capacitor-social-login`), because Google blocks its
web sign-in page inside app WebViews. The app sends the Google ID token to the API, same as the website.

## Build locally

Requires Node.js 24+, Android Studio (with SDK) and JDK 21. Clone both repos side by side:

```
projects/
  thulir-park-web/
  thulir-park-android/
```

```bash
# in thulir-park-web: point the app at your API
cp .env.android.example .env.android.local   # http://10.0.2.2:5080 = your PC from the emulator

# in thulir-park-android
npm install
npm run sync      # builds ../thulir-park-web in android mode, copies it to www/, runs cap sync
npm run open      # opens Android Studio, then Run ▶
```

Use `WEB_DIR=/path/to/thulir-park-web npm run sync` if the web repo is somewhere else.

For a real phone, point `VITE_API_URL` at an HTTPS address of your deployed API.
Plain HTTP is only allowed to `10.0.2.2`/`localhost` (`android/app/src/main/res/xml/network_security_config.xml`).

## Google sign-in on Android

1. In Google Cloud Console create an **Android** OAuth client: package `com.thulirpark.app`, SHA-1 from `cd android && ./gradlew signingReport`.
2. The app itself uses the **Web** client ID (`VITE_GOOGLE_CLIENT_ID`), not the Android one.

## CI/CD

`.github/workflows/ci-cd.yml` checks out this repo and `thulir-park-web`, builds the website, runs `cap sync`,
builds a debug APK and uploads it as an artifact. It runs on every push here, and by hand from the Actions tab
(pick a web branch) after the website changes.

* Repository **variables**: `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`.
* If `thulir-park-web` is **private**, add a secret `WEB_REPO_TOKEN`: a fine-grained GitHub token with read-only *Contents* access to that repo.
