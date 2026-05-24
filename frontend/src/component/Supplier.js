import React, { useState } from "react";

function Suppliers() {
  const [suppliername, setSuppliername] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      suppliername,
      phone,
    });

    setSuppliername("");
    setPhone("");
  };

  return (
    <div className="form-container">
      <h2>Supplier Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Supplier Name"
          value={suppliername}
          onChange={(e) => setSuppliername(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button type="submit">Save Supplier</button>
      </form>
    </div>
  );
}

export default Suppliers;