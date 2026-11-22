
import React, { useState } from "react";

function Header(props) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [showForm, setShowForm] = useState(false);

  function cancelHandler() {
    setTitle("");
    setAmount("");
    setDate("");
    setShowForm(false);
  }

  function submitHandler(event) {
    event.preventDefault();

    if (title.trim() === "" || amount === "" || date === "") {
      return;
    }

    const expenseData = {
      title: title,
      amount: Number(amount),
      date: new Date(date),
    };

    props.onSaveExpenseData(expenseData);
    cancelHandler();
  }

  return (
    <div className="header">

      <div className="sear">
        <input
          type="text"
          placeholder="Search expenses..."
          value={props.search}
          onChange={(e) => props.onSearch(e.target.value)}
        />
      </div>

      {!showForm && (
        <div className="header-button">
          <button onClick={() => setShowForm(true)}>
            Add New Expense
          </button>
        </div>
      )}

      {showForm && (
        <form className="formm" onSubmit={submitHandler}>

          <div className="form-control">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="form-control">
            <label>Amount</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div className="form-control">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={cancelHandler}>
              Cancel
            </button>

            <button type="submit">Add Expense</button>
          </div>

        </form>
      )}
    </div>
  );
}

export default Header;
