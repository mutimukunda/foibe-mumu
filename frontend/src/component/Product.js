import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    productname: "",
    category: "",
    quantity: "",
    unitprice: "",
  });

  const [editId, setEditId] = useState(null);

  const loadProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(
        `http://localhost:5000/api/products/${editId}`,
        form
      );
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/api/products", form);
    }

    setForm({
      productname: "",
      category: "",
      quantity: "",
      unitprice: "",
    });

    loadProducts();
  };

  const handleEdit = (p) => {
    setForm({
      productname: p.productname,
      category: p.category,
      quantity: p.quantity,
      unitprice: p.unitprice,
    });
    setEditId(p.productid);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    loadProducts();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        📦 Products Management
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* FORM */}
        <div className="bg-white p-5 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            {editId ? "Update Product" : "Add Product"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">

            <input
              name="productname"
              value={form.productname}
              onChange={handleChange}
              placeholder="Product Name"
              className="w-full border p-2 rounded"
            />

            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="w-full border p-2 rounded"
            />

            <input
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={handleChange}
              placeholder="Quantity"
              className="w-full border p-2 rounded"
            />

            <input
              name="unitprice"
              type="number"
              value={form.unitprice}
              onChange={handleChange}
              placeholder="Unit Price"
              className="w-full border p-2 rounded"
            />

            <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
              {editId ? "Update Product" : "Save Product"}
            </button>
          </form>
        </div>

        {/* TABLE */}
        <div className="md:col-span-2 bg-white p-5 rounded-xl shadow-md overflow-x-auto">

          <h2 className="text-xl font-semibold mb-4">
            Product List
          </h2>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-2">Name</th>
                <th className="p-2">Category</th>
                <th className="p-2">Qty</th>
                <th className="p-2">Price</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.productid} className="border-b hover:bg-gray-50">

                  <td className="p-2 font-medium">{p.productname}</td>
                  <td className="p-2">{p.category}</td>
                  <td className="p-2">{p.quantity}</td>
                  <td className="p-2 text-green-600 font-semibold">
                    ${p.unitprice}
                  </td>

                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(p)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(p.productid)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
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
    </div>
  );
}