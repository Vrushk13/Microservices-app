const express = require("express");
const cors = require("cors");   // ✅ added
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
app.use(cors());                // ✅ added
app.use(express.json());

// ✅ Proper DB connection with logs
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Product DB connected"))
  .catch(err => console.log("❌ DB Error:", err));

// Model
const Product = mongoose.model("Product", {
  name: String,
  price: Number,
});

// Routes
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send(product);
});

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});

// Server
app.listen(5002, () => console.log("🚀 Product Service running on 5002"));
