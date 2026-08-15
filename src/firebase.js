import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDK9e7m3fvzlalllXdljZREWPXgR56EdKw",
  authDomain: "sacendustriotomasyon.firebaseapp.com",
  projectId: "sacendustriotomasyon",
  storageBucket: "sacendustriotomasyon.firebasestorage.app",
  messagingSenderId: "316029179883",
  appId: "1:316029179883:web:dc7c9cfe27a011597babae",
  measurementId: "G-CJWR044P4C"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
