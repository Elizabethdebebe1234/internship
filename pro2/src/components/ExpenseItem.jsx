
function ExpenseItem(props) {
  const month = props.date.toLocaleString("en-US", {
    month: "long",
  });

  const day = props.date.getDate();
  const year = props.date.getFullYear();

  return (
    <div className="expense-item">
      <div className="expense-date">
        <div>{month}</div>
        <div className="expense-date__year">{year}</div>
        <div className="expense-date__day">{day}</div>
      </div>

      <div className="expense-item__description">
        <h2>{props.title}</h2>

        <div className="expense-item__price">
          ${props.amount.toFixed(2)}
        </div>

        <button onClick={() => props.onDeleteExpense(props.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;
