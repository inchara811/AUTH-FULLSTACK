import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getTransactions } from "../api/transaction_api";

function Profile({ user, onLogout }) {

  const [transactions, setTransactions] = useState([]);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const result = await getTransactions();

      if (result.ok) {
        setTransactions(result.data);
      }
    }

    fetchData();
  }, []);

  // 🔹 Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  // 🔹 Handle profile image preview
  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  }

  return (
    <Layout user={user} onLogout={onLogout}>

      <div className="max-w-4xl mx-auto space-y-8">

        {/* Profile Card */}
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">

          {/* Profile Image */}
          <div className="flex flex-col items-center">

            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-purple-500 shadow-md">
              <img
                src={profileImage || "https://via.placeholder.com/150"}
                // alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

            <label className="mt-4 cursor-pointer text-sm text-blue-600 underline">
              Change Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

          </div>

          {/* Name & Email */}
          <div className="mt-6 space-y-2">

            <h2 className="text-2xl font-bold text-gray-800">
              {user?.name}
            </h2>

            <p className="text-gray-500">
              {user?.email}
            </p>

            <p className="text-sm text-gray-400">
              Finance Tracker User
            </p>

          </div>

        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gradient-to-r from-green-400 to-emerald-600 text-white p-6 rounded-xl shadow-lg">
            <h3>Total Income</h3>
            <p className="text-2xl font-bold mt-2">
              ₹ {totalIncome}
            </p>
          </div>

          <div className="bg-gradient-to-r from-red-400 to-rose-600 text-white p-6 rounded-xl shadow-lg">
            <h3>Total Expense</h3>
            <p className="text-2xl font-bold mt-2">
              ₹ {totalExpense}
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-400 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
            <h3>Current Balance</h3>
            <p className="text-2xl font-bold mt-2">
              ₹ {balance}
            </p>
          </div>

        </div>

      </div>

    </Layout>
  );
}

export default Profile;