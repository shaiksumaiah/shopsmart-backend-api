// server.js
import express from "express";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import "./jobs/worker.js";
import redisClient from "./redis.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Welcome to ShopSmart API — Redis, Queue & Performance Demo");
});

// ✅ Start the server directly
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
