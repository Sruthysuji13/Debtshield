// src/components/firebaseService.js
import { collection, addDoc, getDocs, setDoc, doc } from "firebase/firestore";
import { db } from "./firebase";

// ✅ Add or overwrite data (used for scalar values like Income, SavingsGoal)
export const setData = async (path, data) => {
  try {
    await setDoc(doc(db, path), data);
  } catch (error) {
    console.error("Error setting document:", error);
  }
};

// ✅ Get a single document (for Income, SavingsGoal)
export const getSingleData = async (path) => {
  try {
    const querySnapshot = await getDocs(collection(db, path));
    if (!querySnapshot.empty) {
      const docSnap = querySnapshot.docs[0];
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error getting single document:", error);
    return null;
  }
};

// ✅ Add an array item (used for adding to Expenses or Debts list)
export const addArrayData = async (path, data) => {
  try {
    await addDoc(collection(db, path), data);
  } catch (error) {
    console.error("Error adding document:", error);
  }
};

// ✅ Get all documents from a collection (used for Expenses or Debts)
export const getArrayData = async (path) => {
  const dataArray = [];
  try {
    const querySnapshot = await getDocs(collection(db, path));
    querySnapshot.forEach((doc) => {
      dataArray.push({ id: doc.id, ...doc.data() });
    });
  } catch (error) {
    console.error("Error getting array data:", error);
  }
  return dataArray;
};
