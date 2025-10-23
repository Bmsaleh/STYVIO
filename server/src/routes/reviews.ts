import { Router } from 'express';
import { Review } from '../models/Review.js';

const router = Router();

router.get('/api/reviews', async (_req, res) => {
  const rows = await Review.find().limit(200).lean();
  res.json(rows);
});

router.post('/api/reviews', async (req, res) => {
  const doc = await Review.create(req.body);
  res.status(201).json(doc);
});

router.put('/api/reviews/:id', async (req, res) => {
  const doc = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(doc);
});

router.delete('/api/reviews/:id', async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
