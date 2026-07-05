// src/contexts/FinanceContext.js
import React, { createContext, useEffect, useState } from "react";
import { auth } from "../components/firebase";
import {
  setData,
  getSingleData,
  addArrayData,
  getArrayData
} from "../components/firebaseService";

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [income, setIncome] = useState(0);
  const [savingsGoal, setSavingsGoal] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [debts, setDebts] = useState([]);
  const [investments, setInvestments] = useState([]);

  const user = auth.currentUser;

  //  Fetch data from Firebase when user changes
  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      const incomeData = await getSingleData(`${user.uid}/Income`);
      const savingsData = await getSingleData(`${user.uid}/SavingsGoal`);
      const expensesData = await getArrayData(`${user.uid}/Expenses`);
      const debtsData = await getArrayData(`${user.uid}/Debts`);
      const investmentsData = await getArrayData(`${user.uid}/Investments`);

      if (incomeData) setIncome(incomeData.value || 0);
      if (savingsData) setSavingsGoal(savingsData.value || 0);
      if (expensesData) setExpenses(expensesData);
      if (debtsData) setDebts(debtsData);
      if (investmentsData) setInvestments(investmentsData);
    };

    fetchData();
  }, [user]);

  //  Add new expense with category and optional date
  const addExpense = async (expense) => {
    const defaultedExpense = {
      ...expense,
      category: expense.category || "Uncategorized",
      date: expense.date || new Date().toISOString().split("T")[0], // YYYY-MM-DD
    };

    const updated = [...expenses, defaultedExpense];
    setExpenses(updated);
    if (user) await addArrayData(`${user.uid}/Expenses`, defaultedExpense);
  };

  // Remove expense (locally only)
  const removeExpense = async (index) => {
    const updated = expenses.filter((_, i) => i !== index);
    setExpenses(updated);
    // Optionally sync with Firestore
  };

  //  Edit expense (locally only)
  const editExpense = async (index, updatedExpense) => {
    const updated = [...expenses];
    updated[index] = {
      ...updatedExpense,
      category: updatedExpense.category || "Uncategorized",
      date: updatedExpense.date || new Date().toISOString().split("T")[0],
    };
    setExpenses(updated);
    // Optionally sync with Firestore
  };

  //  Add new debt
  const addDebt = async (debt) => {
    const updated = [...debts, debt];
    setDebts(updated);
    if (user) await addArrayData(`${user.uid}/Debts`, debt);
  };

  //  Set income and sync
  const updateIncome = async (amount) => {
    setIncome(amount);
    if (user) await setData(`${user.uid}/Income/info`, { value: amount });
  };

  //  Set savings goal and sync
  const updateSavingsGoal = async (goal) => {
    setSavingsGoal(goal);
    if (user) await setData(`${user.uid}/SavingsGoal/info`, { value: goal });
  };

  return (
    <FinanceContext.Provider
      value={{
        income,
        setIncome: updateIncome,
        savingsGoal,
        setSavingsGoal: updateSavingsGoal,
        expenses,
        addExpense,
        removeExpense,
        editExpense,
        debts,
        addDebt,
        investments, // Provide investments data
        setInvestments, 
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
