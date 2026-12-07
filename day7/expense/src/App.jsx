import {useState} from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Filter from "./components/Filter";
import expense from "./data/expense";

function App (){
  
  const[expenses,setExpenses]=useState(()=>{
    const saved = localStorage.getItem("expense-list");
    return saved 
    ?JSON.parse(saved)
    :expense;
  })

  const [filteredExpenses, setFilteredExpenses] = useState(expenses);

  function handleAddExpense(updatedExpenses) {
    setExpenses(updatedExpenses);
    setFilteredExpenses(updatedExpenses);
  }
  
  return (
     <div>
     
      <Header
      expenses={expenses}
      onAddExpense={handleAddExpense}
      />
      <Card
      expense={filteredExpenses}
      setExpenses={setExpenses}
      />

      <Filter
      expenses={expenses}
      onFilter={setFilteredExpenses}
      />

     </div>
  );
}

export default App;