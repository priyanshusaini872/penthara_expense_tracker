# 💰 Expense Tracker

A modern, responsive web application for tracking daily expenses built with React and Tailwind CSS.

## 🎯 Features

- ✅ Add expenses with amount, category, date, and description
- ✅ View and filter expenses by category
- ✅ Search expenses by description or category
- ✅ Delete expenses
- ✅ View total expenses by category
- ✅ Visual chart representation of expenses
- ✅ Responsive design with Tailwind CSS
- ✅ Data persistence using localStorage
- ✅ Real-time expense summaries with progress bars

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ExpenseForm.js       # Form for adding new expenses
│   ├── ExpenseList.js       # List view with filtering
│   ├── ExpenseSummary.js    # Category summaries and totals
│   └── ChartComponent.js    # Visual chart representation
├── pages/                # Page-level views
│   └── ExpenseTracker.js    # Main application page
├── services/             # API calls and data handling
│   └── ExpenseService.js    # localStorage CRUD operations
├── utils/                # Helper functions
│   └── helpers.js           # Date formatting, currency, etc.
├── App.jsx              # Main App component
└── index.css            # Tailwind CSS imports
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:

   ```bash
   cd exp_tracker
   ```

2. Install dependencies (already done):

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🧠 Code Conventions

### Naming Conventions

- **Components**: PascalCase (e.g., `ExpenseForm.js`, `ChartComponent.js`)
- **Functions**: camelCase (e.g., `handleSubmit()`, `formatCurrency()`)
- **Variables**: camelCase (e.g., `expenseList`, `totalAmount`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `STORAGE_KEY`, `EXPENSE_CATEGORIES`)

### Commenting

- JSDoc-style comments for all functions
- Inline comments for complex logic
- Component-level documentation at the top of each file

### File Organization

- Each component in its own file
- Related functionality grouped in appropriate directories
- Clear separation of concerns (UI, business logic, utilities)

## 📦 Components

### ExpenseForm

Handles adding new expenses with form validation.

- Input fields: amount, category, date, description
- Client-side validation
- Real-time error display

### ExpenseList

Displays all expenses with filtering capabilities.

- Filter by category
- Search by description or category
- Delete functionality
- Responsive card layout

### ExpenseSummary

Shows financial overview and category breakdown.

- Total expenses displayed prominently
- Category-wise breakdown with progress bars
- Percentage calculations

### ChartComponent

Visual representation of expense distribution.

- Horizontal bar chart
- Color-coded categories
- Percentage display

## 🛠️ Technologies Used

- **React**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Build tool and dev server
- **localStorage**: Client-side data persistence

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

## 🎨 Design Features

- Clean, modern UI with shadow effects
- Responsive grid layout
- Smooth transitions and hover effects
- Color-coded category badges
- Interactive charts and progress bars
- Mobile-friendly design

## 💾 Data Storage

All expense data is stored in the browser's localStorage, ensuring:

- Data persistence across sessions
- No server requirements
- Instant read/write operations
- Privacy (data stays on user's device)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📝 License

This project is open source and available for educational purposes.

---

Built with ❤️ using React and Tailwind CSS
