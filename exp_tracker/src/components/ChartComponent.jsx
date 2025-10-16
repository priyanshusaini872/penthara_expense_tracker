import { getCategorySummary } from "../services/ExpenseService";
import { formatCurrency } from "../utils/helpers";

/**
 * ChartComponent
 * Visual representation of expenses by category using a simple bar chart
 * @param {Object} props - Component props
 * @param {Array} props.expenses - Array of expense objects
 */
const ChartComponent = ({ expenses }) => {

  // Get category data
  const categorySummary = getCategorySummary();

  // Sort categories by amount
  const sortedCategories = Object.entries(categorySummary).sort(
    ([, amountA], [, amountB]) => amountB - amountA
  );

  // Find max amount for scaling
  const maxAmount =
    sortedCategories.length > 0
      ? Math.max(...sortedCategories.map(([, amount]) => amount))
      : 0;

  // Color palette for different categories
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-red-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
    "bg-orange-500",
  ];

  if (sortedCategories.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Expense Chart</h2>
        <div className="text-center py-12 text-gray-500">
          <svg
            className="mx-auto h-16 w-16 text-gray-400 mb-4"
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
          <p>No data to visualize.</p>
          <p className="text-sm mt-2">Add expenses to see the chart.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Expense Chart</h2>

      {/* Horizontal Bar Chart */}
      <div className="space-y-4">
        {sortedCategories.map(([category, amount], index) => {
          
          // Calculate bar width as percentage
          const widthPercentage =
            maxAmount > 0 ? (amount / maxAmount) * 100 : 0;
          const colorClass = colors[index % colors.length];

          return (
            <div key={category} className="relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">
                  {category}
                </span>
                <span className="text-sm font-bold text-gray-800">
                  {formatCurrency(amount)}
                </span>
              </div>

              <div className="relative w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                <div
                  className={`${colorClass} h-8 rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-3`}
                  style={{ width: `${widthPercentage}%` }}
                >
                  {widthPercentage > 20 && (
                    <span className="text-white text-xs font-semibold">
                      {widthPercentage.toFixed(0)}%
                    </span>
                  )}
                </div>
                {widthPercentage <= 20 && widthPercentage > 0 && (
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700 text-xs font-semibold">
                    {widthPercentage.toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          Chart shows relative spending across {sortedCategories.length} categor
          {sortedCategories.length !== 1 ? "ies" : "y"}
        </p>
      </div>
    </div>
  );
};

export default ChartComponent;
