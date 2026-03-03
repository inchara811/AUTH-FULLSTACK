import { useState } from "react";
import { registerUser } from "./api/auth_api";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {//run when form submit
    e.preventDefault();
    setError("");//before sending a req clear previous error

    try {
      const data = await registerUser({ name, email, password });

      if (data.message === "User already registered") {
        setError(data.message);
      } else {
        alert("Registration successful!");
        navigate("/login");
      }

    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
    
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 space-y-4">

        <h2 className="text-xl font-semibold text-center">
          Register
        </h2>

        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded-lg"
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded-lg"
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg"
          >
            Register
          </button>

        </form>

        <p className="text-center text-sm">
          Already registered?
          <button
            onClick={() => navigate("/login")}
            className="text-blue-600 ml-1 underline"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
}

export default Register;




