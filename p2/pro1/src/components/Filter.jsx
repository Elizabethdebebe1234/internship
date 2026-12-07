
import { useState } from "react";

function Filter(props) {
  const [selYear, setSelYear] = useState("2022");


  const searchedExpenses = props.search && props.expenses.filter((expense) => {
    return expense.title
      .toLowerCase()
      .includes((props.search || "").trim().toLowerCase());
  });
  

  function yearChangeHandler(e) {
    setSelYear(e.target.value);
  }

  const filteredExpenses = props.expenses.filter((expense) => {
    return expense.date.getFullYear().toString() === selYear;
  });

  const displayedExpenses = props.search !== ""
    ? searchedExpenses
    : filteredExpenses;

  return (
    <div className="expenses">
      <div className="expenses-filter">
        <label>Filter by year</label>

        <select value={selYear} onChange={yearChangeHandler}>
          <option value="2020">2020</option>
          <option value="2021">2021</option>
          <option value="2022">2022</option>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>
      </div>

      <button className="undo" onClick={props.onResetExpense}>
        Undo
      </button>

      {LIST.map((expense) => (
        <div className="expense-item" key={expense.id}>
          <div className="expense-date">
            <span>
              {expense.date.toLocaleString("en-US", {
                month: "long",
              })}
            </span>

            <span>{expense.date.getFullYear()}</span>

            <strong className="expense-day">
              {expense.date.getDate()}
            </strong>
          </div>

          <h2>{expense.title}</h2>

          <div className="expense-price">
            ${expense.amount.toFixed(2)}
          </div>

          <button onClick={() => props.onDeleteExpense(expense.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Filter;
