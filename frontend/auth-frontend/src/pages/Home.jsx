import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">

        {/* Top Navbar */}
        <div className="flex justify-between items-center px-10 py-6">
          <h1 className="text-2xl font-bold">Finance Tracker 💰</h1>

          <div className="space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="border border-white px-4 py-1 rounded hover:bg-white hover:text-purple-600 transition"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="bg-white text-purple-600 px-4 py-1 rounded hover:bg-gray-200 transition"
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex flex-col items-center text-center py-20 px-6">

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Track Your Finances Easily 📊
          </h2>

          <p className="max-w-xl text-lg mb-8">
            Manage your income, expenses, and savings in one simple place.
            Analyze your spending and take control of your financial future.
          </p>

          <div className="space-x-4">
            <button
              onClick={() => navigate("/register")}
              className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/login")}
              className="border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-purple-600 transition"
            >
              Login
            </button>
          </div>

        </div>
      </div>

      {/* Why Section */}
      <div className="bg-gray-100 py-16 px-8">

        <h3 className="text-3xl font-bold text-center mb-12">
          Why Finance Tracker?
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h4 className="font-semibold text-lg mb-2">📈 Smart Analytics</h4>
            <p>Visualize income and expenses clearly.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h4 className="font-semibold text-lg mb-2">🔒 Secure Login</h4>
            <p>Your financial data stays private and protected.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h4 className="font-semibold text-lg mb-2">⚡ Easy Management</h4>
            <p>Add, edit, and delete transactions effortlessly.</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;