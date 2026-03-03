import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getTransactions } from "../api/transaction_api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,//hover popup
  CartesianGrid,//bg grid lines
  Legend,//small color label
  ResponsiveContainer//make chart responsive
} from "recharts";

function Reports({ user, onLogout }) {

  const [transactions, setTransactions] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const result = await getTransactions();

      if (result.ok) {
        setTransactions(result.data);
        prepareMonthlyData(result.data);
      }
    }

    fetchData();
  }, []);

  // 🔥 Prepare Monthly Report Data
  function prepareMonthlyData(data) {

    const months = {};

    data.forEach((t) => {

      const date = new Date(t.created_at || Date.now());
      const monthName = date.toLocaleString("default", { month: "short" });

      if (!months[monthName]) {
        months[monthName] = { month: monthName, income: 0, expense: 0 };
      }

      if (t.type === "income") {
        months[monthName].income += Number(t.amount);
      } else {
        months[monthName].expense += Number(t.amount);
      }

    });

    setMonthlyData(Object.values(months));
  }

  return (
    <Layout user={user} onLogout={onLogout}>

      <h2 className="text-2xl font-bold mb-6">
        Financial Report
      </h2>

      <div className="bg-white p-6 rounded-xl shadow">

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#22c55e" />
            <Bar dataKey="expense" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>

      </div>

    </Layout>
  );
}

export default Reports;