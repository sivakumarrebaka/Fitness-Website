import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDsR9f0p8pDenYyjsFi1NEBwzoAuwMy_tE",
  authDomain: "aura-next-a5d76.firebaseapp.com",
  projectId: "aura-next-a5d76",
  storageBucket: "aura-next-a5d76.firebasestorage.app",
  messagingSenderId: "382574439733",
  appId: "1:382574439733:web:9cb8a70dce86d23671307c",
  measurementId: "G-16Z8CF0KKY"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Analytics initialization (client-side only)
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) getAnalytics(app);
  });
}

export { auth, db };
