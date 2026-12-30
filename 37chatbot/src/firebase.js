import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCm-apbj-GhEhAPz-PErIsF3osbY07p43o",
  authDomain: "chatbot-463ff.firebaseapp.com",
  projectId: "chatbot-463ff",
  storageBucket: "chatbot-463ff.firebasestorage.app",
  messagingSenderId: "1079924060765",
  appId: "1:1079924060765:web:94a0c8d9c3bf95cce513b4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
