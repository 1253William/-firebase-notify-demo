# -firebase-notify-demo
A Node.js + Express app to send Firebase Cloud Messaging (FCM) notifications.

## Goal:
- A minimal Express backend (/send-notification endpoint).
- Connected to  Firebase project via the Admin SDK.
- Send push notifications to a registered FCM token.
- Tested via Postman (HTTP POST).
- Deployable to Render or local, and pushable to GitHub.

## Requirements:
- Node.js 18+ installed.
- Firebase project (in Firebase Console).
- A service account key (JSON) from Firebase.
- A test FCM token — from a mobile app or a web client configured with Firebase Messaging.

## Steps:
- Get your Firebase Admin credentials
- Go to Firebase Console → Project Settings → Service accounts → Generate new private key.
- Save the JSON file as firebase-service-account.json in your project root (⚠️ never commit this publicly).
- Add .gitignore with: node_modules/ , .env , firebase-service-account.json
