import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const API = "http://a74e7b9cc11a842219893d4582ccf686-721293256.ap-south-1.elb.amazonaws.com/products";

  // ✅ Fetch products
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data);   // 👈 IMPORTANT
        setProducts(data);
      })
      .catch(err => console.log("ERROR:", err));
  }, []);

  // ✅ Add product
  const addProduct = async () => {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, price })
    });

    window.location.reload();
  };

  return (
    <div>
      <h1>🛒 Product App</h1>

      <input
        placeholder="Product Name"
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Price"
        onChange={e => setPrice(e.target.value)}
      />

      <button onClick={addProduct}>Add Product</button>

      <h2>Products List</h2>

      {products.map((p, i) => (
        <div key={i}>
          {p.name} - ₹{p.price}
        </div>
      ))}
    </div>
  );
}

export default App;
