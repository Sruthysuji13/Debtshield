import React from "react";
import "../styles/Topbar.css";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const navigate = useNavigate(); // for navigation
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h2>Welcome Back 👋</h2>
        <p>{today}</p>
      </div>
      <div className="topbar-right">
        <FaBell className="icon" />
        <FaUserCircle
          className="icon profile-icon"
          onClick={() => navigate("/profile")}
          style={{ cursor: "pointer" }}
        />
      </div>
    </div>
  );
};

export default Topbar;
