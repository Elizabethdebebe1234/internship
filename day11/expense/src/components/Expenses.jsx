import { useState } from "react";
import Filter from "./Filter";
import List from "./List";

function Expenses({ expenses, allExpenses, setExpenses }) {
  const [selectedYear, setSelectedYear] = useState("All");

  const filteredExpenses = selectedYear === "All"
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
        expenses={filteredExpenses}
        allExpenses={allExpenses}
        setExpenses={setExpenses}
      />
    </div>
  );
}

export default Expenses;
