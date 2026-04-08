// server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

console.log("Starting API Gateway...");

// Enable CORS
app.use(cors());

// ===== API Proxies =====
app.use("/products", createProxyMiddleware({
  target: "http://product-service:5002",
  changeOrigin: true
}));

app.use("/users", createProxyMiddleware({
  target: "http://user-service:5001",
  changeOrigin: true
}));

// Log all requests
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

// ===== Serve React Frontend =====
const frontendBuildPath = path.join(__dirname, "frontend", "build");
app.use(express.static(frontendBuildPath));

// Catch-all route for React frontend
app.use((req, res) => {
  res.sendFile(path.join(frontendBuildPath, "index.html"));
});

// ===== Start Server =====
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});
