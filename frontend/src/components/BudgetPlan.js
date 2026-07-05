import React, { useContext, useState } from "react";
import { FinanceContext } from "../contexts/FinanceContext";
import "../styles/BudgetPlan.css";
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#0088FE"];

const BudgetPlan = () => {
  const { income, savingsGoal, expenses, debts, financialGoals } = useContext(FinanceContext);
  const [showRecommendations] = useState(true);
  const [sipAmount, setSipAmount] = useState(1000);
  const [sipYears, setSipYears] = useState(5);
  const [sipRate, setSipRate] = useState(12);
  const [sipResult, setSipResult] = useState(null);

  const spendingBenchmarks = {
    groceries: 0.15,
    entertainment: 0.10,
    transportation: 0.10,
    utilities: 0.10,
    rent: 0.30,
    others: 0.10,
  };

  const spendingByCategory = {};
  expenses.forEach((exp) => {
    const category = exp.category.toLowerCase();
    if (!spendingByCategory[category]) {
      spendingByCategory[category] = 0;
    }
    spendingByCategory[category] += exp.amount;
  });

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalDebts = debts.reduce((sum, debt) => sum + debt.monthlyPayment, 0);
  const remaining = income - totalExpenses - totalDebts - savingsGoal;

  const pieData = [
    { name: "Expenses", value: totalExpenses },
    { name: "Debts", value: totalDebts },
    { name: "Savings", value: savingsGoal },
    { name: "Remaining", value: Math.max(remaining, 0) },
  ];

  const recommendations = [];

  Object.keys(spendingByCategory).forEach((cat) => {
    const actual = spendingByCategory[cat];
    const ideal = (spendingBenchmarks[cat] || 0.1) * income;
    const diff = actual - ideal;

    if (actual > ideal) {
      recommendations.push(
        `You’re spending ₹${actual.toFixed(0)} on ${cat}, which is ₹${diff.toFixed(0)} more than what’s usually advised. You might want to trim it a bit — even saving ₹${(diff * 0.5).toFixed(0)} can help.`
      );
    } else {
      recommendations.push(
        `Your spending on ${cat} looks solid — ₹${actual.toFixed(0)} compared to the suggested ₹${ideal.toFixed(0)}. Keep it up!`
      );
    }
  });

  const expensesRatio = totalExpenses / income;
  if (expensesRatio > 0.6) {
    recommendations.push(
      `Right now, about ${Math.round(expensesRatio * 100)}% of your income is going towards spending. Try reviewing areas like subscriptions or dining out to ease things.`
    );
  } else {
    recommendations.push(`You're using ${Math.round(expensesRatio * 100)}% of your income on expenses. That’s manageable — great job balancing things!`);
  }

  const savingsRatio = savingsGoal / income;
  if (savingsGoal < income * 0.2) {
    const suggested = (income * 0.2).toFixed(0);
    recommendations.push(`Your savings target is ₹${savingsGoal}, but bumping it to ₹${suggested} could offer more security. Consider rounding up if possible.`);
  } else {
    recommendations.push(`Awesome! You're saving ${Math.round(savingsRatio * 100)}% of your income. Keep nurturing that habit.`);
  }

  if (savingsGoal >= income * 0.4) {
    recommendations.push(`You're saving over 40% of your income — impressive! Just make sure it’s not stretching your monthly needs too thin.`);
  }

  debts.forEach((debt) => {
    const ratio = debt.monthlyPayment / income;
    if (ratio > 0.2) {
      recommendations.push(`Your "${debt.type}" payment takes up ${Math.round(ratio * 100)}% of your income. It might be worth exploring refinancing or paying it down faster.`);
    } else {
      recommendations.push(`Your "${debt.type}" payments are in a good place — just ${Math.round(ratio * 100)}% of your income.`);
    }
  });

  const transportation = expenses.find((exp) => exp.category.toLowerCase() === "transportation");
  if (transportation) {
    const ratio = transportation.amount / income;
    if (ratio > 0.15) {
      recommendations.push(`Transport seems to be eating up ${Math.round(ratio * 100)}% of your income. Could shared rides or public transport help cut that down?`);
    } else {
      recommendations.push(`Transport costs are efficient at just ${Math.round(ratio * 100)}%. Well managed!`);
    }
  }

  const entertainment = expenses.find((exp) => exp.category.toLowerCase() === "entertainment");
  const groceries = expenses.find((exp) => exp.category.toLowerCase() === "groceries");
  let reallocationSuggestion = null;

  if (debts.length > 0) {
    const topDebt = debts.reduce((max, d) => (d.monthlyPayment > max.monthlyPayment ? d : max), debts[0]);
    if (entertainment && entertainment.amount > income * 0.15) {
      reallocationSuggestion = `Think about shifting ₹${Math.min(1500, entertainment.amount * 0.3).toFixed(0)} from "Entertainment" to speed up your "${topDebt.type}" debt repayment. Small moves, big impact.`;
    } else if (groceries && groceries.amount > income * 0.25) {
      reallocationSuggestion = `Maybe trim ₹${Math.min(1000, groceries.amount * 0.2).toFixed(0)} from groceries and apply it toward your "${topDebt.type}" debt. Even a little helps.`;
    }
  }

  if (remaining > 0 && remaining > income * 0.05) {
    recommendations.push(`You’ve got ₹${remaining} left this month. Consider adding ₹${(remaining * 0.3).toFixed(0)} to your savings for a rainy day.`);
  }

  financialGoals?.forEach((goal) => {
    const text = goal.text.toLowerCase();
    const deadline = new Date(goal.deadline);
    const now = new Date();
    const timeRemaining = Math.ceil((deadline - now) / (1000 * 3600 * 24)); // days remaining

    if (timeRemaining <= 0) {
      recommendations.push(`Your goal "${goal.text}" has passed its deadline. Consider reassessing your financial plan or extending your goal.`);
    } else {
      recommendations.push(`Your goal "${goal.text}" has ${timeRemaining} days left. To achieve it faster, try cutting back on expenses in categories like entertainment, dining out, or groceries.`);
    }

    if (text.includes("vacation") || text.includes("travel")) {
      recommendations.push(`Planning a trip? Try cutting back slightly on entertainment or dining out to save extra for your vacation fund.`);
    } else if (text.includes("home") || text.includes("house")) {
      recommendations.push(`Saving for a home? Consider setting aside an extra ₹1000–₹2000 by trimming utility, groceries, or entertainment this month.`);
    } else if (text.includes("emergency")) {
      recommendations.push(`For an emergency fund, redirect any remaining balance (₹${remaining}) toward savings. Even small amounts add up.`);
    } else if (text.includes("education") || text.includes("study")) {
      recommendations.push(`To meet your education goal faster, review your expenses for recurring costs you can pause or minimize.`);
    } else if (text.includes("debt")) {
      recommendations.push(`If you're aiming to be debt-free, use any excess savings or cut from entertainment to make an extra payment this month.`);
    } else {
      recommendations.push(`To help achieve your goal: "${goal.text}", try reducing one flexible category like entertainment, and redirect the savings.`);
    }
  });

  const sipVsBankData = [
    {
      period: "25 Years",
      Bank: 950000,
      SIP: 3300000,
    },
    {
      period: "30 Years",
      Bank: 1200000,
      SIP: 6600000,
    },
  ];

  const renderComparisonChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={sipVsBankData}>
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
        <Legend />
        <Bar dataKey="Bank" fill="#8884d8" name="Bank Savings" />
        <Bar dataKey="SIP" fill="#00C49F" name="SIP Investment" />
      </BarChart>
    </ResponsiveContainer>
  );

  return (
    <div className="budget-plan-container">
      <h2>Budget Overview</h2>
      <div className="summary">
        <p><strong>Total Income:</strong> ₹{income}</p>
        <p><strong>Total Expenses:</strong> ₹{totalExpenses}</p>
        <p><strong>Total Debt Payments:</strong> ₹{totalDebts}</p>
        <p><strong>Savings Goal:</strong> ₹{savingsGoal}</p>
        <p className={remaining < 0 ? "negative" : "positive"}>
          <strong>Remaining Balance:</strong> ₹{remaining}{" "}
          {remaining < 0 && <span title="You are overspending">⚠️</span>}
        </p>
      </div>

      <div className="chart-section">
        <h2 style={{ color: "#fff", marginBottom: "1rem" }}>Spending Breakdown</h2>
        <ResponsiveContainer width="100%" height={450}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={140}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend layout="horizontal" verticalAlign="bottom" align="center" />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="expense-list">
        <h3>Expense Details</h3>
        <ul>
          {expenses.map((exp, index) => (
            <li key={index}>
               {exp.category} — ₹{exp.amount} (
              {((exp.amount / income) * 100).toFixed(1)}% of income)
            </li>
          ))}
        </ul>
      </div>

      <div className="financial-goals mb-4 p-4 bg-white shadow rounded-lg">
        <h3 className="text-lg font-semibold mb-2"><br />Your Financial Goals</h3>
        <ul className="list-disc list-inside">
          <li>Monthly Savings Target: ₹{savingsGoal}</li><br />
          {financialGoals?.map((goal, index) => (
            <li key={index}>{goal.text} (Deadline: {goal.deadline})</li>
          ))}
        </ul>
      </div>

      {showRecommendations && (
        <div className="ai-recommendations">
          <h3>💡 Smart Suggestions</h3>
          <ul>
            {recommendations.map((rec, index) => (
              <li key={index}>• {rec}</li>
            ))}
            {reallocationSuggestion && (
              <li>• {reallocationSuggestion}</li>
            )}
          </ul>
        </div>
      )}
       <div className="sip-story mt-10 p-6 bg-white shadow rounded-lg">
        <br/>
       <h3><b>You've got money left after budgeting — why not make it grow?</b></h3>

<h4><br/>Start investing as little as ₹2,000/month in a SIP and watch it grow into lakhs! Check out this short financial story to understand the benefits of early investment!
  </h4>


  <h3 className="text-lg font-bold mb-4"><br/>📖 Ananya’s Journey to ₹66 Lakhs</h3><br/>
<p className="mb-2">
  Meet <strong>Ananya</strong>, a 25-year-old professional who decided to invest ₹2,000 every month. <br/>She had two options:<br/> 1. A regular bank savings account (4% return) <br/> 2. A SIP (15% return).
</p>
<br/>
<h3>SIP Investment</h3>
<ul>
  <li>Monthly Investment: ₹2000</li>
  <li>Expected Annual Return: 15% (typical for long-term equity mutual funds)</li>
  <li>Time Period: 30 years</li>
</ul>
<br/>
<h3>Bank Savings</h3>
<ul>
  <li>Monthly Investment: ₹2000</li>
  <li>Interest Rate: 3.5% (typical savings account)</li>
  <li>Time Period: 30 years</li>
</ul>
<br/>

<h3 className="text-lg font-semibold mb-3">📊 Result Summary After 30 Years</h3>
<br/>
<table className="custom-table">
  <thead>
    <tr className="bg-gray-100">
      <th className="border px-4 py-2 font-medium">Metric</th>
      <th className="border px-4 py-2 font-medium">SIP (15% Return)</th>
      <th className="border px-4 py-2 font-medium">Bank Savings (3.5%)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="border px-4 py-2">Total Invested</td>
      <td className="border px-4 py-2">₹7,20,000</td>
      <td className="border px-4 py-2">₹7,20,000</td>
    </tr>
    <tr>
      <td className="border px-4 py-2">Estimated Maturity Value</td>
      <td className="border px-4 py-2">₹1,40,70,000+</td>
      <td className="border px-4 py-2">₹11,70,000+</td>
    </tr>
    <tr>
      <td className="border px-4 py-2">Total Profit</td>
      <td className="border px-4 py-2">₹1.33 Cr+</td>
      <td className="border px-4 py-2">₹4.5 Lakh+</td>
    </tr>
  </tbody>
</table>
<br/>

        {renderComparisonChart()}

        <p className="mt-4">
          After <strong>30 years</strong>, her SIP could grow to <strong>₹1,40,70,000+</strong> compared to ₹11,70,000+ in a bank. 
         
        </p>
        <p className="mt-2 font-semibold text-green-700">
         <h2><br/> The earlier you start, the more your money grows. Start your SIP today! <br/>Try out different starting amounts and investing period and see how you amount grows!</h2>
        </p>
      </div>

      <div className="sip-calculator mt-6 p-4 bg-white shadow rounded-lg">
        <h3 className="text-lg font-semibold mb-3"><br /><br />📈 SIP Growth Calculator</h3>
        <div className="sip-form mb-4">
          <label>
            Monthly Investment (₹):{" "}
            <input
              type="number"
              value={sipAmount}
              onChange={(e) => setSipAmount(Number(e.target.value))}
              className="ml-2 p-1 border rounded"
            />
          </label>
          <br />
          <label>
            Investment Period (Years):{" "}
            <input
              type="number"
              value={sipYears}
              onChange={(e) => setSipYears(Number(e.target.value))}
              className="ml-2 p-1 border rounded"
            />
          </label>
          <br />
          <label>
            Expected Annual Return (%):{" "}
            <input
              type="number"
              value={sipRate}
              onChange={(e) => setSipRate(Number(e.target.value))}
              className="ml-2 p-1 border rounded"
            />
          </label>
        </div>

        <button
          onClick={() => {
            const months = sipYears * 12;
            const monthlyRate = sipRate / 12 / 100;
            const maturity = sipAmount * (((Math.pow(1 + monthlyRate, months) - 1) * (1 + monthlyRate)) / monthlyRate);
            setSipResult(maturity.toFixed(0));
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-4 rounded"
        >
          Calculate
        </button>

        {sipResult && (
          <div className="mt-4 text-green-700 font-semibold">
            🎉 Your investment could grow to <strong>₹{sipResult}</strong> in {sipYears} years!
           <br/> Why wait? Start investing today and watch your money grow!<br/>
          </div>
        )}
      </div>

     
    </div>
  );
};

export default BudgetPlan;
