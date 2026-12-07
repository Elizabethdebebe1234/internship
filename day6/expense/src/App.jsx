import { useState } from "react";
import Header from "./components/Header";
import Filter from "./components/Filter";
import Card from "./components/Card";
import initialExpenses from "./data/expense";

function App() {
  const[search, setSearch]= useState("");
  const [selectedYear, setSelectedYear]= useState("All");
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses
       ?JSON.parse(savedExpenses)
      : initialExpenses;
      
  });

  let visibleExpenses = expenses;

  if (selectedYear !=="All"){
    visibleExpenses = visibleExpenses.filter(
      (item) => new Date(item.date).getFullYear()=== Number(selectedYear)

    );
  }

  if (search.trim() !== ""){
    visibleExpenses = visibleExpenses.filter((item)=>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  }



  function handleAddExpense(newExpense) {
      const updatedExpenses = [...expenses,newExpense];

      setExpenses(updatedExpenses);
      

    localStorage.setItem(
      "expenses", 
      JSON.stringify(updatedExpenses)
    );
  
    
  }

 
  return (
    <>
      <Header onSubmitExpense={handleAddExpense}
              onSearch={setSearch}
              search={search}
               />

      <div className="expense-container">
      <Filter
        selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
        
      />
 
      <Card
    expenses={visibleExpenses}
          allExpenses={expenses}
          setExpenses={setExpenses}
  
/>
      </div>
    </>
  );
}

export default App;
