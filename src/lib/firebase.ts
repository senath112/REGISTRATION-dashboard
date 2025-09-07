// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDT5VRlHhC85LCohQkkSIoU8GBmKLzU52o",
  authDomain: "rc-car-competition-25.firebaseapp.com",
  databaseURL: "https://rc-car-competition-25-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "rc-car-competition-25",
  storageBucket: "rc-car-competition-25.firebasestorage.app",
  messagingSenderId: "470309810186",
  appId: "1:470309810186:web:88584af5d28c553298eff3"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const firestore = getFirestore(app);

export { app, firestore };
