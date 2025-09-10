import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyA3UYQBdei_iBGFgy8OIV18wVdgVb_aKVg",
    authDomain: "student-management-dbec0.firebaseapp.com",
    projectId: "student-management-dbec0",
    storageBucket: "student-management-dbec0.firebasestorage.app",
    messagingSenderId: "164306223222",
    appId: "1:164306223222:web:e838dc75e85c0bc9865f57",
    measurementId: "G-04MNTDFP7T"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);