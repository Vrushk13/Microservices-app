const express = require("express");
const cors = require("cors");   // ✅ added
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
app.use(cors());                // ✅ added
app.use(express.json());

// ✅ Connect to MongoDB Atlas (userdb)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ User DB connected"))
  .catch(err => console.log("❌ DB Error:", err));

// Model
const User = mongoose.model("User", {
  name: String,
  email: String,
});

// Routes

// Create User
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

// Get Users
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

// Server
app.listen(5001, () => console.log("🚀 User Service running on 5001"));
