import {
  getCategorySummary,
  getTotalExpenses,
} from "../services/ExpenseService";
import { formatCurrency } from "../utils/helpers";

/**
 * ExpenseSummary Component
 * Displays total expenses and breakdown by category
 * @param {Object} props - Component props
 * @param {Array} props.expenses - Array of expense objects
 */
const ExpenseSummary = ({ expenses }) => {

  // calculate category totals
  const categorySummary = getCategorySummary();
  const totalExpenses = getTotalExpenses();

  // sort categories by amount
  const sortedCategories = Object.entries(categorySummary).sort(
    ([, amountA], [, amountB]) => amountB - amountA
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Expense Summary</h2>

      {/* Total Expenses Card */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-600 rounded-lg p-6 mb-6 text-white">
        <p className="text-sm font-medium opacity-90 mb-1">Total Expenses</p>
        <p className="text-4xl font-bold">{formatCurrency(totalExpenses)}</p>
        <p className="text-sm opacity-75 mt-2">
          {expenses.length} transaction{expenses.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Category Breakdown */}
      {sortedCategories.length > 0 ? (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-700">
            By Category
          </h3>
          <div className="space-y-3">
            {sortedCategories.map(([category, amount]) => {

              // Calculate percentage of total
              const percentage =
                totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;

              return (
                <div
                  key={category}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-800">
                      {category}
                    </span>
                    <span className="text-lg font-bold text-gray-800">
                      {formatCurrency(amount)}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-600">
                      {percentage.toFixed(1)}% of total
                    </span>
                    <span className="text-sm text-gray-600">
                      {expenses.filter((e) => e.category === category).length}{" "}
                      item
                      {expenses.filter((e) => e.category === category)
                        .length !== 1
                        ? "s"
                        : ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>No expense data to display.</p>
          <p className="text-sm mt-2">Add expenses to see the summary.</p>
        </div>
      )}
    </div>
  );
};

export default ExpenseSummary;
