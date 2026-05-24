import { useState } from "react";

function Login_form({ showpage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Login Successful");
        localStorage.setItem("loggedIn", "true");
        showpage("Dashboard");
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.log(error);
      alert("Login failed, check console for error");
    }
  };

  return (
    <div className="p-5">
      <h2>Login Form</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-3 w-64">
        <label>
          Username:
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border p-1"
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-1"
          />
        </label>

        <button type="submit" className="bg-blue-500 text-white p-2 mt-2">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login_form;