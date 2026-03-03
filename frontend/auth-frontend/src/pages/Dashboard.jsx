import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  getTransactions,
  addTransaction,
  deleteTransaction,
  deleteAllTransactions
} from "../api/transaction_api";



function Dashboard({ user, onLogout }) {

  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  // ✅ Fetch transactions (Protected)
   useEffect(() => {
    async function fetchData() {
      try {
        const result = await getTransactions(selectedMonth);

        if (!result.ok) {
          alert(result.data.message || "Error fetching transactions");
          return;
        }

        setTransactions(result.data);

      } catch (error) {
        console.error("Fetch error:", error);
        alert("Server error while fetching transactions");
      }
    }

    fetchData();
  }, [selectedMonth]);//dependency arr empty run only once dashboard opens

 
  // ✅ Add transaction (Protected)
   async function handleAddTransaction(e) {
    e.preventDefault();

    try {
      const result = await addTransaction({
        amount,
        type,
        category,
        created_at:selectedMonth+"-01"//set date to 1st of month for monthly report
      });

      if (!result.ok) {
        alert(result.data.message || "Error adding transaction");
        return;
      }

      setTransactions((prev) => [result.data, ...prev]);
      setAmount("");
      setCategory("");

    } catch (error) {
      console.error("Add error:", error);
      alert("Server error while adding transaction");
    }
  }

  // ✅ Delete transaction (Protected)
    async function handleDelete(id) {
    try {
      const success = await deleteTransaction(id);

      if (!success) {
        alert("Delete failed");
        return;
      }

      setTransactions((prev) =>
        prev.filter((t) => t.id !== id)
      );

    } catch (error) {
      console.error("Delete error:", error);
      alert("Server error while deleting transaction");
    }
  }

  //delete all
  async function handleDeleteAll() {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete all transactions?"
  );

  if (!confirmDelete) return;

  const success = await deleteAllTransactions();

  if (success) {
    setTransactions([]);
  } else {
    alert("Failed to delete transactions");
  }
}

  // Calculations
  const income = transactions
    .filter((t) => t.type === "income")//keep only the income=filter
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expense;

  return (
    <Layout user={user} onLogout={onLogout}>
      <div className="space-y-8">

        <h2 className="text-2xl font-bold text-gray-700">
          Welcome, {user?.name} 👋
        </h2>

        <div className="mb-6">
  <label className="block font-semibold mb-2">
    Select Month
  </label>

  <input
    type="month"
    value={selectedMonth}
    onChange={(e) => setSelectedMonth(e.target.value)}
    className="border p-2 rounded-lg"
  />
</div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gradient-to-r from-green-400 to-emerald-600 text-white p-6 rounded-xl shadow-lg">
            <h3>Income</h3>
            <p className="text-2xl font-bold mt-2">₹ {income}</p>
          </div>

          <div className="bg-gradient-to-r from-red-400 to-rose-600 text-white p-6 rounded-xl shadow-lg">
            <h3>Expense</h3>
            <p className="text-2xl font-bold mt-2">₹ {expense}</p>
          </div>

          <div className="bg-gradient-to-r from-blue-400 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
            <h3>Balance</h3>
            <p className="text-2xl font-bold mt-2">₹ {balance}</p>
          </div>

        </div>

     

        {/* Add Transaction */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">
            Add Transaction
          </h3>

          <form
            onSubmit={handleAddTransaction}
            className="grid grid-cols-1 md:grid-cols-4 gap-4"
          >

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border p-2 rounded-lg"
              required
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border p-2 rounded-lg"
              required
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border p-2 rounded-lg"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <button
              type="submit"
              className="bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Add
            </button>

          </form>
        </div>

        {/* <button onClick={handleDeleteAll}
        className="bg-red-600 text-white px-4 py-2 rounded-lg mb-4 hover:bg-red-700">
          Delete All Transactions

        </button>

        <div className="bg-white p-6 rounded-xl shadow space-y-4"> */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">
               Transactions
            </h3>
            <button
      onClick={handleDeleteAll}
      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
    >
      Delete All
    </button>
  </div>

    
{/* 
        Transaction List
        <div className="bg-white p-6 rounded-xl shadow-md space-y-3">
          <h3 className="text-lg font-semibold">
            Transactions
          </h3> */}

          {transactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
            >
              <div>
                <p className="font-medium">{t.category}</p>
                <p className={`text-sm ${
                  t.type === "expense"
                    ? "text-red-600"
                    : "text-green-600"
                }`}>
                  ₹ {t.amount}
                </p>
              </div>

              <button
                onClick={() => handleDelete(t.id)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          ))}

        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;