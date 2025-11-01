// jobs/worker.js
// ⚙️ This file starts a background worker to handle email jobs

import Queue from "bull";

const worker = new Queue("emailQueue", {
  redis: { port: 6379, host: "127.0.0.1" },
});

worker.process(async (job) => {
  const { email, productId } = job.data;
  console.log(`👷 Worker processing: sending email to ${email}...`);

  await new Promise((resolve) => setTimeout(resolve, 1500));

  console.log(`✅ Worker finished sending email to ${email}`);
});
