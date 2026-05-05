import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAZUVs3ExXUB7A4WmdaVam9oAdYDcWfwhs",
  authDomain: "gran-para.firebaseapp.com",
  projectId: "gran-para",
  storageBucket: "gran-para.firebasestorage.app",
  messagingSenderId: "688381298248",
  appId: "1:688381298248:web:ae8d7f0082a80e7a9ffa7d",
  measurementId: "G-MBJ6VY468W"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);