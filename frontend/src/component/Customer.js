import React, { useEffect, useState } from "react";

function Customers() {
  const [customers, setCustomers] = useState([]);

  const [customername, setCustomername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [editId, setEditId] = useState(null);

  // GET ALL
  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/customers");
      const data = await res.json();

      setCustomers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // SUBMIT (ADD / UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const customer = {
      customername,
      phone,
      email,
      address,
    };

    if (editId) {
      await fetch(`http://localhost:5000/api/customers/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
      });
    } else {
      await fetch("http://localhost:5000/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
      });
    }

    setCustomername("");
    setPhone("");
    setEmail("");
    setAddress("");
    setEditId(null);

    fetchCustomers();
  };

  // DELETE
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/customers/${id}`, {
      method: "DELETE",
    });

    fetchCustomers();
  };

  // EDIT
  const handleEdit = (c) => {
    setEditId(c.customerid);
    setCustomername(c.customername);
    setPhone(c.phone);
    setEmail(c.email);
    setAddress(c.address);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-4">
        Customers Management
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <input
          className="border p-2 rounded"
          placeholder="Customer Name"
          value={customername}
          onChange={(e) => setCustomername(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded col-span-1 md:col-span-4"
        >
          {editId ? "Update Customer" : "Save Customer"}
        </button>
      </form>

      {/* TABLE */}
      <div className="bg-white rounded shadow p-4 overflow-auto">

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Email</th>
              <th className="p-2">Address</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr key={c.customerid} className="border-b">
                <td className="p-2">{c.customerid}</td>
                <td className="p-2">{c.customername}</td>
                <td className="p-2">{c.phone}</td>
                <td className="p-2">{c.email}</td>
                <td className="p-2">{c.address}</td>

                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(c)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(c.customerid)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Customers;