// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAiUbRb2lxcQJNAnaBJ5CfHBDj_3gf3flw",
  authDomain: "farmer-government-aided-3dce8.firebaseapp.com",
  projectId: "farmer-government-aided-3dce8",
  storageBucket: "farmer-government-aided-3dce8.appspot.com",
  messagingSenderId: "184145313361",
  appId: "1:184145313361:web:dc4fe1d00945c9e1618270",
  measurementId: "G-9JCC257WHG",
  databaseURL: "https://farmer-government-aided-3dce8-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

export { auth, database };
