function List({ expense }) {
  return (
    <div className="expense-list">
      {expense.map((item) => (
        <div key={item.id} className="expense-item">
          <h3>{item.name}</h3>
          <p>${item.amount}</p>
          <p>{new Date(item.date).toDateString()}</p>
        </div>
      ))}
    </div>
  );
}

export default List;
