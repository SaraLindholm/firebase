import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider  } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';


  const firebaseConfig = {
    apiKey: "AIzaSyDbVqKxeq7Ncgn3zBOAw6yy_PCuzvW0IhY",
    authDomain: "fir-a8630.firebaseapp.com",
    projectId: "fir-a8630",
    storageBucket: "fir-a8630.firebasestorage.app",
    messagingSenderId: "404776657253",
    appId: "1:404776657253:web:b21b3af21dd7189314418c",
    measurementId: "G-HM7M41H410"
  };



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
export const googleProvider = new GoogleAuthProvider();
