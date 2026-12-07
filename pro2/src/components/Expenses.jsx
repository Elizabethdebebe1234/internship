import { useState } from "react";
import Filter from "./Filter";
import ExpenseList from "./ExpenseList";

function Expenses(props) {
  const [selectedYear, setSelectedYear] = useState("all");

  function filterHandler(year) {
    setSelectedYear(year);
  }

  const updatedExpenses =
    selectedYear === "all"
      ? props.items
      : props.items.filter(
          (expense) =>
            expense.date.getFullYear().toString() === selectedYear
        );

  return (
    <div className="expenses">
      <Filter
        selectedYear={selectedYear}
        onYearChange={filterHandler}
      />

      <ExpenseList
        items={updatedExpenses}
        onDeleteExpense={props.onDeleteExpense}
        deletedExpense={props.deletedExpense}
        onUndoDelete={props.onUndoDelete}
      />
    </div>
  );
}

export default Expenses;