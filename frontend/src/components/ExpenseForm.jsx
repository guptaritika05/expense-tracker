import { useState } from "react";
import API from "../api";

function ExpenseForm() {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/expenses", form);
    window.location.reload();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Expense</h3>

      <input placeholder="Title"
        onChange={e => setForm({...form, title: e.target.value})} />

      <input type="number" placeholder="Amount"
        onChange={e => setForm({...form, amount: e.target.value})} />

      <input placeholder="Category"
        onChange={e => setForm({...form, category: e.target.value})} />

      <input type="date"
        onChange={e => setForm({...form, date: e.target.value})} />

      <button>Add Expense</button>
    </form>
  );
}

export default ExpenseForm;