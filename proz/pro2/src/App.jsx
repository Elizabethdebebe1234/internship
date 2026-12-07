import "./App.css";
import { useState } from "react";
import Header from "./components/Header";
import Expenses from "./components/Expenses";
import initialExpenses from "./data.js";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      return JSON.parse(savedExpenses).map((expense) => ({
        ...expense,
        date: new Date(expense.date),
      }));
    }

    return initialExpenses;
  });

  const [deletedExpense, setDeletedExpense] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  function addExpenseHandler(expenseData) {
    const newExpense = {
      ...expenseData,
      id: Date.now().toString(),
    };

    const updatedExpenses = [newExpense, ...expenses];

    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  }

  function deleteHandler(id) {
    const deleted = expenses.find(
      (expense) => expense.id === id
    );

  
    setDeletedExpense([...deletedExpense, deleted]);

    const updatedExpenses = expenses.filter(
      (expense) => expense.id !== id
    );

    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  }

  function undoHandler() {
    if (deletedExpense.length === 0) return;

    const lastDeleted =
      deletedExpense[deletedExpense.length - 1];

    const updatedExpenses = [lastDeleted, ...expenses];

    setExpenses(updatedExpenses);

    setDeletedExpense(
      deletedExpense.slice(0, deletedExpense.length - 1)
    );

    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  }

  function searchHandler(searchValue) {
    setSearchTerm(searchValue);

  }

 const searchedExpenses =
  (searchTerm.trim() !== "" &&
    expenses.filter((expense) =>
      expense.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )) || expenses;

  return (
    <div>
      <Header
        onSaveExpenseData={addExpenseHandler}
        search={searchTerm}
        onSearch={searchHandler}
      />

      <Expenses
        items={searchedExpenses}
        deletedExpense={deletedExpense}
        onUndoDelete={undoHandler}
        onDeleteExpense={deleteHandler}
      />
    </div>
  );
}

export default App;