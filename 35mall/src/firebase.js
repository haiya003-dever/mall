import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9OVb2wr4fSn6rx1DfRXhMUlUbwgQ-5BA",
  authDomain: "board1-5c561.firebaseapp.com",
  projectId: "board1-5c561",
  storageBucket: "board1-5c561.firebasestorage.app",
  messagingSenderId: "192422457115",
  appId: "1:192422457115:web:987b5400c68940aaeb6dbe",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
