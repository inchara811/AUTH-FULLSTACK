import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getTransactions, deleteTransaction } from "../api/transaction_api";

function Expenses({ user, onLogout }) {

  const [expenses, setExpenses] = useState([]);//create state

  // 🔥 Fetch all transactions
  useEffect(() => {
    async function fetchExpenses() {
      const result = await getTransactions();

      if (result.ok) {//check if api success
        // Filter only expense type
        const onlyExpenses = result.data.filter(
          (t) => t.type === "expense"
        );

        setExpenses(onlyExpenses);
      }
    }

    fetchExpenses();
  }, []);

  // 🔥 Delete Expense
  async function handleDelete(id) {
    const success = await deleteTransaction(id);

    if (success) {
      setExpenses((prev) =>
        prev.filter((t) => t.id !== id)//id which doesn't match with deleted id will be shown in list
      );
    }
  }



  // 🔥 Total Expense Calculation
  const totalExpense = expenses.reduce(
    (sum, t) => sum + Number(t.amount),
    0
  );

  // 🔥 Expense By Category
  const categorySummary = {};//empty obj

  expenses.forEach((t) => {
    if (categorySummary[t.category]) {
      categorySummary[t.category] += Number(t.amount);
    } else {
      categorySummary[t.category] = Number(t.amount);
    }
  });

  return (
    <Layout user={user} onLogout={onLogout}>

      <h2 className="text-2xl font-bold mb-6">
        Expenses Overview
      </h2>

      {/* Total Expense Card */}
      <div className="bg-red-500 text-white p-6 rounded-xl shadow mb-6">
        <h3>Total Expense</h3>
        <p className="text-2xl font-bold">
          ₹ {totalExpense}  
        </p>
      </div>

      {/* Category Summary */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4">
          Expense By Category
        </h3>

        {Object.keys(categorySummary).length === 0 ? (
          <p>No expenses found</p>
        ) : (
          Object.entries(categorySummary).map(([cat, amount]) => (
            <div key={cat} className="flex justify-between mb-2">
              <span>{cat}</span>
              <span className="text-red-600">
                ₹ {amount}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Expense List */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <h3 className="font-semibold">
          All Expenses
        </h3>

        {expenses.map((t) => (
          <div
            key={t.id}
            className="flex justify-between items-center bg-gray-100 p-4 rounded-lg"
          >
            <div>
              <p className="font-medium">
                {t.category}
              </p>
              <p className="text-red-600">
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

    </Layout>
  );
}

export default Expenses;