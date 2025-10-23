import { Router } from 'express';
import axios from 'axios';
import { env } from '../utils/env.js';
import { Product } from '../models/Product.js';

const router = Router();

router.post('/api/recommendations/rank', async (req, res) => {
  try {
    const payload = req.body ?? {};
    // If candidates missing, supply recent products from DB to ensure IDs exist
    if (!Array.isArray(payload.candidateIds) || payload.candidateIds.length === 0) {
      const recent = await Product.find({}, { _id: 1 })
        .sort({ createdAt: -1 })
        .limit(200)
        .lean();
      payload.candidateIds = recent.map((r) => String(r._id));
    }
    const recoRes = await axios.post(`${env.recoServiceUrl}/rank`, payload, { timeout: 4000 });
    const ids: string[] = recoRes.data.productIds ?? [];

    // Ensure all IDs exist in DB; filter invalid
    const valid = await Product.find({ _id: { $in: ids } }, { _id: 1 }).lean();
    const validIds = new Set(valid.map((d) => String(d._id)));
    const filtered = ids.filter((id) => validIds.has(String(id)));

    res.json({ productIds: filtered, reasons: recoRes.data.reasons ?? [] });
  } catch (e) {
    res.status(500).json({ error: 'Recommendation service failed', details: (e as Error).message });
  }
});

export default router;
