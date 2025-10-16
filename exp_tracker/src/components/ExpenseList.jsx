import { useState } from "react";
import { deleteExpense } from "../services/ExpenseService";
import {
  formatDate,
  formatCurrency,
  EXPENSE_CATEGORIES,
} from "../utils/helpers";

/**
 * ExpenseList Component
 * Displays all expenses with filtering and delete functionality
 * @param {Object} props - Component props
 * @param {Array} props.expenses - Array of expense objects
 * @param {Function} props.onExpenseDeleted - Callback when expense is deleted
 */
const ExpenseList = ({ expenses, onExpenseDeleted }) => {
  const [filterCategory, setFilterCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  /**
   * Filters expenses based on category and search term
   * @returns {Array} Filtered expenses
   */
  const getFilteredExpenses = () => {
    return expenses.filter((expense) => {
      const matchesCategory =
        !filterCategory || expense.category === filterCategory;
      const matchesSearch =
        !searchTerm ||
        expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  };

  /**
   * Handles expense deletion
   * @param {string} id - The expense ID to delete
   */
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      const success = deleteExpense(id);
      if (success && onExpenseDeleted) {
        onExpenseDeleted(id);
      }
    }
  };


 // Resets all filters
  const resetFilters = () => {
    setFilterCategory("");
    setSearchTerm("");
  };

  const filteredExpenses = getFilteredExpenses();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Expense List</h2>

      {/* Filters */}
      <div className="mb-6 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

          {/* Category Filter */}
          <div>
            <label
              htmlFor="filter-category"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Filter by Category
            </label>
            <select
              id="filter-category"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Search Input */}
          <div>
            <label
              htmlFor="search"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Search
            </label>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by description or category..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Reset Filters Button */}
        {(filterCategory || searchTerm) && (
          <button
            onClick={resetFilters}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Expense Items */}
      <div className="space-y-3">
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            {expenses.length === 0 ? (
              <p>No expenses yet. Add your first expense above!</p>
            ) : (
              <p>No expenses match your filters.</p>
            )}
          </div>
        ) : (
          filteredExpenses.map((expense) => (
            <div
              key={expense.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-bold text-gray-800">
                      {formatCurrency(expense.amount)}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                      {expense.category}
                    </span>
                  </div>

                  {expense.description && (
                    <p className="text-gray-600 mb-2">{expense.description}</p>
                  )}

                  <p className="text-sm text-gray-500">
                    {formatDate(expense.date)}
                  </p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(expense.id)}
                  className="ml-4 text-red-600 hover:text-red-800 transition-colors duration-200"
                  aria-label="Delete expense"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Results Count */}
      {filteredExpenses.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 text-center">
          Showing {filteredExpenses.length} of {expenses.length} expense
          {expenses.length !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
};

export default ExpenseList;
