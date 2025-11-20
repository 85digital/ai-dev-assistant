// =================================================================================================
// IMPORTANT: FIREBASE CONFIGURATION EXAMPLE
//
// This is an example file. To configure Firebase for your local development, follow these steps:
//
// 1. **COPY THIS FILE:**
//    Rename this file from `firebase.config.example.ts` to `firebase.config.ts`.
//
// 2. **GET YOUR CONFIGURATION:**
//    - Go to your Firebase project settings in the Firebase Console.
//    - In the "General" tab, under "Your apps", find your web app.
//    - Firebase will provide a `firebaseConfig` object. Copy the values from it.
//
// 3. **UPDATE THE VALUES:**
//    Replace the placeholder strings below (e.g., "YOUR_API_KEY") with the actual values from
//    your project's `firebaseConfig` object.
//
// **NOTE:** The `firebase.config.ts` file is included in `.gitignore` to prevent your secret
// keys from being committed to version control.
// =================================================================================================

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
