import { useState } from "react";
import Filter from "./Filter";

function Expense(props) {
  const [selectedYear, setSelectedYear] = useState("all");

  function filterChangeHandler(year) {
    setSelectedYear(year);
  }

  return (
    <div className="expenses">
      <Filter
        items={props.items}
        selected={selectedYear}
        onChangeFilter={filterChangeHandler}
        onDeleteExpense={props.onDeleteExpense}
        deletedExpense={props.deletedExpense}
        onUndoDelete={props.onUndoDelete}
      />
    </div>
  );
}

export default Expense;