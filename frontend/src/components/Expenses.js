import React, { useContext, useEffect, useState } from "react";
import { FinanceContext } from "../contexts/FinanceContext";
import Notification from "./Notification"; // import the component
import "../styles/Expenses.css";

const Expenses = () => {
  const {
    income,
    setIncome,
    savingsGoal,
    setSavingsGoal,
    expenses,
    addExpense,
    debts,
    addDebt,
    removeExpense,
    editExpense,
  } = useContext(FinanceContext);

  const [expenseCategory, setExpenseCategory] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [editingExpenseIndex, setEditingExpenseIndex] = useState(null);

  const [debtType, setDebtType] = useState("");
  const [debtAmount, setDebtAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [monthlyPayment, setMonthlyPayment] = useState("");
  const [duration, setDuration] = useState("");

  const [notification, setNotification] = useState("");
  const [notificationDismissed, setNotificationDismissed] = useState(false);

  useEffect(() => {
    if (notification && !notificationDismissed) {
      const timer = setTimeout(() => {
        setNotification("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, notificationDismissed]);

  const expenseCategories = [
    "Rent", "Groceries", "Utilities", "Transportation", "Health", "Education",
    "Entertainment", "Dining Out", "Subscriptions", "Shopping", "Insurance", "Miscellaneous"
  ];

  const handleAddExpense = () => {
    if (expenseCategory && expenseAmount) {
      addExpense({ category: expenseCategory, amount: parseFloat(expenseAmount) });
      setNotification("✅ Expense added successfully!");
      setNotificationDismissed(false);
      setExpenseCategory("");
      setExpenseAmount("");
    }
  };

  const handleEditExpense = () => {
    if (editingExpenseIndex !== null) {
      editExpense(editingExpenseIndex, { category: expenseCategory, amount: parseFloat(expenseAmount) });
      setNotification("✏️ Expense updated!");
      setNotificationDismissed(false);
      setExpenseCategory("");
      setExpenseAmount("");
      setEditingExpenseIndex(null);
    }
  };

  const handleDeleteExpense = (index) => {
    removeExpense(index);
    setNotification("🗑️ Expense deleted.");
    setNotificationDismissed(false);
    if (editingExpenseIndex === index) {
      setEditingExpenseIndex(null);
      setExpenseCategory("");
      setExpenseAmount("");
    }
  };

  const handleAddDebt = () => {
    if (debtType && debtAmount && interestRate && monthlyPayment && duration) {
      addDebt({
        type: debtType,
        amount: parseFloat(debtAmount),
        interest: parseFloat(interestRate),
        monthlyPayment: parseFloat(monthlyPayment),
        duration: parseInt(duration),
      });
      setNotification("💸 Debt added.");
      setNotificationDismissed(false);
      setDebtType("");
      setDebtAmount("");
      setInterestRate("");
      setMonthlyPayment("");
      setDuration("");
    }
  };

  return (
    <div className="expenses-container">
      <h2>Financial Information</h2>

      {notification && !notificationDismissed && (
        <Notification
          message={notification}
          onClose={() => {
            setNotification("");
            setNotificationDismissed(true);
          }}
        />
      )}

      {/* Income and Savings */}
      <div className="section">
        <h3>Income & Savings Goal</h3>
        <input
          type="number"
          placeholder="Enter your monthly salary"
          value={income}
          onChange={(e) => setIncome(parseFloat(e.target.value))}
        />
        <input
          type="number"
          placeholder="Enter your savings goal"
          value={savingsGoal}
          onChange={(e) => setSavingsGoal(parseFloat(e.target.value))}
        />
      </div>

      {/* Expenses */}
      <div className="section">
        <h3>{editingExpenseIndex !== null ? "Edit Expense" : "Add Expense"}</h3>
        <select
          value={expenseCategory}
          onChange={(e) => setExpenseCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {expenseCategories.map((cat, index) => (
            <option key={index} value={cat}>{cat}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
        />
        <button onClick={editingExpenseIndex !== null ? handleEditExpense : handleAddExpense}>
          {editingExpenseIndex !== null ? "Save Changes" : "Add Expense"}
        </button>

        <div className="list">
          <h4>Expense List:</h4>
          {expenses.map((exp, index) => (
            <div key={index} className="expense-item">
              <p>{exp.category}: ₹{exp.amount}</p>
              <button onClick={() => {
                setExpenseCategory(exp.category);
                setExpenseAmount(exp.amount);
                setEditingExpenseIndex(index);
              }}>
                Edit
              </button>
              <button onClick={() => handleDeleteExpense(index)}>Delete</button>
            </div>
          ))}
        </div>
      </div>

      {/* Debts */}
      <div className="section">
        <h3>Add Debt</h3>
        <select value={debtType} onChange={(e) => setDebtType(e.target.value)}>
          <option value="">Select Loan Type</option>
          <option value="Education">Education</option>
          <option value="Home">Home</option>
          <option value="Car">Car</option>
          <option value="Personal">Personal</option>
          <option value="Medical">Medical</option>
          <option value="Credit Card">Credit Card</option>
        </select>

        <input
          type="number"
          placeholder="Total Amount"
          value={debtAmount}
          onChange={(e) => setDebtAmount(e.target.value)}
        />
        <input
          type="number"
          placeholder="Interest Rate (%)"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
        />
        <input
          type="number"
          placeholder="Monthly Payment"
          value={monthlyPayment}
          onChange={(e) => setMonthlyPayment(e.target.value)}
        />
        <input
          type="number"
          placeholder="Duration (months)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
        <button onClick={handleAddDebt}>Add Debt</button>

        <div className="list">
          <h4>Debts List:</h4>
          {debts.map((debt, index) => (
            <p key={index}>
              {debt.type} - ₹{debt.amount} @ {debt.interest}% | ₹{debt.monthlyPayment}/mo for {debt.duration} months
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Expenses;
