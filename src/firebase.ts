import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC2-pyC-qMtSaiPPKmat4NHJ8oDGwJTWys",
  authDomain: "lab4-14e24.firebaseapp.com",
  projectId: "lab4-14e24",
  storageBucket: "lab4-14e24.firebasestorage.app",
  messagingSenderId: "505837007727",
  appId: "1:505837007727:web:6dcbff97699e71936e2e9a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
