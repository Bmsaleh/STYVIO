import { Router } from 'express';
import { Wardrobe } from '../models/Wardrobe.js';

const router = Router();

router.get('/api/wardrobe', async (req, res) => {
  const userId = (req.query.userId as string) || '';
  const items = await Wardrobe.find(userId ? { userId } : {}).lean();
  res.json(items);
});

router.post('/api/wardrobe', async (req, res) => {
  const doc = await Wardrobe.create(req.body);
  res.status(201).json(doc);
});

router.put('/api/wardrobe/:id', async (req, res) => {
  const doc = await Wardrobe.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(doc);
});

router.delete('/api/wardrobe/:id', async (req, res) => {
  await Wardrobe.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
