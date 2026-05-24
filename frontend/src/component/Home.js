import React from "react";

function Home() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="bg-white shadow p-5 rounded-lg mb-6">
        <h1 className="text-3xl font-bold text-gray-700">
          Library Dashboard
        </h1>
        <p className="text-gray-500">
          Welcome to your management system
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl">Books</h2>
          <p className="text-3xl font-bold">120</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl">Members</h2>
          <p className="text-3xl font-bold">45</p>
        </div>

        <div className="bg-yellow-500 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl">Borrowed</h2>
          <p className="text-3xl font-bold">30</p>
        </div>

        <div className="bg-red-500 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl">Returned</h2>
          <p className="text-3xl font-bold">25</p>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-10 text-center text-gray-500">
        © 2026 Library Management System
      </div>

    </div>
  );
}

export default Home;