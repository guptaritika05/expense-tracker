import { useEffect, useState } from "react";
import API from "../api";

function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  };

  const deleteExpense = async (id) => {
    await API.delete(`/expenses/${id}`);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h3>All Expenses</h3>

      {expenses.map((e) => (
        <div className="expense-item" key={e.id}>
          <div>
            <strong>{e.title}</strong>  
            <div>₹{e.amount} | {e.category}</div>
          </div>

          <button
            className="delete-btn"
            onClick={() => deleteExpense(e.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;