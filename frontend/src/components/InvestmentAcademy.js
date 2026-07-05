// components/InvestmentAcademy.js

import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import '../styles/Investment.css';

const tabContent = {
  "What are Investments?": {
  title: "📘 What are Investments?",
  text: `
    <div class="investment-section">
      <p>Investing means putting your money into assets like stocks, mutual funds, or property with the hope of growing its value over time. Unlike saving, investing involves some risk but offers greater potential rewards.</p>

      <h3 class="section-heading"> How To Start Investing in Stocks in 2025 and Beyond</h3>
      <p class="subheading">A 7-Step Guide to Jump-Start Your Investing Journey</p>

      <p>Investing in stocks can be a powerful way to build wealth. Here's how to get started:</p>
      <ul class="bullet-points">
        <li> <strong>Set Clear Goals:</strong> Know what you're investing for — retirement, education, travel, etc.</li>
        <li> <strong>Determine Your Risk Appetite:</strong> How much can you afford to lose? More risk can mean more reward — but not always.</li>
        <li> <strong>Choose a Reliable Platform:</strong> Use trusted brokers or apps like Groww, Zerodha, or Upstox.</li>
        <li> <strong>Learn the Basics:</strong> Understand terms like stocks, bonds, mutual funds, SIPs, and ETFs.</li>
        <li> <strong>Start Small:</strong> Don’t wait to be rich to invest — even ₹1000 monthly SIP can grow big!</li>
        <li> <strong>Diversify:</strong> Don’t put all eggs in one basket. Mix mutual funds, stocks, and government bonds.</li>
        <li> <strong>Stay Consistent:</strong> Long-term investing beats short-term timing every time!</li>
      </ul>

      <h4 class="takeaway">📎 Key Takeaways</h4>
      <ul class="key-takeaways">
        <li>✅ Investing lets your money work for you.</li>
        <li>✅ You can’t eliminate risk, but you can manage it.</li>
        <li>✅ Beginner investors today have access to more tools and resources than ever before.</li>
      </ul>

      <p>Start early, invest smart, and stay informed. You're planting seeds for your financial future today. 🌱💹</p>
    </div>
  `,
  chartData: [
    { year: 'Now', amount: 1000 },
    { year: 'Year 1', amount: 1100 },
    { year: 'Year 2', amount: 1250 },
    { year: 'Year 3', amount: 1500 },
    { year: 'Year 5', amount: 2000 }
  ],
  chartTitle: '📈 Growth from a Simple Investment (Illustration)'
},


 "How to Get Started?": {
  text: `
    
      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
        Step 1: Set Clear Investment Goals
      </h3>
      <p>
         Begin by specifying your financial objectives.
          Clear goals will guide your investment decisions and help you stay focused. 
          Consider both short-term and long-term goals, as they will affect your investment strategy.<br><br>
          Your objectives depend on your life stage and ambitions. 
          Younger investors tend to focus more on growth and long-term wealth accumulation, 
          while those closer to retirement typically prefer generating income and capital preservation.
           The more precise you are, the better.<br><br>


      </p>
      <ul>
        <li> <b>Be specific about your objectives:</b> Instead of vague goals like “save for retirement,”
         aim for specific targets like “accumulate $500,000 in my retirement fund by age 50.”</li>
        <li> <b>Determine your investment horizon:</b> Assess how long you have to achieve each goal.
         Longer time horizons often allow for more aggressive investment strategies, 
         while shorter ones may require more conservative approaches. </li>
        <li> <b>Evaluate your finances:</b> Be realistic about how much you can put toward your investment goals,
         considering your savings, regular income, and any other financial resources.</li>
         <li><b>Rank your goals:</b> Most of us balance several goals at once, and we have to prioritize saving for a home down payment,
          paying for a wedding next year, or preparing for retirement based on urgency and importance. 
          For example, saving for a down payment on a house might take precedence over planning a vacation.</li>
      </ul>

      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Step 2: Determine How Much You Can Afford To Invest
      </h3>
      <p>
      Pinpointing how much you can afford to put in stocks requires a clear-eyed assessment of your finances. 
      This step helps ensure that you are investing responsibly without endangering your financial stability.
        Before you begin, make sure your basics are covered — like monthly expenses,
        emergency funds, and loans. Only then decide how much of your money is
        "free" for investment.<br><br>
      </p>
      <ul>
        <li> <b>Review your income sources:</b> Begin by listing all your sources of income. Check if your employer offers 
        investment options with tax benefits or matching funds to amplify your investments.</li>
        <li><b>Establish an emergency fund:</b> Ensure you have a solid financial foundation before investing. Solid does not mean perfect. 
        This fund should cover a few months' worth of major expenses, such as mortgage or rent payments and other essential bills.</li>
        <li><b>Pay off high-interest debts:</b> Financial planners typically recommend paying down high-interest debts, such as credit card balances.
         The returns from investing in stocks are unlikely to outweigh the costs of high interest accumulating on these debts. 
         Thus, scrutinize each of your debts similarly, weighing the interest payments against potential investment returns.
          Likely, your debts will have to come first.
          <li><b>Create a budget: </b>Based on your financial assessment, decide how much money you can comfortably invest in stocks. You also want to know if you're starting with a lump sum or smaller amounts put in over time.
           Your budget should ensure that you are not dipping into funds you need for expenses.</li>
        <li> <b>Avoid investing borrowed money — start with what you own</b></li>
        <li> <b>Pay off high-interest debt first (like credit cards)</b></li>
        <li> <b>Even ₹100 or ₹500/month is a great start!</b></li>

        
      </ul>
      <p>Don't worry if your funds are less than you would wish.
         You wouldn't berate yourself for not being ready for a race on your first day of training; so, too, with investing.
         This is a marathon, not a sprint, and the journey is still ahead !!
         <br><br><b>Two crucial points:</b>
<ul><li>Only invest money you can afford to lose.</li>
<li>Never put yourself in a financially vulnerable position for the sake of investing.</li></ul>
Taking these seriously is what separates investing from gambling.</p><br>

      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Step 3: Understand Your Risk Tolerance
      </h3>
      <p>
        Every investment carries risk. The key is to know how much you’re comfortable
        losing temporarily in exchange for long-term gain.Understanding your risk tolerance is a cornerstone of investing. 
        It helps you align your comfort level with the inherent uncertainties of the stock market and financial goals.
      </p>
      <ul>
        <li> Are you okay seeing your investment go down 10% and staying calm?</li>
        <li> The more years you give it, the more risk you can afford</li>
        <li> If you're closer to retirement, choose safer assets</li>
        <li> Align investments with risk levels. Choose stocks and other investments that align with your risk tolerance. 
<br><b>Lower risk:</b> Dividend stocks and bonds.
<br><b>Moderate risk:</b> Midcap and large-capitalization stocks, index funds, and exchange-traded funds.
<br><b>High risk:</b> Small-cap stocks, growth stocks, and sector-specific investments. </li>
        <li> Your risk tolerance may change as your finances and goals evolve. Reassess your risk profile yearly or when major life events happen</li>
      </ul>

      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Step 4: Choose Where to Open Your Account
      </h3>
      <p>
        You need a Demat + Trading account to buy/sell stocks and mutual funds in India.
      </p>
      <ul>
        <li>
           Beginner-friendly platforms: Groww, Zerodha, Upstox
        </li>
        <li> Easy signup with Aadhaar + PAN</li>
        <li> Many have zero account opening fees</li>
        <li>
           Look for apps that offer SIPs, Index Funds, Mutual Funds, and Stocks
        </li>
      </ul>

      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Step 5: Fund Your Account
      </h3>
      <p>
        Once your account is open, transfer a small amount — maybe ₹500–₹1000 — to
        get started.
      </p>
      <ul>
        <li> Most apps allow UPI, bank transfer, or net banking</li>
        <li> Set up auto-invest (SIP) if possible</li>
        <li> Start with Index Funds or Balanced Mutual Funds</li>
      </ul>

      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Step 6: Pick Your First Investment
      </h3>
      <p>
        Don’t chase hot stocks. Instead, start slow and safe!
        Even experienced investors grapple with choosing the best stocks. 
        Beginners should look for stability, a strong track record, and the potential for steady growth. 
        Resist the temptation to gamble on risky stocks, hoping for a quick windfall. Long-term investing 
        is mostly slow and steady, not fast and rash.<br><br>
      </p>
      <ul>
        <li> Nifty50 Index Funds (diverse, low risk)</li>
        <li> Balanced Mutual Funds (debt + equity)</li>
        <li> PPF (for guaranteed returns over 15 years)</li>
      </ul>
      <br>

      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Step 7: Monitor, Learn & Grow
      </h3>
      <p>
        Stay informed, stay patient. Investing is a marathon, not a sprint.
      </p>
      <ul>
        <li> Read news on Moneycontrol, ET, or Finshots</li>
        <li> Follow YouTubers like Pranjal Kamra, CA Rachana</li>
        <li> Track your performance monthly, not daily</li>
      </ul>

      <p style={{ marginTop: "15px", fontStyle: "italic" }}>
         Remember: You don’t need to be rich to invest. You invest to become rich (in time).
      </p>
      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
       <br> FAQs<br>
       How Much Money Do I Need To Start Investing in Stocks?
      </h3>
      <p>The amount needed depends on the brokerage firm and the investments you're interested in. 
      Some online brokerages have no minimum deposit requirements, allowing you to start investing with
       a small amount of money. However, the price of individual stocks and the minimum investment for 
       certain mutual funds or ETFs might require you to start with more of an initial investment. 
       That said, there are many brokerages and investment options now for those starting with less to
        invest than there were a decade or two ago.</p><br>
    <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        Are Stock Funds Good for Beginner Investors?
      </h3>
      <p>Stock funds, including mutual funds and ETFs that invest in a diversified portfolio of stocks, 
      are a good option for beginner investors. They offer diversification, which helps spread risk 
      across different stocks, and are managed by professional fund managers. 
      In addition, stock funds allow beginners to invest in a broad range of stocks with a single
       investment, making it easier to get started without having to pick individual stocks.
        While you watch your mutual fund or ETF investment over time, you will also gain experience 
        about the ebb and flow of the stocks these funds hold, good knowledge that will help you when 
        investing later.</p>

        <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "20px" }}>
        <br>What Are the Risks of Investing?
        </h3>
        <p>Investing is a commitment of resources now toward a future financial goal.
         There are many levels of risk, with certain asset classes and investment products 
         inherently much riskier than others. It is always possible that the value of your
          investment will not increase over time. For this reason, a key consideration for investors 
            is how to manage their risk to achieve their financial goals, whether short- or long-term.</p>
    </>
  `,   
  chartTitle: "Your Investment Journey Begins",
  chartData: [
    { year: "Jan", amount: 500 },
    { year: "Feb", amount: 1000 },
    { year: "Mar", amount: 1500 },
    { year: "Apr", amount: 2000 },
  ],
},

"Benefits for Your Future": {
  text: `
    
      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
        Why Investing Early Changes Your Life
      </h3>
      <p>
        Let's walk through a real-life example with numbers, risks, and rewards so you can visualize the power of investing:
      </p>

      <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#f9fafb", borderRadius: "10px", lineHeight: "1.6" }}>
        <strong>📘 Investor Profile:</strong>
        • Name: Priya (Age 25) <br />
        • Goal: Build ₹10 Lakhs in 15 years<br />
        • Monthly Investment: ₹3,000 <br />
        • Investment Type: SIP in Mutual Fund (12% annual return)
      </div>

      <div style={{ marginTop: "10px", padding: "10px", backgroundColor: "#f0fdf4", borderLeft: "4px solid #22c55e", borderRadius: "5px" }}>
        <strong>Projected Returns:</strong>
        • Total Invested: ₹5.4 Lakhs<br />
        • Final Value: <b>₹12.6 Lakhs</b><br />
        •  Profit: <b>₹7.2 Lakhs</b>
      </div>

      <div style={{ marginTop: "10px", padding: "10px", backgroundColor: "#fef2f2", borderLeft: "4px solid #ef4444", borderRadius: "5px" }}>
        <strong>Worst-Case Market Return (6%):</strong>
        • Final Value: ₹7.85 Lakhs<br />
        • Still a gain of ₹2.45 Lakhs
      </div>

      <h4 style={{ marginTop: "30px", fontSize: "18px", fontWeight: "bold", color: "#0f172a" }}>
        <br> Investing vs. Bank Saving — The Power of Growth
      </h4>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{
          flex: 1,
          padding: '15px',
          backgroundColor: '#fff7ed',
          border: '1px solid #fbbf24',
          borderRadius: '8px'
        }}>
          <h4 style={{ fontWeight: 'bold' }}> Saving in Bank</h4>
            • Monthly Savings: ₹3,000<br>
            • Interest Rate: 3.5% per annum<br>
            • 15-Year Value: <b>₹6.8 Lakhs</b><br>
             • Profit: <b>~₹1.4 Lakhs only</b>
          
        </div>

        <div style={{
          flex: 1,
          padding: '15px',
          backgroundColor: '#ecfdf5',
          border: '1px solid #10b981',
          borderRadius: '8px'
        }}>
          <h4 style={{ fontWeight: 'bold' }}><br>Investing in SIPs</h4>
            • Monthly Investment: ₹3,000<br>
            • Return Rate: 12% per annum<br>
           • 15-Year Value: <b>₹12.6 Lakhs</b></br>
            • Profit: <b>₹7.2 Lakhs</b>
        </div>
      </div>

      <p style={{ marginTop: '15px', fontStyle: 'italic', color: '#2563eb' }}>
         <strong>Conclusion:</strong> Saving keeps your money safe, but <b>investing grows your wealth</b>. The earlier you start, the more you benefit from compounding.
         <strong>Want to reach ₹10+ Lakhs?</strong> All it takes is an amount per month and the will to start now!
            <br>Investing is not just about money; it's about your future. Start today, and watch your dreams grow!
            <br> Let's start your investment journey together. Start tracking your investments with <b>Debtshield!</b>
      </p>
    </>
    `,
  chartData: [
    { year: "Year 1", amount: 36000 },
    { year: "Year 5", amount: 228000 },
    { year: "Year 10", amount: 617000 },
    { year: "Year 15", amount: 1260000 },
  ],
  chartTitle: "Priya’s SIP Growth Over 15 Years",
},

  "Best Beginner Options": {
  text: `
<h3>📘 Best Investment Options for Beginners in 2025</h3>
<p>Not all investments are created equal. If you're just starting out, it’s important to choose the right investment based on how much risk you can handle and what your financial goals are.</p>

<h4> Explore Investments by Risk Type:</h4>

<strong>🟢 Low-Risk Investments</strong> — Safe & steady, perfect for conservative investors.
  <strong>🟡 Medium-Risk Investments</strong> — Balanced growth with manageable risk.
 <strong>🔴 High-Risk Investments</strong> — Potential for high rewards but comes with volatility.


<hr/>

<h3><br>🟢 Low-Risk Investment Options</h3>
<p>These are ideal if you prioritize capital protection and steady, guaranteed returns. Perfect for retirees or those close to retirement.</p>
<ul>
  <li><strong> Fixed Deposits (FDs):</strong> Stable returns, low risk, and ideal for parking large sums.</li>
  <li><strong>Public Provident Fund (PPF):</strong> Government-backed savings with compound interest and tax benefits. Great for long-term wealth building.</li>
  <li><strong> Treasury Bills:</strong> Issued by the Government of India for up to 365 days. Low yield, but highly secure.</li>
  <li><strong> Money Market Funds:</strong> Short-term debt investments with better returns than savings accounts.</li>
  <li><strong> Municipal Bonds:</strong> Bonds issued by local governments used for public projects. Offers tax-free income in some cases.</li>
</ul>

<hr/>

<h3><br>🟡 Medium-Risk Investment Options</h3>
<p>These are a sweet spot for most new investors — offering a balance between safety and growth.</p>
<ul>
  <li><strong> Balanced Mutual Funds:</strong> Invest in both equities and debt. Perfect for first-timers who want diversification.</li>
  <li><strong> Debt Funds:</strong> Invest in fixed-income assets like bonds. Good for consistent income with lower volatility.</li>
  <li><strong> Dividend-Paying Stocks:</strong> Regular income and long-term potential. Consider reliable “blue-chip” companies.</li>
  <li><strong> Exchange-Traded Funds (ETFs):</strong> Track indexes like Nifty or Sensex. Diversified and lower cost.</li>
  <li><strong> Corporate Bonds:</strong> Issued by companies to raise capital. Offers higher returns than FDs but with slightly more risk.</li>
</ul>

<hr/>

<h3><br>🔴 High-Risk Investment Options</h3>
<p>These can deliver high returns — but require a strong understanding of the market and higher tolerance for losses.</p>
<ul>
  <li><strong> Direct Equities:</strong> Buying company stocks directly. High risk, high reward, and ideal for long-term strategies.</li>
  <li><strong> Equity Mutual Funds:</strong> Invests primarily in stocks. Best suited for savvy investors with long-term goals.</li>
  <li><strong> FOREX Trading:</strong> Trading foreign currencies. Highly volatile and speculative — only for experienced traders.</li>
</ul>

<hr/>

<h3><br>Comparison Table – Beginner Options Overview</h3>
<table border="1" style="width: 100%; border-collapse: collapse; margin-top: 1rem;">
  <thead style="background-color: #f3f4f6;">
    <tr>
      <th style="padding: 8px;">Option</th>
      <th style="padding: 8px;">Risk Level</th>
      <th style="padding: 8px;">Ideal For</th>
      <th style="padding: 8px;">Return (Est.)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 8px;">PPF</td>
      <td style="padding: 8px;">Low</td>
      <td style="padding: 8px;">Long-term savings, retirement</td>
      <td style="padding: 8px;">7–8% p.a.</td>
    </tr>
    <tr>
      <td style="padding: 8px;">SIP in Mutual Funds</td>
      <td style="padding: 8px;">Medium</td>
      <td style="padding: 8px;">New investors, salaried people</td>
      <td style="padding: 8px;">10–15% p.a.</td>
    </tr>
    <tr>
      <td style="padding: 8px;">Index Funds</td>
      <td style="padding: 8px;">Medium</td>
      <td style="padding: 8px;">Passive investors</td>
      <td style="padding: 8px;">12–14% p.a.</td>
    </tr>
    <tr>
      <td style="padding: 8px;">Direct Stocks</td>
      <td style="padding: 8px;">High</td>
      <td style="padding: 8px;">Experienced, risk-tolerant</td>
      <td style="padding: 8px;">Varies (can be 20%+ or negative)</td>
    </tr>
  </tbody>
</table>

<hr/>

<h3><br> Final Advice</h3>
<p>Start small, stay consistent, and build your confidence step-by-step. Diversify your portfolio — mix low-, medium-, and high-risk assets. Most importantly, invest in what you understand.</p>
<p>📌 <em>“The best time to start investing was yesterday. The second-best time is today.”</em></p>
`,
  chartData: [
    { type: 'SIP', amount: 1200 },
    { type: 'PPF', amount: 1400 },
    { type: 'Mutual Funds', amount: 1800 },
    { type: 'Index Funds', amount: 1600 },
  ],
  chartTitle: 'Comparing Beginner Investment Options'
},

  "Quiz Time!": {
    text: ``,
    chartData: [],
    chartTitle: ''
  }
};

