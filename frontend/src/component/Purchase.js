import React, { useState } from "react";

function Purchases() {
  const [supplierid, setSupplierid] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      supplierid,
      amount,
    });
  };

  return (
    <div className="form-container">
      <h2>Purchase Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Supplier ID"
          value={supplierid}
          onChange={(e) => setSupplierid(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">Save Purchase</button>
      </form>
    </div>
  );
}

export default Purchases;