function Card ({expense}){

    return(
        expense.map((expenses) =>
            
       <div key={expenses.id}>
        
         <h2>{expenses.name}</h2>
         <h2>{expenses.amount}</h2>

         
  
          </div>
           

          
         )
         
        
    );
}
export default Card;