import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/stylvio',
  typesense: {
    host: process.env.TYPESENSE_HOST || 'localhost',
    port: parseInt(process.env.TYPESENSE_PORT || '8108', 10),
    protocol: process.env.TYPESENSE_PROTOCOL || 'http',
    apiKey: process.env.TYPESENSE_API_KEY || 'xyz',
  },
  ga4: {
    measurementId: process.env.GA4_MEASUREMENT_ID,
    apiSecret: process.env.GA4_API_SECRET,
  },
  zoho: {
    clientId: process.env.ZOHO_CLIENT_ID,
    clientSecret: process.env.ZOHO_CLIENT_SECRET,
    refreshToken: process.env.ZOHO_REFRESH_TOKEN,
    datacenter: process.env.ZOHO_DATACENTER || 'eu',
  },
  cdp: {
    baseUrl: process.env.CDP_BASE_URL,
    apiKey: process.env.CDP_API_KEY,
  },
  recoServiceUrl: process.env.RECO_SERVICE_URL || 'http://localhost:8000',
  jwtSecret: process.env.JWT_SECRET || 'dev_jwt_secret_change_me',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
};

export function assertOptionalEnvWarnings() {
  if (!env.ga4.measurementId || !env.ga4.apiSecret) {
    // eslint-disable-next-line no-console
    console.warn('[GA4] Missing GA4_MEASUREMENT_ID or GA4_API_SECRET. GA4 Measurement Protocol disabled.');
  }
  if (!env.cdp.baseUrl || !env.cdp.apiKey) {
    // eslint-disable-next-line no-console
    console.warn('[CDP] Missing CDP_BASE_URL or CDP_API_KEY. CDP dispatch disabled.');
  }
  if (!env.zoho.clientId || !env.zoho.clientSecret || !env.zoho.refreshToken) {
    // eslint-disable-next-line no-console
    console.warn('[Zoho] Missing credentials. Zoho Marketing Automation disabled.');
  }
}
