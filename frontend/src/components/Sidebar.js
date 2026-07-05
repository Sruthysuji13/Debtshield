import React from "react";
import "../styles/Sidebar.css";

import {
  FaChartPie,
  FaWallet,
  FaBullseye,
  FaSignOutAlt,
  FaPiggyBank,
  FaChartLine, // New icon for Investment Tracker
} from "react-icons/fa";

import { useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navItems = [
    { label: "Expenses", icon: <FaWallet />, path: "/expenses" },
    { label: "Budget Plan", icon: <FaChartPie />, path: "/budget" },
    { label: "Goals", icon: <FaBullseye />, path: "/goals" },
    { label: "Your Investment Guide", icon: <FaPiggyBank />, path: "/investment" },
    { label: "Investment Tracker", icon: <FaChartLine />, path: "/investment-tracker" }, // <-- Added here
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">DebtShield</h2>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li
            key={item.path}
            className={location.pathname === item.path ? "active" : ""}
            onClick={() => navigate(item.path)}
          >
            {item.icon} {item.label}
          </li>
        ))}
        <li onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
