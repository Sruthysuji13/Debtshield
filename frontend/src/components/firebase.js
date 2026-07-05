// src/components/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDnorfbVSNJapcuOlZZgB08nUMCydYqIBw",
  authDomain: "ai-finance-tracker-891ee.firebaseapp.com",
  projectId: "ai-finance-tracker-891ee",
  storageBucket: "ai-finance-tracker-891ee.appspot.com",
  messagingSenderId: "677590940",
  appId: "1:677590940:web:c494b7dad972122a70fa59",
  measurementId: "G-TLL2NXEXHJ",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Function to add or update a specific field in user's document
export const addData = async (userId, field, value) => {
  try {
    const userRef = doc(db, "users", userId);
    await setDoc(userRef, { [field]: value }, { merge: true });
  } catch (error) {
    console.error("❌ Error adding data:", error);
  }
};

// ✅ Function to fetch a specific field from user's document
export const getData = async (userId, field) => {
  try {
    const userRef = doc(db, "users", userId);
    const docSnap = await getDoc(userRef);
    if (docSnap.exists()) {
      return docSnap.data()[field];
    } else {
      console.warn("⚠️ No such user document!");
      return null;
    }
  } catch (error) {
    console.error("❌ Error fetching data:", error);
    return null;
  }
};

export { auth, db };
