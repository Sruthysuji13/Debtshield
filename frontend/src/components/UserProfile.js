import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./../styles/UserProfile.css";

const UserProfile = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate(); //  get navigate function

  useEffect(() => {
    const storedEmail = "user@email.com"; // replace with real auth later
    setEmail(storedEmail);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", { name, age, email });
    alert("Profile saved (local only for now)");

    navigate("/dashboard");
  };

  return (
    <div className="user-profile">
      <h2>User Profile</h2>
      <form onSubmit={handleSubmit} className="profile-form">
        <label>
          Name:
          <input
            type="text"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Age:
          <input
            type="number"
            value={age}
            required
            onChange={(e) => setAge(e.target.value)}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
};

export default UserProfile;
