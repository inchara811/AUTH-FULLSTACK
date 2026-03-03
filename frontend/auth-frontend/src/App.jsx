import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import Home from "./pages/Home";

function App() {

  const [currentUser, setCurrentUser] = useState(null);//curruser store the logged-in user data null=not log in no users
  const[isAuthenticated,setIsAuthenticated]=useState(false);
  useEffect(()=>{
    const token=localStorage.getItem("token");

    if(token){
      setIsAuthenticated(true);
    }
  },[]);

  return (
    <Routes>

      {/* Default route */}
      <Route path="/" element={<Home/>} />

      {/* Register Page */}
      <Route
        path="/register"
        element={<Register />}
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={
          <Login
            onLogin={(userData) => {
              setCurrentUser(userData);
              setIsAuthenticated(true);
            }}
          />
        }
      />

      {/* Protected Dashboard */}
      {/* <Route
        path="/dashboard"
        element={
          currentUser ? (
            <Dashboard
              user={currentUser}
              onLogout={() => {
                localStorage.removeItem("token")
                setCurrentUser(null);
              }}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      /> */}
      <Route
        path="/dashboard"
        element={
          isAuthenticated?(
            <Dashboard
              user={currentUser}
              onLogout={() => {
                 localStorage.removeItem("token");
                 setCurrentUser(null);
                 setIsAuthenticated(false);
              }}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
  path="/expenses"
  element={
    localStorage.getItem("token") ? (
      <Expenses user={currentUser} onLogout={() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }} />
    ) : (
      <Navigate to="/login" />
    )
  }
/>

<Route
  path="/reports"
  element={
    localStorage.getItem("token") ? (
      <Reports user={currentUser} onLogout={() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }} />
    ) : (
      <Navigate to="/login" />
    )
  }
/>

<Route
  path="/profile"
  element={
    localStorage.getItem("token") ? (
      <Profile user={currentUser} onLogout={() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }} />
    ) : (
      <Navigate to="/login" />
    )
  }
/>

    </Routes>
  );
}

export default App;