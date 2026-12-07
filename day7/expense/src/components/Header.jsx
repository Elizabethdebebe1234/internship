import {useState} from "react";

function Header ({expenses, onAddExpense}) {

    const[title, setTitle]= useState ("")
    const[amount, setAmount]= useState ("")
    const[date, setDate]= useState ("")


    function handleAddExpense(e){
        e.preventDefault();

        if(! title.trim()|| !amount.trim() || !date.trim()){
            alert("fill all fields");
             return;
        }

        
        const newExpense= {
            id:Date.now(),
            name: title,
            amount:parseFloat(amount),
            date: new Date (date),

        }  

        onAddExpense((prevExpenses)=>{
            const updatedExpenses = [...prevExpenses,newExpense];
            localStorage.setItem("expense-list", JSON.stringify(updatedExpenses));
            return updatedExpenses;
        });

       

        setTitle("")
        setAmount("")
        setDate("")
    }

    function handleCancel(){
        setTitle("")
        setAmount("")
        setDate("")
    }
    
   return(
     <div>
        <div className = "input-container">
            <input className= "title"
                 type= "text"
                 value={title}
                 onChange= {(e)=> setTitle(e.target.value)}


            />

            <input className= "amount"
                 type= "number"
                 value={amount}
                 onChange= {(e)=> setAmount(e.target.value)}

            />

            <input className= "date"
                 type= "date"
                 value={date}
                 onChange= {(e)=> setDate(e.target.value)}

            />
        </div>

    <button type="button" onClick= {handleAddExpense}>Add expense</button>
    <button type = "button" onClick = {handleCancel}>Cancel</button>
     </div>
   );
}

export default Header ;