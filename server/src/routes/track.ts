import { Router } from 'express';
import { Event } from '../models/Event.js';
import { sendToGA4 } from '../integrations/ga4.js';
import { sendToZoho } from '../integrations/zoho.js';
import { sendToCDP } from '../integrations/cdp.js';

const router = Router();

router.post('/api/track', async (req, res) => {
  try {
    const { type, userId, sessionId, productId, payload, consent, clientId } = req.body || {};
    const saved = await Event.create({ type, userId, sessionId, productId, payload, ts: new Date() });

    // consent gates
    const allowAnalytics = consent?.analytics === true;
    const allowMarketing = consent?.marketing === true;
    const allowCDP = consent?.cdp === true;

    const tasks: Promise<unknown>[] = [];

    if (allowAnalytics && clientId) {
      tasks.push(
        sendToGA4(clientId, [
          {
            name: type,
            params: payload ?? {},
          },
        ])
      );
    }
    if (allowMarketing) {
      tasks.push(sendToZoho({ type, userId, sessionId, productId, payload }));
    }
    if (allowCDP) {
      tasks.push(sendToCDP({ type, userId, sessionId, productId, payload }));
    }

    await Promise.allSettled(tasks);

    res.json({ ok: true, id: saved._id });
  } catch (e) {
    res.status(500).json({ error: 'track_failed', details: (e as Error).message });
  }
});

router.post('/api/integrations/cdp/dispatch', async (req, res) => {
  try {
    await sendToCDP(req.body || {});
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'cdp_failed', details: (e as Error).message });
  }
});

export default router;
