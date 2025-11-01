import express from 'express';
import emailQueue from '../jobs/emailQueue.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { email, productId } = req.body;
  await emailQueue.add({ email, productId });
  res.json({ message: '🛒 Order placed! Email will be sent soon.' });
});

export default router;
