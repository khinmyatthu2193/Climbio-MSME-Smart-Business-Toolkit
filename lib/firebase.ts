// firebase/firebaseConfig.ts
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ add this
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAi-UAByzqHGPpYsRYfwcBb5fo1dPEgmvs",
  authDomain: "climbio-dc161.firebaseapp.com",
  databaseURL: "https://climbio-dc161-default-rtdb.firebaseio.com",
  projectId: "climbio-dc161",
  storageBucket: "climbio-dc161.appspot.com",
  messagingSenderId: "88547307523",
  appId: "1:88547307523:web:c8931e0df7f0c11477de36",
  measurementId: "G-3XVBVFTWJL",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

const db = getFirestore(app);
const rtdb = getDatabase(app);
const storage = getStorage(app);
const auth = getAuth(app);   // ✅ create auth instance

export { app, auth, db, rtdb, storage }; // ✅ export auth

