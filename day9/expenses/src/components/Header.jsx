import {useState} from "react"

function Header ({onSubmitExpense}) {

const [title , setTitle] = useState("");
const [amount, setAmount] = useState("");
const [date, setDate] = useState("");

function handleSubmitExpense () {
    if (!title.trim() || !amount.trim() || !date.trim()){
        alert ("please fill all the spaces");
        return;
    }

    const newExpense={
    id: Date.now(),
    name: title,
    amount:parseFloat(amount),
    date:new Date(date)
   }

   onSubmitExpense(newExpense);

    setTitle("");
    setAmount("");
    setDate("");
}

function handleCancel () {
    setTitle("");
    setAmount("");
    setDate("");
}


    return(

        <div className="input-form">

        <input className="title"
               type="text"
               value={title}
               onChange = {(e)=> setTitle (e.target.value)}
         />

       <input className="amount"
               type="number"
               value={amount}
               onChange = {(e)=> setAmount (e.target.value)}
         />

         <input className="date"
               type="date"
               value={date}
               onChange = {(e)=> setDate (e.target.value)}
         />

         <div className= "buttons">
            <button type="button" 
            onClick={handleSubmitExpense}>Add Expense</button>
            <button type= "button" 
            onClick={handleCancel}>Cancel</button>
         </div>

         </div>
    
         

    );
}

export default Header;