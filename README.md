 🧸 ShopSmart API

> 🚀 A fun and educational Node.js project demonstrating **Redis caching**, **background job queues**, and **Express performance patterns** — built for learning and performance optimization!

---

## 🛍️ Overview

**ShopSmart API** is a simple e-commerce backend simulation for a toy store 🧸.  
It demonstrates:
- ⚡ Efficient **API performance** with Redis caching  
- 📨 **Background email jobs** using Bull & Redis queues  
- 🧠 Clean, modular Express architecture  

---

## 🧰 Tech Stack

| Tool | Purpose |
|------|----------|
| **Node.js + Express** | REST API framework |
| **Redis** | Caching & Queue backend |
| **Bull** | Background job management |
| **Nodemon** | Auto-reload during development |
| **Docker** | Redis container runtime |

---

## 📁 Folder Structure

shopsmart-api/
│
├── 📄 server.js # Main entry point
├── ⚙️ redis.js # Redis connection setup
├── 💾 fakeDatabase.js # Simulated product database
│
├── 📂 routes/
│ ├── products.js # Product routes (with caching)
│ └── orders.js # Order routes (adds email jobs)
│
├── 📂 jobs/
│ ├── emailQueue.js # Queue setup for sending emails
│ └── worker.js # Background worker that processes jobs
│
└── 📦 package.json # Dependencies & scripts

yaml
Copy code

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repo
```bash
git clone https://github.com/yourusername/shopsmart-api.git
cd shopsmart-api
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Start Redis with Docker
If you have Docker installed, run:

bash
Copy code
docker run --name redis-server -p 6379:6379 redis
Or start an existing container:

bash
Copy code
docker start redis-server
4️⃣ Start the server
bash
Copy code
npm start
You should see:

arduino
Copy code
✅ Connected to Redis successfully!
✅ Server running on http://localhost:3000
🧸 API Endpoints
🧾 1. Products
GET /api/products
Fetches all products.
Uses Redis caching to store results for faster access ⚡

Example Response:

json
Copy code
[
  { "id": 1, "name": "Toy Car", "price": 200 },
  { "id": 2, "name": "Lego Set", "price": 800 }
]
🛒 2. Orders
POST /api/orders
Places an order and adds an email notification job to the queue 📨

Request Body:

json
Copy code
{
  "email": "customer@example.com",
  "productId": 1
}
Response:

json
Copy code
{
  "message": "🛒 Order placed! Email will be sent soon."
}
⚙️ Background Worker
Run this in a separate terminal to process queued email jobs:

bash
Copy code
node jobs/worker.js
You’ll see:

graphql
Copy code
👷 Worker processing: sending email to customer@example.com...
✅ Worker finished sending email
💡 Learning Highlights
🧠 Redis Caching — speeds up responses for repeated requests

⚙️ Bull Queues — handles async background tasks

💌 Worker Pattern — decouples heavy tasks from main API

🧱 Modular Code — simple, extensible folder structure

🧸 Future Enhancements
✅ Add MongoDB or PostgreSQL integration

✅ Add authentication (JWT)

✅ Add rate-limiting middleware

✅ Integrate Docker Compose for multi-service setup

👩‍💻 Author
Shaik Sumaiah
💼 Passionate about full-stack development and backend optimization
📧 shaiksumaiahaahil@gmail.com
🌐 GitHub Profile

🧩 License
This project is licensed under the ISC License — feel free to modify and learn from it.

