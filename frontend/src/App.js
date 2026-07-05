import React, { useEffect, useState, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginSignup from "./components/LoginSignup";
import Dashboard from "./components/Dashboard";
import Expenses from "./components/Expenses";
import BudgetPlan from "./components/BudgetPlan";
import FinancialGoals from "./components/FinancialGoals";
import Notification from "./components/Notification";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./components/firebase";
import { FinanceProvider, FinanceContext } from "./contexts/FinanceContext";
import UserProfile from "./components/UserProfile";
import InvestmentAcademy from './components/InvestmentAcademy';
import InvestmentTracker from "./components/InvestmentTracker";

import "./App.css";

const AppContent = ({ user }) => {
  // ⬇️ Ensure alerts is always an array (default: empty array)
  const { alerts = [] } = useContext(FinanceContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleClose = () => {
    if (currentIndex < alerts.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // reset index
    }
  };

  return (
    <>
      {/* ⬇️ Show notification if any alert exists */}
      {alerts.length > 0 && (
        <Notification message={alerts[currentIndex]} onClose={handleClose} />
      )}

      {/* ⬇️ Protected routes based on login status */}
      <Routes>
        <Route path="/" element={!user ? <LoginSignup /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/expenses" element={user ? <Expenses /> : <Navigate to="/" />} />
        <Route path="/budget" element={user ? <BudgetPlan /> : <Navigate to="/" />} />
        <Route path="/goals" element={user ? <FinancialGoals /> : <Navigate to="/" />} />
        <Route path="/profile" element={user ? <UserProfile /> : <Navigate to="/" />} />
        <Route path="/investment" element={<InvestmentAcademy />} />
        <Route path="/investment-tracker" element={user ? <InvestmentTracker /> : <Navigate to="/" />} />
      </Routes>
    </>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ⬇️ Monitor Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <FinanceProvider>
      <Router>
        <AppContent user={user} />
      </Router>
    </FinanceProvider>
  );
}

export default App;
