import { useState } from "react";
import Filter from "./Filter";
import List from "./List";

function Expenses({ expenses, allExpenses, onDeleteExpense, onUndoExpense }) {
  const [selectedYear, setSelectedYear] = useState("All");

  const visibleExpenses =
    selectedYear === "All"
      ? expenses
      : expenses.filter(
          (item) => new Date(item.date).getFullYear() === Number(selectedYear)
        );

  return (
    <div className="expense-container">
      <Filter
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />

      <List
        expenses={visibleExpenses}
        allExpenses={allExpenses}
        onDeleteExpense={onDeleteExpense}
        onUndoExpense={onUndoExpense}
      />
    </div>
  );
}

export default Expenses;
