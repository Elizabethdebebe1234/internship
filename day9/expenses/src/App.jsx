import {useState} from "react";
import Header from "./components/Header";

import Expenses from "./components/Expenses";
import initialExpenses from "./data/expenses";


function App ()  {
const [expense, setExpense] = useState(() => {
    const savedExpenses = localStorage.getItem("expensessss");

    return savedExpenses
       ?JSON.parse(savedExpenses)
      : initialExpenses;

  });


function handleAddExpense (newExpense) {

  const updatedExpenses = [...expense,newExpense];

      setExpense(updatedExpenses);
      

    localStorage.setItem(
      "expensessss", 
      JSON.stringify(updatedExpenses)
    );
  
}


  return(
    <div>
     <Header
     onSubmitExpense={handleAddExpense}/>

     <Expenses 
     expense = {expense}/>
    
     </div>
  );
}

export default App;