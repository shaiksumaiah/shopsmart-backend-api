// ✅ redis.js (ES Module version)
import { createClient } from "redis";

// Create Redis client
const redisClient = createClient({
  url: "redis://127.0.0.1:6379",
});

// Handle errors
redisClient.on("error", (err) => console.error("❌ Redis Error:", err));

// Connect to Redis
await redisClient.connect();
console.log("✅ Connected to Redis successfully!");

// Export client
export default redisClient;
