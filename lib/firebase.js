import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDAtMgIBQYM40ZR7FusH98JJ6Ax0Je5gPg",
  authDomain: "bicchuwlabhai.firebaseapp.com",
  databaseURL: "https://bicchuwlabhai-default-rtdb.firebaseio.com",
  projectId: "bicchuwlabhai",
  storageBucket: "bicchuwlabhai.firebasestorage.app",
  messagingSenderId: "694828146424",
  appId: "1:694828146424:web:ce74678d49e5a5e10e650d"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getDatabase(app);
