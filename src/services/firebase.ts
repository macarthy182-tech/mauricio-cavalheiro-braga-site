import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBuNl5vcdOVg-r0ZClMdCurrHekyf1X6cQ",
  authDomain: "mauricio-braga-oab83019.firebaseapp.com",
  projectId: "mauricio-braga-oab83019",
  storageBucket: "mauricio-braga-oab83019.firebasestorage.app",
  messagingSenderId: "869369329972",
  appId: "1:869369329972:web:1040c0595257b78ccb4d61"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
