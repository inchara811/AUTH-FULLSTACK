import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-60 bg-purple-700 text-white min-h-screen p-6 space-y-6">

      <h2 className="text-2xl font-bold">Finance 💰</h2>

      <div className="flex flex-col space-y-4">

        <Link to="/dashboard" className="hover:text-yellow-300">
          Dashboard
        </Link>

        <Link to="/expenses" className="hover:text-yellow-300">
          Expenses
        </Link>

        <Link to="/reports" className="hover:text-yellow-300">
          Reports
        </Link>

        <Link to="/profile" className="hover:text-yellow-300">
          Profile
        </Link>

       

      </div>

    </div>
  );
}

export default Sidebar;