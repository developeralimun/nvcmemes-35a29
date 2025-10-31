// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  arrayUnion,
  serverTimestamp,
  deleteDoc,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

// তোমার দেওয়া Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyD5b7SJTVtWAqpppq3HDVZYuqCTo-VBeqM",
  authDomain: "nvcmemes-35a29.firebaseapp.com",
  projectId: "nvcmemes-35a29",
  storageBucket: "nvcmemes-35a29.appspot.com",
  messagingSenderId: "100493814913",
  appId: "1:100493814913:web:da3bc09e4077662f077180",
  measurementId: "G-91FE45TX4J",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export {
  collection,
  addDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  arrayUnion,
  serverTimestamp,
  deleteDoc,
};
