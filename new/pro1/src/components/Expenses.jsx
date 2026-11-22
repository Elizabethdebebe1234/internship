
import React, { useState } from "react";
import Header from "./Header";
import Filter from "./Filter";
import expensesData from "../data";

function Expenses() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      return JSON.parse(savedExpenses).map((expense) => ({
        ...expense,
        date: new Date(expense.date),
      }));
    }

    return expensesData;
  });

  const [deletedExpense, setDeletedExpense] = useState(null);
  const [search, setSearch] = useState("");

  function addExpenseHandler(expenseData) {
    const updatedExpenses = [
      
      {
        ...expenseData,
        id: Date.now().toString(),
      },
      ...expenses,
    ];

    setExpenses(updatedExpenses);

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );
  }

  function deleteHandler(id) {
    const deleted = expenses.find((expense) => expense.id === id);

    setDeletedExpense(deleted);

    const updatedExpenses = expenses.filter(
      (expense) => expense.id !== id
    );

    setExpenses(updatedExpenses);

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );
  }

  function undoHandler() {
    if (!deletedExpense) {
      return;
    }

    const updatedExpenses = [deletedExpense, ...expenses];

    setExpenses(updatedExpenses);
    setDeletedExpense(null);

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );
  }

  const searchedExpenses = expenses.filter((expense) =>
    expense.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header
        onSaveExpenseData={addExpenseHandler}
        onSearch={setSearch}
        search={search}
      />

      <Filter
        expenses={expenses}
        search={search}
        searchedExpenses={searchedExpenses}
        onDeleteExpense={deleteHandler}
        onResetExpense={undoHandler}
      />
    </div>
  );
}

export default Expenses;
