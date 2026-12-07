import { useState } from "react";
import Header from "./components/Header";
import Expenses from "./components/Expenses";
import initialExpenses from "./data/expense";

function App() {
  
  const [search, setSearch] = useState("");
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    return JSON.parse(savedExpenses) || initialExpenses;
      
   });

  function handleAddExpense(newExpense) {
      const updatedExpenses = [...expenses,newExpense];
      setExpenses(updatedExpenses);

    localStorage.setItem(
      "expenses", 
      JSON.stringify(updatedExpenses)
    );
  }

    const searchedExpenses =
  search.trim() === ""
    ? expenses
    : expenses.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );

  return (
    <>
      <Header onSubmitExpense={handleAddExpense}
      search={search}
        onSearch={setSearch}
               />

      <Expenses
      expenses={searchedExpenses}
        allExpenses={expenses}
        setExpenses={setExpenses}
      />
    </>
  );
}

export default App;
