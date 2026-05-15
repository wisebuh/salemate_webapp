import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // ✅ merged into one import

const firebaseConfig = {
  apiKey: "AIzaSyDlLS6VX3zlEroZuHXKKHl45BrmRzM7u4c",
  authDomain: "salemate-c2736.firebaseapp.com",
  projectId: "salemate-c2736",
  storageBucket: "salemate-c2736.firebasestorage.app",
  messagingSenderId: "159868685167",
  appId: "1:159868685167:web:127074f18137120eb9769a",
  measurementId: "G-RYRNJ0ND6S"
};

const app = initializeApp(firebaseConfig);

// ✅ Only initialise Analytics in the browser and in production
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
  getAnalytics(app);
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();