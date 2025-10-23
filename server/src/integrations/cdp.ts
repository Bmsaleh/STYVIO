import axios from 'axios';
import { env } from '../utils/env.js';

export async function sendToCDP(event: Record<string, unknown>): Promise<void> {
  if (!env.cdp.baseUrl || !env.cdp.apiKey) return;
  const url = `${env.cdp.baseUrl.replace(/\/$/, '')}/events`;
  await axios.post(url, event, {
    headers: { Authorization: `Bearer ${env.cdp.apiKey}` },
    timeout: 5000,
  });
}
