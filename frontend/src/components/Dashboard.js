import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import BudgetPlan from "./BudgetPlan";
import Expenses from "./Expenses";
import FinancialGoals from "./FinancialGoals";
import InvestmentAcademy from "./InvestmentAcademy";
import InvestmentTracker from "./InvestmentTracker";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";
import "../styles/dashboard.css";

const Dashboard = () => {
  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#f43f5e"];

  const pieData = [
    { name: "Needs (50%)", value: 50 },
    { name: "Wants (30%)", value: 30 },
    { name: "Savings (20%)", value: 20 },
  ];

  const incomePriorityData = [
    { name: "Expenses", value: 50 },
    { name: "Emergency Fund", value: 20 },
    { name: "Investments", value: 20 },
    { name: "Entertainment", value: 10 },
  ];

  const savingsGrowthData = [
    { year: "2020", savings: 2000 },
    { year: "2021", savings: 4500 },
    { year: "2022", savings: 8000 },
    { year: "2023", savings: 12000 },
    { year: "2024", savings: 18000 },
  ];

  const spendingImpactData = [
    { label: "Controlled", income: 4000, expenses: 2800 },
    { label: "Uncontrolled", income: 4000, expenses: 4600 },
  ];

  const stressData = [
    { level: "No Plan", stress: 90 },
    { level: "Basic Plan", stress: 60 },
    { level: "Proper Plan", stress: 30 },
  ];

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="dashboard-main">
        <Topbar />
        <div className="dashboard-content p-4 overflow-y-auto max-h-screen">

  {/* 👋 Welcome Message */}
  <div className="welcome-message card mb-8">
    <h2 className="text-2xl font-semibold text-gray-800 mb-2"> Welcome to DebtShield!</h2><br></br>
    <p className="text-gray-600 text-lg">
      You're one step closer to a stress-free financial life. Tracking your spending, saving early, and planning wisely are keys to freedom and peace of mind. 
    </p>
    <p className="text-gray-600 text-md mt-2">
      Let’s build healthy money habits together and take control of your future — one smart choice at a time! 
    </p>
  </div>


          {/* ✅ Priority Income Allocation */}
          <div className="card mb-8">
            <h3 className="card-title"> How to Prioritize Your Income</h3>
            <p className="card-text">
              A smart income plan ensures essentials and future goals are secured.
            </p>
            <br></br>
            <ul className="priority-list">
              <strong>1. Expenses (50%)</strong> – Rent, bills, food, transport.<br></br>
           <strong>2. Emergency Fund (20%)</strong> – Build financial security.<br></br>
              <strong>3. Investments (20%)</strong> – Grow your wealth over time.<br></br>
              <strong>4. Entertainment (10%)</strong> – Guilt-free fun and leisure.<br></br>
            </ul>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={incomePriorityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {incomePriorityData.map((entry, index) => (
                    <Cell key={`priority-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 📊 50/30/20 Budget Rule */}
          <div className="card mb-8">
            <h3 className="card-title">📊 Ideal Budget Allocation (50/30/20 Rule)</h3>
            <p className="card-text">Balance your money to cover needs, wants, and savings.</p>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 🧠 Stress vs Planning */}
          <div className="card mb-8">
            <h3 className="card-title">🧠 Financial Planning Reduces Stress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={stressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="level" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="stress" stroke="#f97316" fill="#fcd34d" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* 📈 Saving Early */}
          <div className="card mb-8">
            <h3 className="card-title">📈 Power of Saving Early</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={savingsGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="savings" stroke="#22c55e" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 💸 Uncontrolled Spending */}
          <div className="card mb-8">
            <h3 className="card-title">💸 Uncontrolled Spending Can Lead to Debt</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={spendingImpactData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#3b82f6" />
                <Bar dataKey="expenses" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Routes */}
          <Routes>
            <Route path="/budget" element={<BudgetPlan />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/goals" element={<FinancialGoals />} />
            <Route path="/invest" element={<InvestmentAcademy />} />
          </Routes>
        </div>
      </div>

      {/* Chatbot Icon */}
      <div className="chatbot-icon" title="Ask a Finance Question">💬</div>
    </div>
  );
};

export default Dashboard;
