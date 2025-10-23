import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectMongo } from './utils/db.js';
import { env, assertOptionalEnvWarnings } from './utils/env.js';

import healthRouter from './routes/health.js';
import productsRouter from './routes/products.js';
import recommendationsRouter from './routes/recommendations.js';
import wardrobeRouter from './routes/wardrobe.js';
import reviewsRouter from './routes/reviews.js';
import trackRouter from './routes/track.js';

async function main() {
  await connectMongo();
  assertOptionalEnvWarnings();

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));

  app.use(healthRouter);
  app.use(productsRouter);
  app.use(recommendationsRouter);
  app.use(wardrobeRouter);
  app.use(reviewsRouter);
  app.use(trackRouter);

  // affiliate redirect logging
  app.get('/api/click_affiliate_link', async (req, res) => {
    const { url } = req.query as { url?: string };
    if (!url) return res.status(400).json({ error: 'missing_url' });
    // Record event with privacy-safe link hashing (no PII params retained in storage)
    try {
      // Simple hash surrogate (non-cryptographic for demo)
      const cryptoLike = (s: string) =>
        Array.from(s)
          .reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)
          .toString(16);
      const hashed = cryptoLike(url);
      // Fire-and-forget event persistence; do not block redirect
      import('./models/Event.js').then(({ Event }) => {
        Event.create({ type: 'click_affiliate_link', payload: { url_hash: hashed }, ts: new Date() }).catch(() => {});
      });
      res.redirect(302, url);
    } catch (e) {
      res.status(500).json({ error: 'redirect_failed', details: (e as Error).message });
    }
  });

  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on :${env.port}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
