// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "TODO:_your_api_key",
  authDomain: "TODO:your_auth_domain",
  projectId: "TODO:your_project_id",
  storageBucket: "TODO:your_storage_bucket",
  messagingSenderId: "TODO:your_messaging_sender_id",
  appId: "TODO:your_app_id"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const firestore = getFirestore(app);

export { app, firestore };
