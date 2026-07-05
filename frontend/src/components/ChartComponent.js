// src/components/ChartComponent.js
import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';

const ChartComponent = ({ data }) => {
  return (
    <div className="chart-container">
      <h3 className="chart-title">Income vs Expenses (Last 6 Months)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, bottom: 5, left: 0 }}>
          <Line type="monotone" dataKey="income" stroke="#4caf50" strokeWidth={2} />
          <Line type="monotone" dataKey="expenses" stroke="#f44336" strokeWidth={2} />
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;
