# 🚀 How to Run & Use the Expense Tracker

## 📥 Getting Started

### 1. Start the Application

The development server is already running! If not, use:

```bash
npm run dev
```

### 2. Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

---

## 💡 How to Use

### Adding an Expense

1. **Fill in the form** on the left side:

   - **Amount**: Enter the expense amount (e.g., 25.99)
   - **Category**: Select from dropdown (Food & Dining, Transportation, etc.)
   - **Date**: Pick the date (defaults to today)
   - **Description**: (Optional) Add a note about the expense

2. **Click "Add Expense"** button

3. The expense will appear in the list immediately!

### Viewing Expenses

- All expenses are displayed on the right side in card format
- Each card shows:
  - Amount in currency format
  - Category badge
  - Description (if provided)
  - Date
  - Delete button

### Filtering Expenses

**By Category:**

- Use the "Filter by Category" dropdown
- Select a category to see only those expenses
- Choose "All Categories" to see everything

**By Search:**

- Type in the "Search" field
- Searches both description and category
- Updates results in real-time

**Reset Filters:**

- Click "Reset Filters" to clear all filters

### Viewing Summary

The **Expense Summary** panel shows:

- **Total Expenses**: Your overall spending
- **Transaction Count**: Number of expenses
- **Category Breakdown**:
  - Amount per category
  - Percentage of total
  - Progress bar
  - Item count

### Chart Visualization

1. **Click "View Chart"** button (top right of expense list)
2. See a visual bar chart of spending by category
3. Color-coded bars with percentages
4. **Click "View List"** to return to list view

### Deleting Expenses

1. Find the expense you want to delete
2. Click the **trash icon** (🗑️) on the right
3. Confirm deletion in the popup
4. Expense is removed immediately

---

## ✨ Features Overview

### ✅ Add Expenses

- Simple form with validation
- Prevents invalid entries
- Auto-focus on amount field

### 📋 View & Filter

- Sortable list (newest first)
- Multiple filter options
- Search functionality

### 📊 Summary & Charts

- Real-time calculations
- Visual representations
- Category breakdowns

### 💾 Data Persistence

- All data saved in browser localStorage
- Survives page refreshes
- No server needed

---

## 🎨 UI Features

### Responsive Design

- Works on desktop, tablet, and mobile
- Adaptive layouts
- Touch-friendly buttons

### Visual Feedback

- Hover effects on buttons
- Color-coded categories
- Progress bars
- Smooth animations

### User-Friendly

- Clear labels
- Helpful error messages
- Confirmation dialogs
- Empty state messages

---

## 🔧 Development Commands

### Start Development Server

```bash
npm run dev
```

Server starts at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder

### Preview Production Build

```bash
npm run preview
```

Test production build locally

### Install Dependencies (if needed)

```bash
npm install
```

---

## 📝 Tips for Testing

### Test Adding Expenses

1. Try adding expenses with different categories
2. Test form validation (empty fields, negative amounts)
3. Add expenses with and without descriptions

### Test Filtering

1. Add expenses in multiple categories
2. Test category filter
3. Test search functionality
4. Test reset filters

### Test Summary

1. Add expenses in different categories
2. Check category totals
3. Verify percentages add up to 100%
4. Check progress bars

### Test Chart

1. Add at least 3-4 expenses
2. Switch to chart view
3. Verify bars match summary data
4. Check color coding

### Test Deletion

1. Add an expense
2. Delete it
3. Verify it's removed from summary
4. Check localStorage (browser DevTools)

---

## 🐛 Troubleshooting

### Application Not Loading?

- Check if server is running (`npm run dev`)
- Try refreshing the browser
- Clear browser cache

### Styles Not Showing?

- Tailwind CSS should be automatically loaded
- Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Data Not Persisting?

- Check browser localStorage is enabled
- Some private/incognito modes disable localStorage
- Try in normal browser mode

### Port Already in Use?

- Stop the current server (Ctrl+C in terminal)
- Start again with `npm run dev`

---

## 📚 Project Structure

```
src/
├── components/           # UI Components
│   ├── ExpenseForm.jsx      # Add expense form
│   ├── ExpenseList.jsx      # List & filter expenses
│   ├── ExpenseSummary.jsx   # Summary statistics
│   └── ChartComponent.jsx   # Visual chart
├── pages/
│   └── ExpenseTracker.jsx   # Main page
├── services/
│   └── ExpenseService.js    # Data management
├── utils/
│   └── helpers.js           # Utility functions
└── App.jsx                  # Root component
```

---

## 🎯 What to Demonstrate

For the interview, you can showcase:

1. **Clean Code**

   - Show component structure
   - Point out JSDoc comments
   - Explain naming conventions

2. **Functionality**

   - Add expenses live
   - Demonstrate filters
   - Show chart visualization
   - Delete expenses

3. **Best Practices**

   - File organization
   - Service layer pattern
   - Reusable components
   - Form validation

4. **UI/UX**
   - Responsive design
   - Visual feedback
   - Error handling
   - Empty states

---

## ✅ Assignment Checklist

- [x] Add expense (amount, category, date)
- [x] View expenses
- [x] Filter expenses
- [x] Show total per category
- [x] Chart visualization (bonus)
- [x] Proper file structure
- [x] Naming conventions
- [x] JSDoc comments
- [x] React best practices
- [x] Tailwind CSS styling
- [x] No TypeScript
- [x] No Next.js

---

**Ready to impress! 🎉**

The application is fully functional and production-ready. All assignment requirements have been met and exceeded with bonus features!
