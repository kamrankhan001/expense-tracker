# 💰 Expense Tracker

A modern, full-stack aesthetic Expense Tracker application built with Vue 3, Tailwind CSS, and a Node.js JSON-server backend. Track your income, expenses, and analyze your financial health with a beautiful, responsive interface.

![Expense Tracker Screenshot](./public/screenshot.png)

## ✨ Features

- **Interactive Dashboard**: Real-time overview of your Balance, Income, and Expenses for the selected month.
- **Smart Filtering**:
  - Filter dashboard data by specific months.
  - Switch between months to see historical data.
  - **Transaction History**: Filter by Date Range, Category, and Search term.
- **Infinite Scroll**: Optimized performance with "Load More" functionality on scroll for large datasets.
- **Dark Mode**: Fully supported dark/light theme toggle.
- **Transaction Management**:
  - Add Income or Expense transactions.
  - Automatic category handling.
  - Real-time validation.
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile.

## 🛠️ Technologies Used

- **Frontend**:
  - [Vue.js 3](https://vuejs.org/) (Composition API)
  - [Vite](https://vitejs.dev/) - Blazing fast tooling
  - [Tailwind CSS v4](https://tailwindcss.com/) - Modern styling (Class strategy)
  - [TypeScript](https://www.typescriptlang.org/) - Type safety

- **Backend / Storage**:
  - [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/)
  - Local JSON persistence (`storage/expenses.json`)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kamrankhan001/expense-tracker.git
   cd expense-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Backend Server**
   Only runs locally to handle file storage.
   ```bash
   node server/index.js
   ```
   *The server runs on `http://localhost:3000`*

4. **Start the Frontend Application**
   Open a new terminal window:
   ```bash
   npm run dev
   ```
   *The app usually runs on `http://localhost:5173`*

## 🌱 Seeding Data

Want to populate the app with realistic data for 2025? We have a built-in seeder script!

1. Close the backend server (if running) or just run this in a new terminal properly:
   ```bash
   node seeder/expenses_seeder.cjs
   ```
2. This will generate **~250 transactions** for the year 2025 in `storage/expenses.json`, covering various categories like Food, Salary, Travel, etc.

## 📂 Project Structure

```
expense-tracker/
├── public/              # Static assets (favicon, screenshot)
├── server/              # Backend server logic
│   └── index.js         # API endpoints
├── seeder/              # Data generation scripts
│   └── expenses_seeder.cjs
├── src/                 # Vue Frontend
│   ├── assets/          # CSS / Styles
│   ├── components/      # (Shared components)
│   ├── views/           # Page views (Home, AddTransaction, etc)
│   └── App.vue          # Root component
├── storage/             # Database files (JSON)
└── ...config files
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---
Made with ❤️ by [Kamran Khan](https://kamrankhan.dev)
