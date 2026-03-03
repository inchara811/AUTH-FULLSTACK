import {loginUser} from "./api/auth_api"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const[error,setError]=useState("");

  const navigate=useNavigate();

  async function handleSubmit(e){
    e.preventDefault();

  const result = await loginUser({ email, password });

  if (result.ok) {
    alert("Login successful");

    localStorage.setItem("token", result.data.token);
    onLogin(result.data.user);
    navigate("/dashboard");
  } else {
    alert(result.data.message);
  }
}

  return (
     <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 space-y-4">
       

      <h2 className="text-xl font-semibold text-center">
        Login
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded-lg"
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg"
        >
          Login
        </button>

      </form>
    </div> 
      </div>
    
  );
}

export default Login;