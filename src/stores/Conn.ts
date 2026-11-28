// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCikIdUj16Ah19ggCflBtmEkR2lhcn_J5o",
  authDomain: "turni-33bc4.firebaseapp.com",
  databaseURL: "https://turni-33bc4-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "turni-33bc4",
  storageBucket: "turni-33bc4.firebasestorage.app",
  messagingSenderId: "197781735324",
  appId: "1:197781735324:web:16368bcb402a0c50962a59",
  measurementId: "G-PD2SLN4TYQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
const db = getDatabase(app)

export { db }
