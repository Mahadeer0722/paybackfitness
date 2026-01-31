import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAMV6zGaYH0MsR6t0PMVtOp7IBkp-AgvOo",
    authDomain: "workoutpro-6fd63.firebaseapp.com",
    projectId: "workoutpro-6fd63",
    storageBucket: "workoutpro-6fd63.firebasestorage.app",
    messagingSenderId: "111260012142",
    appId: "1:111260012142:web:06f45c54979e6096a5a07f",
    measurementId: "G-EWC26EJDGM"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
