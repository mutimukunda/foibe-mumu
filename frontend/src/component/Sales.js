import React, { useState } from "react";

function Sales() {
  const [customerid, setCustomerid] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      customerid,
      amount,
    });
  };

  return (
    <div className="form-container">
      <h2>Sales Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Customer ID"
          value={customerid}
          onChange={(e) => setCustomerid(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">Save Sale</button>
      </form>
    </div>
  );
}

export default Sales;