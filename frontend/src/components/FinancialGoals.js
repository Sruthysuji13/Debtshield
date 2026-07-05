// Updated FinancialGoals.js with Firebase sync

import React, { useState, useEffect } from "react";
import GoalForecast from "./GoalForecast";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { auth } from "./firebase";
import { addData, getData } from "./firebase";
import "../styles/FinancialGoals.css";

const FinancialGoals = () => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState({
    goal: "",
    target: "",
    deadline: "",
    monthlyContribution: "",
  });
  const [editingGoal, setEditingGoal] = useState(null);
  const user = auth.currentUser;

  // Load goals from localStorage and Firebase on mount
  useEffect(() => {
    const savedGoals = localStorage.getItem("financialGoals");
    if (savedGoals) setGoals(JSON.parse(savedGoals));

    const fetchFromFirebase = async () => {
      if (user) {
        const firebaseGoals = await getData(user.uid, "financialGoals");
        if (firebaseGoals) setGoals(firebaseGoals);
      }
    };

    fetchFromFirebase();
  }, [user]);

  // Sync goals to localStorage and Firebase
  useEffect(() => {
    localStorage.setItem("financialGoals", JSON.stringify(goals));
    const syncToFirebase = async () => {
      if (user) await addData(user.uid, "financialGoals", goals);
    };
    syncToFirebase();
  }, [goals, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewGoal((prev) => ({ ...prev, [name]: value }));
  };

  const addOrUpdateGoal = () => {
    if (!newGoal.goal || !newGoal.target || !newGoal.deadline || !newGoal.monthlyContribution) return;

    if (editingGoal) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingGoal.id
            ? {
                ...g,
                ...newGoal,
                target: parseInt(newGoal.target),
                monthlyContribution: parseInt(newGoal.monthlyContribution),
              }
            : g
        )
      );
      setEditingGoal(null);
    } else {
      setGoals((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...newGoal,
          achieved: 0,
          target: parseInt(newGoal.target),
          monthlyContribution: parseInt(newGoal.monthlyContribution),
        },
      ]);
    }

    setNewGoal({ goal: "", target: "", deadline: "", monthlyContribution: "" });
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    setNewGoal({
      goal: goal.goal,
      target: goal.target,
      deadline: goal.deadline,
      monthlyContribution: goal.monthlyContribution,
    });
  };

  const handleDelete = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  const handleAchievedChange = (id, value) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, achieved: Math.min(parseInt(value), g.target) } : g
      )
    );
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const end = new Date(deadline);
    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff > 0 ? `${diff} days left` : "Deadline passed";
  };

  return (
    <div className="goals-container dark-bg">
      <h2 className="goals-heading" style={{ textAlign: "center" }}>🎯 Financial Goals</h2>

      <p className="intro-msg" style={{ textAlign: "center" }}>
        <em>
          “Financial Goals” is like a digital piggy bank with a purpose.<br />
          You can decide what you are saving for, how much, and by when.<br />
          Your dashboard just helps you stay on track!<br />
        </em>
      </p>
      <br /><br />
      <p>Example Goals:<br />
        Emergency Fund - Save ₹50,000 for unexpected expenses<br />
        Vacation Fund - Save ₹30,000 for a trip to Manali<br />
        Buy a Laptop - Save ₹80,000 for a new MacBook<br />
        Pay off Debt - Pay off ₹20,000 credit card bill
      </p>
      <br /><br />

      <div className="goal-form">
        <input type="text" name="goal" placeholder="Enter goal (e.g., iPhone 16, Trip to Bali)" value={newGoal.goal} onChange={handleChange} />
        <input type="number" name="target" placeholder="Target Amount (₹)" value={newGoal.target} onChange={handleChange} />
        <input type="number" name="monthlyContribution" placeholder="Monthly Contribution (₹)" value={newGoal.monthlyContribution} onChange={handleChange} />
        <input type="date" name="deadline" value={newGoal.deadline} onChange={handleChange} />
        <button onClick={addOrUpdateGoal}>{editingGoal ? "Update Goal" : "Add Goal"}</button>
      </div>

      <div className="goal-list">
        {goals.map((g) => {
          const progress = Math.min((g.achieved / g.target) * 100, 100);
          return (
            <div key={g.id} className="goal-item">
              <div className="goal-header">
                <span className="goal-name">{g.goal}</span>
                <span className="goal-value">₹{g.achieved.toLocaleString()} / ₹{g.target.toLocaleString()}</span>
              </div>

              <div style={{ width: 80, height: 80, margin: "10px auto" }}>
                <CircularProgressbar
                  value={progress}
                  text={`${Math.floor(progress)}%`}
                  styles={buildStyles({
                    pathColor: progress >= 100 ? "#00e676" : "#00bcd4",
                    textColor: "#fff",
                    trailColor: "#444",
                    textSize: "18px",
                  })}
                />
              </div>

              <div className="goal-update">
                <label>Update Achieved: </label>
                <input type="number" value={g.achieved} onChange={(e) => handleAchievedChange(g.id, e.target.value)} min="0" max={g.target} />
              </div>

              <div className="goal-feedback-motivation">
                {progress >= 100 ? (
                  <span className="goal-message achieved">🎉 Congratulations! You’ve achieved your goal of ₹{g.target.toLocaleString()}!</span>
                ) : (
                  <>
                    <span className="goal-message saving-left">💰 Only ₹{(g.target - g.achieved).toLocaleString()} more to go!</span><br />
                    <span className="goal-message progress-msg">
                      {progress < 25 && `🚀 Great start! Keep going — just ₹${(g.target - g.achieved).toLocaleString()} to reach your goal!`}
                      {progress >= 25 && progress < 50 && `🔥 You’re nearly halfway there! Save ₹${(g.target - g.achieved).toLocaleString()} more to win!`}
                      {progress >= 50 && progress < 75 && `🎯 You're over halfway! Only ₹${(g.target - g.achieved).toLocaleString()} left — stay strong!`}
                      {progress >= 75 && progress < 100 && `💪 So close! Just ₹${(g.target - g.achieved).toLocaleString()} more and you’ve got this!`}
                    </span>
                  </>
                )}
              </div>

              <GoalForecast targetAmount={g.target} currentAmount={g.achieved} monthlyContribution={g.monthlyContribution} />

              <div className="goal-feedback" style={{ marginTop: "10px", fontStyle: "italic" }}>
                {g.achieved >= g.target ? (
                  <span style={{ color: "limegreen" }}>🎉 Congratulations! You’ve achieved your goal.</span>
                ) : (
                  <span style={{ color: "orange" }}>💰 ₹{(g.target - g.achieved).toLocaleString()} more to go to reach your goal!</span>
                )}
              </div>

              <div className="goal-footer">
                <span className="goal-deadline">Deadline: {g.deadline} ({getDaysLeft(g.deadline)})</span>
                <div className="goal-actions">
                  <button onClick={() => handleEdit(g)}>✏️ Edit</button>
                  <button onClick={() => handleDelete(g.id)}>🗑️ Delete</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FinancialGoals;