const quizQuestions = [
  {
    question: "Which of these is a low-risk investment option?",
    options: ["Cryptocurrency", "Public Provident Fund (PPF)", "Stock Market", "Gold Futures"],
    answer: "Public Provident Fund (PPF)"
  },
  {
    question: "What is compounding?",
    options: [
      "A way to double your investment overnight",
      "Interest on your initial amount only",
      "Earning returns on both your investment and past returns",
      "A type of bank account"
    ],
    answer: "Earning returns on both your investment and past returns"
  },
  {
    question: "What’s the best way to begin investing as a beginner?",
    options: ["Day trading stocks", "Mutual Funds and SIPs", "Buying real estate", "Investing in foreign currency"],
    answer: "Mutual Funds and SIPs"
  }
];

const InvestmentAcademy = () => {
  const [activeTab, setActiveTab] = useState("What are Investments?");
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleOptionClick = (qIndex, option) => {
    setSelectedAnswers({ ...selectedAnswers, [qIndex]: option });
  };

  const renderQuiz = () => (
    <div className="quiz-section">
      {quizQuestions.map((q, idx) => (
        <div key={idx} className="quiz-question">
          <h4>{q.question}</h4>
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleOptionClick(idx, opt)}
              className={`quiz-option ${selectedAnswers[idx] === opt ? 'selected' : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>
      ))}
      <button onClick={() => setShowResults(true)} className="submit-btn">Submit Answers</button>
      {showResults && (
        <div className="quiz-results">
          {quizQuestions.map((q, idx) => (
            <p key={idx}>
              {selectedAnswers[idx] === q.answer ? "✅" : "❌"} <strong>{q.question}</strong><br />
              Correct: <em>{q.answer}</em>
            </p>
          ))}
        </div>
      )}
    </div>
  );

  const current = tabContent[activeTab];

  return (
    <div className="academy-container">
      <h2>📘 <strong>Investment Academy</strong></h2>
      <div className="tab-buttons">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            className={tab === activeTab ? 'active-tab' : ''}
            onClick={() => {
              setActiveTab(tab);
              setShowResults(false);
              setSelectedAnswers({});
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab !== "Quiz Time!" ? (
          <>
            <div className="info-box" dangerouslySetInnerHTML={{ __html: current.text }} />
            <div className="chart-section">
              <h4>📈 {current.chartTitle}</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={current.chartData}>
                  <CartesianGrid stroke="#ccc" />
                  <XAxis dataKey={activeTab === "Best Beginner Options" ? "type" : "year"} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#007BFF" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          renderQuiz()
        )}
      </div>
    </div>
  );
};

export default InvestmentAcademy;
