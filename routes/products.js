// routes/products.js
// 🧠 Handles all product-related API requests with Redis caching

import express from "express";
import redisClient from "../redis.js";
import { getProducts, addProduct } from "../fakeDatabase.js";

const router = express.Router();

// 🟢 GET /api/products — Fetch products (with caching)
router.get("/", async (req, res) => {
  try {
    const cacheKey = "products";

    // 1️⃣ Check Redis cache first
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      console.log("⚡ Serving from Redis cache");
      return res.json(JSON.parse(cachedData));
    }

    // 2️⃣ If not in cache → fetch from fake DB
    const products = getProducts();

    // 3️⃣ Save to Redis cache (set expiry of 30 sec)
    await redisClient.setEx(cacheKey, 30, JSON.stringify(products));
    console.log("💾 Data cached in Redis for 30 seconds");

    res.json(products);
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔵 POST /api/products — Add a new product
router.post("/", async (req, res) => {
  try {
    const newProduct = req.body;

    addProduct(newProduct);

    // ❌ Clear old cache so new data shows up next time
    await redisClient.del("products");
    console.log("🧹 Redis cache cleared after new product");

    res.status(201).json({ message: "✅ Product added successfully" });
  } catch (error) {
    console.error("❌ Error adding product:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
