import {useState} from "react"

function Card ({expense,setExpenses}){

    const [deletedExpenses, setDeletedExpenses]= useState([])

    function handleDelete (id){
        const deleted= expense.find((item) => 
            item.id=== id)
            setDeletedExpenses((prev)=> [...prev, deleted]);
            
        
        const updatedExpenses = expense.filter((item) =>
            item.id !== id)
            setExpenses(updatedExpenses)
            setDeletedExpenses(updatedExpenses)

            localStorage.setItem("expensess" , JSON.stringify(updatedExpenses));
    
        
        setDeletedExpenses((prev) => prev.slice(0, -1));

    }

    return(
        expense.map((expenses) =>
            
       <div key={expenses.id}>
        
         <h2>{expenses.name}</h2>
         <h2>{expenses.amount}</h2>

         <button type= "button" onClick={handleDelete(expense.id)}>Delete
              </button>

         
  
          </div>
           
    
          
         )
         
        
    );
}
export default Card;