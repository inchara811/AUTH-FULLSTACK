import React from "react";

const Navbar = ({ user, onLogout }) => {
  return (
    <div className="ml-64 h-16 bg-white shadow-md flex justify-end items-center px-8">
      {/* <h2 className="text-xl font-semibold">Dashboard</h2> */}

      <div className="flex items-center gap-5">
        <span className="text-gray-600">Welcome, {user?.name} 👋</span>
        <button 
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;