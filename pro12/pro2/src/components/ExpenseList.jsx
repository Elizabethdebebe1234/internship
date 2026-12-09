import ExpenseItem from "./ExpenseItem";

function ExpenseList(props) {
  return (

    <div className="expenses-list">
     {props.deletedExpense.length > 0 && (
      
  <div className="undo-container">
    <button onClick={props.onUndoDelete}>Undo</button>
  </div>
)}

   {props.items.length === 0 
   ? (
        <h2 className="expenses-list__fallback">
          No expenses found.
        </h2>
      ) 
    : (
        props.items.map((expense) => (
          <ExpenseItem
            key={expense.id}
            id={expense.id}
            title={expense.title}
            amount={expense.amount}
            date={expense.date}
            onDeleteExpense={props.onDeleteExpense}
          />
        ))
      )}
    </div>
  );
}

export default ExpenseList;