import "./App.css";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Expenses from "./components/Expenses";

const API_URL = "http://localhost:5000/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [deletedExpense, setDeletedExpense] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);


  useEffect(() => {
    async function fetchExpenses() {
      try {
        const response = await fetch(API_URL);
        await new Promise((resolve) => setTimeout(resolve, 3000));

       

        if (!response.ok) {
          throw new Error("Could not fetch expenses!");
        }

        const data = await response.json();

        const loadedExpenses = data.map((expense) => ({
          ...expense,
          date: new Date(expense.date),
        }));

        setExpenses(loadedExpenses);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchExpenses();
  }, []);


  async function addExpenseHandler(expenseData) {
    try {
      setActionError(null);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(expenseData),
      });

      if (!response.ok) {
        throw new Error("Could not add expense!");
      }

      const data = await response.json();

      const newExpense = {
        ...data,
        date: new Date(data.date),
      };

      setExpenses((prevExpenses) => [
        newExpense,
        ...prevExpenses,
      ]);
    } catch (error) {
      setActionError(error.message);
    }
  }

  async function deleteHandler(id) {
    const deleted = expenses.find(
      (expense) => expense.id === id
    );

    try {
      setActionError(null);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete expense!");
      }

      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense.id !== id)
      );

      setDeletedExpense((prevDeleted) => [
        ...prevDeleted,
        deleted,
      ]);
    } catch (error) {
      setActionError(error.message);
    }
  }


  async function undoHandler() {
    if (deletedExpense.length === 0) return;

    const lastDeleted =
      deletedExpense[deletedExpense.length - 1];

    try {
      setActionError(null);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(lastDeleted),
      });

      if (!response.ok) {
        throw new Error("Could not restore expense!");
      }

      const restoredData = await response.json();

      const restoredExpense = {
        ...restoredData,
        date: new Date(restoredData.date),
      };

      setExpenses((prevExpenses) => [
        restoredExpense,
        ...prevExpenses,
      ]);

      setDeletedExpense((prevDeleted) =>
        prevDeleted.slice(0, -1)
      );
    } catch (error) {
      setActionError(error.message);
    }
  }


  function searchHandler(searchValue) {
    setSearchTerm(searchValue);
  }


  const searchedExpenses =
    searchTerm.trim() === ""
      ? expenses
      : expenses.filter((expense) =>
          expense.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        );

  
 if (isLoading) {
  return <p className="loading">Loading expenses...</p>;
}

  
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      {actionError && <p>{actionError}</p>}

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
