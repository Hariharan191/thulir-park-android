# 🌱 Thulir Park — Android app

Thulir Park is split into three repositories:

| Repo | What |
|---|---|
| [thulir-park-api](https://github.com/Hariharan191/thulir-park-api) | ASP.NET Core (.NET 10) API: Google sign-in, JWT, Excel storage, paging |
| [thulir-park-web](https://github.com/Hariharan191/thulir-park-web) | React website (the games) |
| [thulir-park-android](https://github.com/Hariharan191/thulir-park-android) | Standalone Android app (React + Capacitor), its own copy of the games |

This repo is a complete, standalone Android app: the React screens and games live in `src/`,
and Capacitor packages them into a native app in `android/`. It does not need the web repo to build.
It talks to the same API (`thulir-park-api`) as the website.

Sign-in uses native Google sign-in (`@capgo/capacitor-social-login`), because Google blocks its
web sign-in page inside app WebViews. The app sends the Google ID token to the API, same as the website.

## Project layout

```
src/                 React app (games, pages, API client)  — tests: npm test
index.html, vite.config.js
capacitor.config.json
android/             Native Android project (open in Android Studio)
```

## Build locally

Requires Node.js 24+, Android Studio (with SDK) and JDK 21.

```bash
cp .env.example .env.local    # API at http://10.0.2.2:5080 = your PC from the emulator
npm install
npm run sync                  # builds src/ into dist/ and copies it into android/
npm run open                  # opens Android Studio, then Run ▶
```

`npm run dev` previews the screens in a browser at http://localhost:5174 (use the developer sign-in there).

For a real phone, point `VITE_API_URL` at an HTTPS address of your deployed API.
Plain HTTP is only allowed to `10.0.2.2`/`localhost` (`android/app/src/main/res/xml/network_security_config.xml`).

## Google sign-in on Android

1. In Google Cloud Console create an **Android** OAuth client: package `com.thulirpark.app`, SHA-1 from `cd android && ./gradlew signingReport`.
2. The app itself uses the **Web** client ID (`VITE_GOOGLE_CLIENT_ID`), not the Android one.

## CI/CD

`.github/workflows/ci-cd.yml` runs on every push and pull request: `npm ci`, tests, build, `cap sync`,
then builds a debug APK and uploads it as an artifact (open the run in the Actions tab to download it).

Repository **variables**: `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`.

The games are a copy of the ones in `thulir-park-web`. When you change a game in one repo, copy the change to the other.
