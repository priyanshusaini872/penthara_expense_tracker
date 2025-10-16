
// Service for managing expense data using localStorage


const STORAGE_KEY = "expense_tracker_data";

/**
 * Retrieves all expenses from localStorage
 * @returns {Array} Array of expense objects
 */
export const getAllExpenses = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading expenses:", error);
    return [];
  }
};

/**
 * Adds a new expense to localStorage
 * @param {Object} expense - The expense object to add
 * @param {number} expense.amount - The expense amount
 * @param {string} expense.category - The expense category
 * @param {string} expense.date - The expense date
 * @param {string} expense.description - The expense description
 * @returns {Object} The newly created expense with id
 */
export const addExpense = (expense) => {
  try {
    const expenses = getAllExpenses();
    const newExpense = {
      ...expense,
      id: Date.now().toString(), // generate unique ID
      createdAt: new Date().toISOString(),
    };
    expenses.push(newExpense);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    return newExpense;
  } catch (error) {
    console.error("Error adding expense:", error);
    throw error;
  }
};

/**
 * Deletes an expense by ID
 * @param {string} id - The ID of the expense to delete
 * @returns {boolean} True if deletion was successful
 */
export const deleteExpense = (id) => {
  try {
    const expenses = getAllExpenses();
    const filteredExpenses = expenses.filter((expense) => expense.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredExpenses));
    return true;
  } catch (error) {
    console.error("Error deleting expense:", error);
    return false;
  }
};

/**
 * Updates an existing expense
 * @param {string} id - The ID of the expense to update
 * @param {Object} updatedData - The updated expense data
 * @returns {Object|null} The updated expense or null if not found
 */
export const updateExpense = (id, updatedData) => {
  try {
    const expenses = getAllExpenses();
    const index = expenses.findIndex((expense) => expense.id === id);

    if (index === -1) return null;

    expenses[index] = {
      ...expenses[index],
      ...updatedData,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    return expenses[index];
  } catch (error) {
    console.error("Error updating expense:", error);
    return null;
  }
};

/**
 * Gets expenses filtered by category
 * @param {string} category - The category to filter by
 * @returns {Array} Filtered expenses
 */
export const getExpensesByCategory = (category) => {
  const expenses = getAllExpenses();
  return category
    ? expenses.filter((expense) => expense.category === category)
    : expenses;
};


/**
 * Gets total expense amount by category
 * @returns {Object} Object with categories as keys and totals as values
 */
export const getCategorySummary = () => {
  const expenses = getAllExpenses();
  return expenses.reduce((summary, expense) => {
    const category = expense.category;
    summary[category] = (summary[category] || 0) + parseFloat(expense.amount);
    return summary;
  }, {});
};

/**
 * Gets total of all expenses
 * @returns {number} Total amount of all expenses
 */
export const getTotalExpenses = () => {
  const expenses = getAllExpenses();
  return expenses.reduce(
    (total, expense) => total + parseFloat(expense.amount),
    0
  );
};
