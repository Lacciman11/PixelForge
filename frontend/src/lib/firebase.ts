import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// const firebaseConfig = {
//   projectId: "pixelforge-nexus-waztz",
//   appId: "1:972540030241:web:69ff54eb9c844fa9d1a260",
//   storageBucket: "pixelforge-nexus-waztz.firebasestorage.app",
//   apiKey: "AIzaSyBLQZqkLpC7k6_FSXX3dM0CjLo3BxdR8JA",
//   authDomain: "pixelforge-nexus-waztz.firebaseapp.com",
//   measurementId: "",
//   messagingSenderId: "972540030241"
// };



const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
