// jobs/emailQueue.js
// 💌 This file sets up a Bull queue for background email sending

import Queue from "bull";

const emailQueue = new Queue("emailQueue", {
  redis: { port: 6379, host: "127.0.0.1" }, // Redis connection
});

// 🧠 Define how jobs are processed
emailQueue.process(async (job) => {
  const { email, productId } = job.data;
  console.log(`📨 Sending email to ${email} for product ${productId}...`);

  // Simulate delay for email sending
  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log(`✅ Email sent successfully to ${email}`);
});

export default emailQueue;
