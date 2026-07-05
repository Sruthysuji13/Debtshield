// GoalForecast.js
import React from 'react';

const GoalForecast = ({ targetAmount, currentAmount, monthlyContribution }) => {
  if (!targetAmount || !monthlyContribution) return null;

  const remaining = targetAmount - currentAmount;

  // Avoid division by zero
  const monthsNeeded = monthlyContribution > 0
    ? Math.ceil(remaining / monthlyContribution)
    : 'N/A';

  return (
    <div className="text-sm text-gray-700 mt-1">
      📈 Forecast: {typeof monthsNeeded === 'number'
        ? `You’ll reach your goal in approximately ${monthsNeeded} month${monthsNeeded > 1 ? 's' : ''}.`
        : 'Add monthly contribution to see forecast.'}
    </div>
  );
};

export default GoalForecast;
