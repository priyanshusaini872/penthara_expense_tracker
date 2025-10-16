# 📋 Expense Tracker - Quick Reference

## 🎯 Assignment Completion Checklist

### ✅ Required Features

- [x] Add expense (amount, category, date) - **ExpenseForm component**
- [x] View and filter expenses - **ExpenseList component**
- [x] Show total per category - **ExpenseSummary component**
- [x] Optional: Chart for visualization - **ChartComponent (implemented)**

### ✅ Best Practices Followed

#### 📁 File Structure

```
src/
├── components/              # Reusable UI components
│   ├── ExpenseForm.jsx     # Form for adding expenses
│   ├── ExpenseList.jsx     # List and filter expenses
│   ├── ExpenseSummary.jsx  # Category totals
│   └── ChartComponent.jsx  # Visual chart
├── pages/                   # Page-level views
│   └── ExpenseTracker.jsx  # Main page
├── services/                # Data handling
│   └── ExpenseService.js   # localStorage CRUD
├── utils/                   # Helper functions
│   └── helpers.js          # Formatting utilities
├── App.jsx                 # Main component
└── index.css               # Tailwind imports
```

#### 🧠 Naming Conventions

- ✅ **Components**: PascalCase (ExpenseForm.jsx, ChartComponent.jsx)
- ✅ **Functions**: camelCase (handleSubmit, formatCurrency)
- ✅ **Variables**: camelCase (expenseList, totalAmount)
- ✅ **Constants**: UPPER_SNAKE_CASE (STORAGE_KEY, EXPENSE_CATEGORIES)

#### 💬 Commenting

- ✅ JSDoc-style comments for all functions
- ✅ Component-level documentation
- ✅ Inline comments for complex logic

## 🚀 How to Run

1. **Start Development Server:**

   ```bash
   npm run dev
   ```

2. **Open in Browser:**
   Visit `http://localhost:5173`

3. **Build for Production:**
   ```bash
   npm run build
   ```

## 📦 Components Overview

### ExpenseForm

- Add new expenses with validation
- Fields: amount, category, date, description
- Real-time error feedback

### ExpenseList

- Display all expenses
- Filter by category
- Search functionality
- Delete expenses
- Responsive card layout

### ExpenseSummary

- Total expenses displayed
- Category breakdown with percentages
- Progress bars for visual representation
- Transaction count per category

### ChartComponent (Bonus)

- Horizontal bar chart
- Color-coded categories
- Percentage display
- Responsive design

## 🎨 Technologies

- **React** - UI Framework
- **Tailwind CSS** - Styling (no Bootstrap/Material UI)
- **Vite** - Build tool
- **localStorage** - Data persistence

## 💾 Data Storage

- All data stored in browser localStorage
- No backend required
- Persistent across sessions
- CRUD operations via ExpenseService

## 🔧 Key Features

1. **Add Expenses**: Form with validation
2. **View Expenses**: List with sorting by date
3. **Filter**: By category or search term
4. **Delete**: With confirmation dialog
5. **Summary**: Total and per-category breakdown
6. **Chart**: Visual representation of spending
7. **Responsive**: Mobile and desktop friendly

## 📊 Available Categories

- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Travel
- Other

## 🎓 Interview Assignment Notes

This project demonstrates:

- ✅ Clean code architecture
- ✅ Component-based design
- ✅ Proper file separation
- ✅ JSDoc documentation
- ✅ React hooks (useState, useEffect)
- ✅ Event handling
- ✅ Form validation
- ✅ Conditional rendering
- ✅ Responsive design
- ✅ localStorage integration
- ✅ Best practices in naming and commenting

---

**Tech Stack:** React + JavaScript + Tailwind CSS (No TypeScript, No Next.js)
