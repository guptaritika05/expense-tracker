import "./App.css";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

function App() {
  return (
    <div className="container">
      <h1> Expense Tracker</h1>

      <div className="card">
        <ExpenseForm />
      </div>

      <div className="card">
        <Summary />
      </div>

      <div className="card">
        <ExpenseList />
      </div>
    </div>
  );
}

export default App;