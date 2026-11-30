# Orthodox Chants App

Expo / React Native hybrid client for the existing [Laravel website](https://github.com/DimitrisChristodoulouDev/orthodoxChants). The initial version embeds the responsive website to preserve its Greek/English interface, session-based email OTP, CSRF protection and existing library/admin workflows.

## Run
Requires Node.js 20.19+.
```sh
npm install
npx expo install --fix
npm run typecheck
npm start
```
Copy .env.example to .env and set EXPO_PUBLIC_SITE_URL to the deployed HTTPS website URL, or enter it at startup. Never use a GitHub repository URL as the server.

## Limitations
Hybrid WebView starter, not a fully native screen-by-screen port. Website functionality depends on the deployed server. Audio background playback, authenticated downloads, uploads, PDF previews and OTP must be tested on real Android and iOS devices. Native push notifications, offline downloads, native audio controls and native screens are not implemented. No build or device tests have been run. Backend repository unchanged.

## Native migration
Existing /api/v1 endpoints support chants, documents, albums, profiles, ratings, follows, notifications and administration. Authentication currently uses Laravel session cookies and CSRF; preserve those securely or implement a separately reviewed mobile token flow before migrating authenticated screens. Never bypass server authorization for private audio.
