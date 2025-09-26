# Personal Finance Tracker

[![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react&logoColor=white)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.17.0-green?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

A **full-stack MERN application** to manage and visualize your personal finances. Track your income and expenses, categorize them, and view insightful dashboards to monitor your spending habits.

---

## Features

- Add, edit, update, and delete transactions.  
- Categorize transactions (Income / Expense).  
- Dashboard with **Pie chart** for Income vs Expenses.  
- **Monthly Expense Bar Chart** to track spending trends.  
- Filter transactions by category.  
- Fully responsive and user-friendly interface.  

---

## Technologies Used

**Frontend:** React (Vite), Axios, Chart.js, HTML, CSS  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, dotenv, CORS  

---

## Installation and Setup

### Backend

```bash
cd backend
npm install
```
### frontend
```bash
cd frontend
npm install
npm run dev
```
## API Endpoints
-GET /api/transactions – Fetch all transactions
-POST /api/transactions – Add a new transaction
-PUT /api/transactions/:id – Update a transaction
-DELETE /api/transactions/:id – Delete a transaction

