import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "PEGA_AQUI_TU_API_KEY",
  authDomain: "react-firestore-club.firebaseapp.com",
  projectId: "react-firestore-club",
  storageBucket: "react-firestore-club.firebasestorage.app",
  messagingSenderId: "PEGA_AQUI_TU_MESSAGING_SENDER_ID",
  appId: "1:473471163562:web:05aec6e7fc91e54d1ac4d3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
