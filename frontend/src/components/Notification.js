import React, { useEffect } from "react";
import "../styles/Notification.css";

const Notification = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // auto-dismiss after 5 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="notification">
      <span>{message}</span>
      <button className="close-btn" onClick={onClose}>X</button>
    </div>
  );
};

export default Notification;
