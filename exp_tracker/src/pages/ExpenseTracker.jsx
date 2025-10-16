import { useState, useEffect } from "react";
import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import ExpenseSummary from "../components/ExpenseSummary.jsx";
import ChartComponent from "../components/ChartComponent.jsx";
import { getAllExpenses } from "../services/ExpenseService";
import { sortExpensesByDate } from "../utils/helpers";


const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState([]);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'chart'


  // Loads expenses from localStorage on component mount
  useEffect(() => {
    loadExpenses();
  }, []);

 
  // Loads and sorts all expenses
  const loadExpenses = () => {
    const allExpenses = getAllExpenses();
    const sortedExpenses = sortExpensesByDate(allExpenses);
    setExpenses(sortedExpenses);
  };

  /**
   * Handles when a new expense is added
   * @param {Object} newExpense - The newly added expense
   */
  const handleExpenseAdded = (newExpense) => {
    loadExpenses(); // Reload to get updated list
  };

  /**
   * Handles when an expense is deleted
   * @param {string} deletedId - The ID of the deleted expense
   */
  const handleExpenseDeleted = (deletedId) => {
    loadExpenses(); 
  };


   // Toggles between list and chart view

  const toggleViewMode = () => {
    setViewMode((prev) => (prev === "list" ? "chart" : "list"));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Penthara Expense Tracker
          </h1>
          <p className="text-gray-600">
            Track your daily expenses and manage your budget
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column y */}
          <div className="lg:col-span-1 space-y-6">
            <ExpenseForm onExpenseAdded={handleExpenseAdded} />
            <ExpenseSummary expenses={expenses} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2">
            
            {/* View Toggle Button */}
            <div className="mb-4 flex justify-end">
              <button
                onClick={toggleViewMode}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 shadow-sm"
              >
                {viewMode === "list" ? (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                    <span>View Chart</span>
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 10h16M4 14h16M4 18h16"
                      />
                    </svg>
                    <span>View List</span>
                  </>
                )}
              </button>
            </div>

            {/* Conditional Rendering based on view mode */}
            {viewMode === "list" ? (
              <ExpenseList
                expenses={expenses}
                onExpenseDeleted={handleExpenseDeleted}
              />
            ) : (
              <ChartComponent expenses={expenses} />
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>© 2025 Penthara Expense Tracker. Built by Priyanshu Saini</p>
        </footer>
      </div>
    </div>
  );
};

export default ExpenseTracker;
