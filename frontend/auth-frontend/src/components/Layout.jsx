// import Sidebar from "./Sidebar";

// function Layout({ children }) {
//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="flex-1 p-6 bg-gray-100 min-h-screen">
//         {children}
//       </div>
//     </div>
//   );
// }

// export default Layout;


import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ user, onLogout, children }) {
  return (
    <div className="flex">

      {/* Sidebar on left */}
      <Sidebar />

      {/* Right side */}
      <div className="flex-1 flex flex-col">

        {/* Navbar on top */}
        <Navbar user={user} onLogout={onLogout} />

        {/* Page content below navbar */}
        <div className="p-6 bg-gray-100 min-h-screen">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;