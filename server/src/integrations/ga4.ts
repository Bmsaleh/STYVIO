import axios from 'axios';
import { env } from '../utils/env.js';

interface GA4Event {
  name: string;
  params?: Record<string, unknown>;
}

export async function sendToGA4(clientId: string, events: GA4Event[]): Promise<void> {
  if (!env.ga4.measurementId || !env.ga4.apiSecret) return;
  const endpoint = `https://www.google-analytics.com/mp/collect?measurement_id=${env.ga4.measurementId}&api_secret=${env.ga4.apiSecret}`;
  await axios.post(endpoint, {
    client_id: clientId,
    non_personalized_ads: true,
    events,
  });
}
