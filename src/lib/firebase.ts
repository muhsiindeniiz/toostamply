import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtwPmAp_JPTBpKaYBCLiiNswtlr5mHz-Q",
  authDomain: "face-insta-z-shadow.firebaseapp.com",
  projectId: "face-insta-z-shadow",
  storageBucket: "face-insta-z-shadow.firebasestorage.app",
  messagingSenderId: "898373277903",
  appId: "1:898373277903:web:42267c846978154de7bfba",
  measurementId: "G-C2KHH6968J"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
