import React, { useState, useEffect } from "react";
import "../styles/InvestmentTracker.css";
import axios from "axios";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const TWELVE_DATA_API_KEY = "f2798eecf1904e36ba265b0a08494224";
const RAPIDAPI_KEY = "2c0a5cbc66msh7d2b78669aa47b2p1988c4jsne5222b9c0644";
const BONDLAYER_API_KEY = "YOUR_BONDLAYER_API_KEY";

const InvestmentTracker = () => {
  const [investments, setInvestments] = useState([]);
  const [formData, setFormData] = useState({
    type: "",
    symbol: "",
    amount: "",
    quantity: "",
    date: ""
  });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("investments");
    if (saved) setInvestments(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("investments", JSON.stringify(investments));
  }, [investments]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const getStockCurrentPrice = async (symbol) => {
    try {
      const res = await axios.get("https://api.twelvedata.com/quote", {
        params: {
          symbol: symbol,
          apikey: TWELVE_DATA_API_KEY
        }
      });
      return parseFloat(res.data.close);
    } catch (error) {
      console.error("Stock price error:", error);
      return null;
    }
  };

  const getMutualFundNAV = async (schemeCode) => {
    try {
      const response = await axios.get("https://mutual-fund-india.p.rapidapi.com/mf_detail", {
        params: { scheme_code: schemeCode },
        headers: {
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'mutual-fund-india.p.rapidapi.com'
        }
      });
      return parseFloat(response.data?.data?.NAV);
    } catch (err) {
      console.error("Mutual fund error:", err);
      return null;
    }
  };

  const getBondValue = async (symbol) => {
    try {
      const res = await axios.get(`https://api.bondlayer.com/v1/price?symbol=${symbol}&apikey=${BONDLAYER_API_KEY}`);
      return parseFloat(res.data.price);
    } catch (err) {
      console.error("Bond API error:", err);
      return null;
    }
  };

  const calculatePPFValue = (amount, date) => {
    const ppfRate = 0.071;
    const investedDate = new Date(date).getTime();
    const today = Date.now();
    const years = (today - investedDate) / (1000 * 60 * 60 * 24 * 365.25);
    return parseFloat((amount * Math.pow(1 + ppfRate, years)).toFixed(2));
  };

  const handleAddInvestment = async () => {
    const { type, symbol, amount, quantity, date } = formData;
    const parsedAmount = parseFloat(amount);
    const parsedQuantity = parseFloat(quantity || "1");

    if (!type || !date || (!parsedAmount || isNaN(parsedAmount))) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    let currentValue = 0;

    try {
      const upperSymbol = symbol.toUpperCase();

      if (type === "stock") {
        const price = await getStockCurrentPrice(upperSymbol);
        if (!price) throw new Error("Invalid stock symbol.");
        currentValue = price * parsedQuantity;
      } else if (type === "mutual fund") {
        const nav = await getMutualFundNAV(symbol);
        if (!nav) throw new Error("Invalid mutual fund code.");
        const units = parsedAmount / nav;
        currentValue = nav * units;
      } else if (type === "bond") {
        const bondPrice = await getBondValue(symbol);
        if (!bondPrice) throw new Error("Invalid bond symbol.");
        const units = parsedAmount / bondPrice;
        currentValue = bondPrice * units;
      } else if (type === "ppf") {
        currentValue = calculatePPFValue(parsedAmount, date);
      }

      const gainLoss = currentValue - parsedAmount;
      const percent = ((gainLoss / parsedAmount) * 100).toFixed(2);

      const newEntry = {
        ...formData,
        symbol: symbol || "-",
        amount: parsedAmount,
        currentValue: parseFloat(currentValue.toFixed(2)),
        gainLoss,
        percent,
        id: editingId || Date.now()
      };

      setInvestments(prev => {
        if (editingId) {
          return prev.map((inv) => (inv.id === editingId ? newEntry : inv));
        }
        return [...prev, newEntry];
      });

      setFormData({ type: "", symbol: "", amount: "", quantity: "", date: "" });
      setEditingId(null);
    } catch (error) {
      alert(error.message || "Error fetching current value.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    const updated = investments.filter(inv => inv.id !== id);
    setInvestments(updated);
  };

  const handleEdit = (inv) => {
    setFormData({
      type: inv.type,
      symbol: inv.symbol,
      amount: inv.amount,
      quantity: inv.quantity || "",
      date: inv.date
    });
    setEditingId(inv.id);
  };

  const totalGain = investments.reduce((sum, inv) => sum + inv.gainLoss, 0);
  const totalAmount = investments.reduce((sum, i) => sum + parseFloat(i.amount), 0);
  const totalPercent = totalAmount > 0 ? ((totalGain / totalAmount) * 100).toFixed(2) : 0;

  return (
    <div className="investment-tracker-container">
      <h2>📊 Investment Tracker</h2>

      <div className="input-form">
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="stock">Stock</option>
          <option value="mutual fund">Mutual Fund</option>
          <option value="bond">Bond</option>
          <option value="ppf">PPF</option>
        </select>

        {(formData.type === "stock") && (
          <>
            <input
              type="text"
              name="symbol"
              placeholder="Stock Symbol (e.g. TCS)"
              value={formData.symbol}
              onChange={handleChange}
            />
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
            />
          </>
        )}

        {(formData.type === "mutual fund" || formData.type === "bond") && (
          <input
            type="text"
            name="symbol"
            placeholder="Scheme Code or Bond Symbol"
            value={formData.symbol}
            onChange={handleChange}
          />
        )}

        <input
          type="number"
          name="amount"
          placeholder="Initial Amount (₹)"
          value={formData.amount}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        <button onClick={handleAddInvestment} disabled={loading}>
          {editingId ? "Update" : loading ? "Adding..." : "Add Investment"}
        </button>
      </div>

      {investments.length > 0 && (
        <div className="summary-card">
          <h3> Net : ₹{totalGain.toFixed(2)} ({totalPercent}% overall)</h3>
        </div>
      )}

      <div className="table-section">
        <h3>📈 Your Investments</h3>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Symbol</th>
              <th>Initial ₹</th>
              <th>Date</th>
              <th>Current ₹</th>
              <th>Gain/Loss</th>
              <th>% Return</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {investments.map((inv) => (
              <tr key={inv.id}>
                <td>{inv.type}</td>
                <td>{inv.symbol}</td>
                <td>₹{inv.amount}</td>
                <td>{inv.date}</td>
                <td>₹{inv.currentValue}</td>
                <td style={{ color: inv.gainLoss >= 0 ? "green" : "red" }}>
                  ₹{inv.gainLoss.toFixed(2)}
                </td>
                <td>{inv.percent}%</td>
                <td>
                  <button onClick={() => handleEdit(inv)}>Edit</button>
                  <button onClick={() => handleDelete(inv.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="chart-section">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={investments}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="symbol" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#8884d8" />
            <Bar dataKey="currentValue" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default InvestmentTracker;