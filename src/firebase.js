// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyAco_NfyOumHAFeEro878NFo6wXO6XnOpE",
//   authDomain: "sarath-s.firebaseapp.com",
//   projectId: "sarath-s",
//   storageBucket: "sarath-s.firebasestorage.app",
//   messagingSenderId: "436376210752",
//   appId: "1:436376210752:web:964eb767b0bf0f7a1afea5",
//   measurementId: "G-R96SDZEJJX"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAco_NfyOumHAFeEro878NFo6wXO6XnOpE",
  authDomain: "sarath-s.firebaseapp.com",
  projectId: "sarath-s",
  storageBucket: "sarath-s.firebasestorage.app",
  messagingSenderId: "436376210752",
  appId: "1:436376210752:web:964eb767b0bf0f7a1afea5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);