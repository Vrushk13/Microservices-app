import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const API = "/products";

  // Fetch products
  const fetchProducts = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add product
  const addProduct = () => {
    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, price }),
    })
      .then(res => res.json())
      .then(() => {
        setName("");
        setPrice("");
        fetchProducts(); // refresh list
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      {/* ✅ Add Product Form */}
      <h2>Add Product</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={addProduct}>Add</button>

      {/* ✅ Product List */}
      <h2>Product List</h2>
      {products.map((p) => (
        <div key={p._id}>
          {p.name} - ₹{p.price}
        </div>
      ))}
    </div>
  );
}

export default App;
