
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDId-pwwrYEntYUct9DVALVMwpyLWCmiMU",
  authDomain: "shopfinity-8b0a7.firebaseapp.com",
  projectId: "shopfinity-8b0a7",
  storageBucket: "shopfinity-8b0a7.firebasestorage.app",
  messagingSenderId: "56249022513",
  appId: "1:56249022513:web:9b0ba3751c600dbaa27d10",
  measurementId: "G-03LQTN3RQ8"
};
console.log(process.env);


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);
export { db, auth };
