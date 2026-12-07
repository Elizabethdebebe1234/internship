import { useState, useEffect } from "react";
import Header from "./components/Header";
import Expenses from "./components/Expenses";

const API_URL = "http://localhost:3001/expenses";


function App() {
  const [search, setSearch] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    async function fetchExpenses() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Failed to load expenses (Status: ${response.status})`);
        }

        const data = await response.json();

        setExpenses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchExpenses();
  }, []);

 
  async function handleAddExpense(newExpense) {
    setError(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newExpense),
      });

      if (!response.ok) {
        throw new Error(`Failed to save expense (Status: ${response.status})`);
      }

      const data = await response.json();

      // Use a unique local ID fallback because JSONPlaceholder always returns id: 101
      const savedExpense = {
        ...newExpense,
        id: data.id === 101 ? Date.now() : data.id,
      };

      setExpenses((prevExpenses) => [...prevExpenses, savedExpense]);
    } catch (err) {
      setError(err.message);
    }
  }

  // 3. DELETE: Send a delete request to the endpoint
  async function handleDeleteExpense(id) {
    setError(null);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Failed to delete expense (Status: ${response.status})`);
      }

      setExpenses((prevExpenses) =>
        prevExpenses.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  const searchedExpenses =
    search.trim() === ""
      ? expenses
      : expenses.filter((item) =>
          item.name.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <>
      <Header
        onSubmitExpense={handleAddExpense}
        search={search}
        onSearch={setSearch}
      />

      {isLoading && <p className="status-text">Loading expenses...</p>}
      {error && <p className="error-text">Error: {error}</p>}

      <Expenses
        expenses={searchedExpenses}
        allExpenses={expenses}
        onDeleteExpense={handleDeleteExpense}
        onUndoExpense={handleAddExpense}
      />
    </>
  );
}

export default App;
