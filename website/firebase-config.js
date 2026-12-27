/*
 * अध्यात्म — Optional Firebase Web Configuration
 * --------------------------------------------
 * To activate REAL Google Sign-In, passwordless Email Link, Phone OTP (+91),
 * and cross-device Firestore cloud sync for your GitHub Pages website:
 *
 * 1. Go to https://console.firebase.google.com/ and create a free project.
 * 2. Add a Web App (</>) and copy the firebaseConfig values below.
 * 3. In Authentication -> Sign-in method, enable:
 *      - Google
 *      - Email/Password -> turn ON "Email link (passwordless sign-in)"
 *      - Phone (optional; requires Firebase Blaze plan for SMS OTP quota)
 * 4. In Authentication -> Settings -> Authorized domains, add your domain
 *    (e.g., dkhire31.github.io and your custom domain).
 * 5. Create a Firestore Database (Production mode) with rule:
 *      match /users/{userId} {
 *        allow read, write: if request.auth != null && request.auth.uid == userId;
 *      }
 *
 * While these fields are empty, the website honestly runs in On-Device Profile
 * mode (saved locally in this browser) with zero fake OTPs or simulated cloud sync.
 */
window.ADHYATMA_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
