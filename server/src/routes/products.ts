import { Router } from 'express';
import Typesense from 'typesense';
import { env } from '../utils/env.js';
import { Product } from '../models/Product.js';

const router = Router();

const typesenseClient = new Typesense.Client({
  nodes: [{ host: env.typesense.host, port: env.typesense.port, protocol: env.typesense.protocol }],
  apiKey: env.typesense.apiKey,
  connectionTimeoutSeconds: 2,
});

router.get('/api/products/search', async (req, res) => {
  try {
    const q = (req.query.q as string) || '';
    const filters = (req.query.filters as string) || '';
    const page = parseInt((req.query.page as string) || '1', 10);
    const perPage = Math.min(parseInt((req.query.perPage as string) || '24', 10), 48);

    const searchParams: any = {
      q,
      query_by: 'title,brand,category,subcategory,styleTags',
      filter_by: filters,
      per_page: perPage,
      page,
      // facet field names must align to Typesense schema
      facet_by: 'category,subcategory,brand,sizes,colors,price,materials,styleTags,gender,availability',
      max_facet_values: 30,
    };

    const result = await typesenseClient.collections('products').documents().search(searchParams);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Typesense search failed', details: (err as Error).message });
  }
});

router.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Not found' });
    return res.json(product);
  } catch (e) {
    return res.status(500).json({ error: 'Failed', details: (e as Error).message });
  }
});

export default router;
