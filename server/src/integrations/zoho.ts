import axios from 'axios';
import { env } from '../utils/env.js';

let accessToken: string | null = null;
let tokenExpiry = 0;

async function refreshZohoToken(): Promise<void> {
  if (!env.zoho.clientId || !env.zoho.clientSecret || !env.zoho.refreshToken) return;
  const base = `https://accounts.zoho.${env.zoho.datacenter}`;
  const url = `${base}/oauth/v2/token`;
  const params = new URLSearchParams({
    refresh_token: env.zoho.refreshToken,
    client_id: env.zoho.clientId,
    client_secret: env.zoho.clientSecret,
    grant_type: 'refresh_token',
  });
  const res = await axios.post(url, params);
  accessToken = res.data.access_token;
  tokenExpiry = Date.now() + res.data.expires_in * 1000 - 60000;
}

async function getZohoAccessToken(): Promise<string | null> {
  if (!env.zoho.clientId || !env.zoho.clientSecret || !env.zoho.refreshToken) return null;
  if (!accessToken || Date.now() > tokenExpiry) {
    await refreshZohoToken();
  }
  return accessToken;
}

export async function sendToZoho(event: Record<string, unknown>): Promise<void> {
  const token = await getZohoAccessToken();
  if (!token) return;
  const base = `https://marketingautomation.zoho.${env.zoho.datacenter}`;
  const url = `${base}/api/v1/json/flow/track`; // illustrative endpoint
  await axios.post(url, event, {
    headers: { Authorization: `Zoho-oauthtoken ${token}` },
  });
}
