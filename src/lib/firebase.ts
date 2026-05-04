import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAWb0JkzttX-zK3rfKN62_Ej1N5hhBCwm4",
  authDomain: "bankdigit-605c8.firebaseapp.com",
  databaseURL: "https://bankdigit-605c8-default-rtdb.firebaseio.com",
  projectId: "bankdigit-605c8",
  storageBucket: "bankdigit-605c8.firebasestorage.app",
  messagingSenderId: "931423602853",
  appId: "1:931423602853:web:cafb6552a555f5f3fea54c",
  measurementId: "G-DHK7L6RVPE"
};

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const auth = getAuth(app);
