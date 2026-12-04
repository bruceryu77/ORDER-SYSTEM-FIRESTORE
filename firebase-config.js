/**
 * Firebase settings — used only for items added in the app (Add Item).
 * The base catalog lives in products.js.
 *
 * Setup (one time, in https://console.firebase.google.com/ → order-system-firebase):
 * 1) Authentication → Sign-in method → Email/Password enabled
 * 2) Authentication → Users: the admin account below must exist
 * 3) Firestore Database → Rules: paste firestore.rules and Publish
 */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBn8vRKMWgFNB_O4LR6O5Vyzc760z8NECo",
  authDomain: "order-system-firebase.firebaseapp.com",
  projectId: "order-system-firebase",
  storageBucket: "order-system-firebase.firebasestorage.app",
  messagingSenderId: "676974352468",
  appId: "1:676974352468:web:56074a616e2a9ebe78f5c1"
};

/** Firestore collection for items added in the app */
window.ADDED_PRODUCTS_COLLECTION = "addedProducts";

/**
 * Emails allowed to add items. Must match firestore.rules.
 */
window.FIREBASE_ADMIN_EMAILS = [
  "bruceryu77@gmail.com"
];
