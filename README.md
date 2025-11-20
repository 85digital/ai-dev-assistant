# AI Dev Assistant

This is a web application that allows business/functional users to request new features or report bugs for their software projects. An AI pipeline, powered by Google Gemini, then analyzes the request and generates a detailed, step-by-step implementation plan. Developers can review, approve, and act on these AI-generated plans.

The application uses Angular for the frontend, Firebase for authentication and database, and the Google Gemini API for its AI capabilities.

## Project Setup

To run this application locally, you need to configure your own Firebase project and Google Gemini API key.

### 1. Configure Firebase

The application requires a Firebase project for user authentication (Google & Email/Password) and Firestore for storing data.

1.  **Create an example config file:**
    In the `src/` directory, make a copy of `firebase.config.example.ts` and rename it to `firebase.config.ts`.

    ```bash
    cp src/firebase.config.example.ts src/firebase.config.ts
    ```

2.  **Get your Firebase credentials:**
    - Go to the [Firebase Console](https://console.firebase.google.com/).
    - Create a new project or select an existing one.
    - Go to **Project Settings** (click the gear icon).
    - Under the **General** tab, in the "Your apps" section, click the web icon (`</>`) to add a new web app.
    - Follow the registration steps. Firebase will provide you with a `firebaseConfig` object.

3.  **Update `firebase.config.ts`:**
    Open your new `src/firebase.config.ts` file and replace the placeholder values with the actual values from your Firebase project's `firebaseConfig` object.

4.  **Enable Authentication Methods:**
    - In the Firebase Console, go to the **Authentication** section.
    - On the **Sign-in method** tab, enable both **Email/Password** and **Google** providers.

5.  **Set up Firestore:**
    - In the Firebase Console, go to the **Firestore Database** section.
    - Click **Create database** and start in **Test mode** for easy setup. This can be configured with proper security rules later.

### 2. Configure Gemini API Key

The application uses the Google Gemini API to generate implementation plans.

1.  **Create an example config file:**
    In the `src/` directory, make a copy of `gemini.config.example.ts` and rename it to `gemini.config.ts`.

    ```bash
    cp src/gemini.config.example.ts src/gemini.config.ts
    ```

2.  **Get your Gemini API Key:**
    - Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
    - Click **"Create API key"** to get your key.

3.  **Update `gemini.config.ts`:**
    Open your new `src/gemini.config.ts` file and replace the placeholder `'YOUR_GEMINI_API_KEY_HERE'` with your actual API key.

### 3. (Optional) Configure GitHub Integration

To connect to your GitHub repositories, you will need a Personal Access Token (PAT).

- Go to [GitHub Personal Access Tokens](https://github.com/settings/tokens/new).
- Generate a new token with the `repo` scope.
- When you click "Connect to GitHub" in the running application, you will be prompted to enter this token.

---

*This project is configured to **not** commit `firebase.config.ts` or `gemini.config.ts` to version control, ensuring your secret keys remain private.*
