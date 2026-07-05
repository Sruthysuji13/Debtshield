# Debtshield

Debtshield is a personal finance web app for tracking expenses, planning budgets, setting financial goals, and learning about investments. The project includes a React frontend and an Express/MongoDB backend.

## Features

- Firebase-based login and protected app routes
- Dashboard for finance overview
- Expense tracking with backend API support
- Budget planning tools
- Financial goal tracking and forecasting
- Investment academy and investment tracker sections
- In-app notifications for finance alerts

## Project Structure

```text
debtshield/
  backend/      Express API and MongoDB models
  frontend/     React application
  package.json  Root React package configuration
```

## Tech Stack

- React
- React Router
- Firebase Authentication
- Express
- MongoDB with Mongoose
- Charting libraries for finance views

## Getting Started

Install dependencies for each app:

```bash
npm install
cd frontend
npm install
cd ../backend
npm install
```

Create a backend environment file at `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
cd backend
npx nodemon server.js
```

Start the frontend in another terminal:

```bash
cd frontend
npm start
```

The frontend runs on `http://localhost:3000` by default. The backend runs on `http://localhost:5000` by default.

## Notes

- Do not commit `.env` files or private API keys.
- The backend expense API is mounted at `/api/expenses`.
- The root `.gitignore` excludes dependency folders, build output, logs, environment files, and local tooling metadata.
