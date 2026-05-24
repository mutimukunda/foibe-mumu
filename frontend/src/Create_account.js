import React, { useState } from "react";

function Create_account() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const createAccount = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message);
        return;
      }

      alert(result.message);

      // clear form after success
      setUsername("");
      setPassword("");

    } catch (error) {
      console.log(error);
      alert("Server not running or backend error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={createAccount}
        className="bg-white p-8 rounded-xl shadow-lg w-80"
      >

        <h2 className="text-2xl font-bold mb-5 text-center text-blue-600">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border w-full p-2 mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border w-full p-2 mb-4 rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white w-full p-2 rounded"
        >
          Create
        </button>

      </form>

    </div>
  );
}

export default Create_account;