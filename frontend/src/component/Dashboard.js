import { useState } from "react";
import Customer from "./Customer";
import Supplier from "./Supplier";
import Product from "./Product";
import Sales from "./Sales";
import Purchase from "./Purchase";
import Home from "./Home";
import Report from "./Report";
import Logout from "./Logout";

function Dashboard({ showpage }) {

  const [p, setpage] = useState("Home");

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}
      <div className="w-64 bg-slate-900 text-white p-6 shadow-lg">

        <h1 className="text-3xl font-bold mb-10 text-cyan-400">
          Dashboard
        </h1>

        <div className="flex flex-col gap-4">

          <button
            onClick={() => setpage("Home")}
            className={`p-3 rounded-lg text-left transition duration-300 ${
              p === "Home"
                ? "bg-cyan-500 text-black font-bold"
                : "bg-slate-800 hover:bg-cyan-500 hover:text-black"
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setpage("Supplier")}
            className={`p-3 rounded-lg text-left transition duration-300 ${
              p === "Student"
                ? "bg-cyan-500 text-black font-bold"
                : "bg-slate-800 hover:bg-cyan-500 hover:text-black"
            }`}
          >
            Supplier
          </button>

          <button
            onClick={() => setpage("Customer")}
            className={`p-3 rounded-lg text-left transition duration-300 ${
              p === "Class"
                ? "bg-cyan-500 text-black font-bold"
                : "bg-slate-800 hover:bg-cyan-500 hover:text-black"
            }`}
          >
         Customer
          </button>

          <button
            onClick={() => setpage("Product")}
            className={`p-3 rounded-lg text-left transition duration-300 ${
              p === "Student"
                ? "bg-cyan-500 text-black font-bold"
                : "bg-slate-800 hover:bg-cyan-500 hover:text-black"
            }`}
          >
            Product
          </button>

          <button
            onClick={() => setpage("Sales")}
            className={`p-3 rounded-lg text-left transition duration-300 ${
              p === "Sales"
                ? "bg-cyan-500 text-black font-bold"
                : "bg-slate-800 hover:bg-cyan-500 hover:text-black"
            }`}
          >
         Sales
          </button>

          <button
            onClick={() => setpage("Report")}
            className={`p-3 rounded-lg text-left transition duration-300 ${
              p === "Report"
                ? "bg-cyan-500 text-black font-bold"
                : "bg-slate-800 hover:bg-cyan-500 hover:text-black"
            }`}
          >
            View Report
          </button>

          <div className="mt-10">
            <Logout showpage={showpage} />
          </div>

        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-10">

        <div className="bg-white rounded-2xl shadow-lg p-8 min-h-[85vh]">

          {p === "Home" && <Home />}
          {p === "Supplier" && <Supplier />}
          {p === "Customer" && <Customer />}
          {p === "Purchase" && <Purchase />}
          {p === "Sales" && <Sales />}
          {p === "Product" && <Product />}
          {p === "Report" && <Report />}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;