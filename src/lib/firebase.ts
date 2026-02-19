import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA9lPkpnCPg2xD_ahYDJdGdiQZeOQHSsMo",
  authDomain: "problem-solving-bb03e.firebaseapp.com",
  projectId: "problem-solving-bb03e",
  storageBucket: "problem-solving-bb03e.firebasestorage.app",
  messagingSenderId: "689863741499",
  appId: "1:689863741499:web:35a7fcbf001fa7a36d4c1e",
  measurementId: "G-7NTYNY518W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
