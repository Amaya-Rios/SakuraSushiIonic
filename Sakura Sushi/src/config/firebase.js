// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCtc_wYyOeEhTC9RSf2dxjjdtqjrK0LypQ",
  authDomain: "sakurasushi-48db5.firebaseapp.com",
  projectId: "sakurasushi-48db5",
  storageBucket: "sakurasushi-48db5.firebasestorage.app",
  messagingSenderId: "219246954525",
  appId: "1:219246954525:web:630dad144a35a67c0c1ef4",
  measurementId: "G-PLQCDD1TSW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);