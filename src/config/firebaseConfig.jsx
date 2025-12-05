// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqNVmlOH-FPWWpB---6dYoLw2zUMTuydE",
  authDomain: "authifes-cfb69.firebaseapp.com",
  projectId: "authifes-cfb69",
  storageBucket: "authifes-cfb69.firebasestorage.app",
  messagingSenderId: "274928375900",
  appId: "1:274928375900:web:692b6c65644b9f42cfee99"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);