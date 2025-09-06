// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-uJILS4dE1QTSZqczNI1qW8hWn6Pmvho",
  authDomain: "prepwise-c5937.firebaseapp.com",
  projectId: "prepwise-c5937",
  storageBucket: "prepwise-c5937.firebasestorage.app",
  messagingSenderId: "497093027739",
  appId: "1:497093027739:web:1a5f1fc129e0461d1e233e",
  measurementId: "G-HWQ24M3SXH"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);