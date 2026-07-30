// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyD1VipEjIX2KDK3uvHeI9jyHUv7bCpguU0",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "interview-kit-login.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "interview-kit-login",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "interview-kit-login.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "341618755192",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:341618755192:web:0200fb6a09015b1d39cf8d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;