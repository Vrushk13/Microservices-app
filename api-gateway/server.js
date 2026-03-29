const express = require("express");
const cors = require("cors");  // ✅ ADD THIS
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

console.log("Starting API Gateway...");

// ✅ ENABLE CORS
app.use(cors());

// ✅ Product Service
app.use("/products", createProxyMiddleware({
  target: "http://product-service:5002",
  changeOrigin: true
}));

// ✅ User Service
app.use("/users", createProxyMiddleware({
  target: "http://user-service:5001",
  changeOrigin: true
}));

app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.url);
  next();
});

app.listen(5000, () => {
  console.log("🚀 API Gateway running on port 5000");
});
