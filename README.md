# Stylvio Monorepo

Stylvio — "Google-for-Style" Fashion Aggregator. High-end minimalist UI, fast faceting, privacy-first.

## Tech
- Web: Next.js (App Router) + TypeScript + TailwindCSS + Framer Motion
- API: Node.js + Express (TypeScript) + MongoDB (Mongoose) + Typesense
- Reco: Python FastAPI microservice
- Integrations: GA4 (Measurement Protocol), Zoho Marketing Automation, CDP webhook

## Prerequisites
- Node.js >= 18, npm
- Python 3.10+
- MongoDB running locally: mongodb://localhost:27017
- Typesense server (e.g. Docker) accessible at TYPESENSE_* envs

## Environment
Copy and adjust `.env.example` to `.env` at repo root.
The server, scripts, and web read from process env.

## Install
```bash
npm install
```

## Development
Run all services:
```bash
npm run dev
```
- Web: http://localhost:3000
- API: http://localhost:4000
- Reco: http://localhost:8000

Individual:
```bash
npm run dev:web
npm run dev:api
npm run dev:reco
```

## Seed + Index Mock Data
1) Bootstrap Typesense collection:
```bash
npm run typesense:bootstrap
```
2) Seed MongoDB with 100 mock products:
```bash
npm run ingest:mock
```
3) Index to Typesense:
```bash
npm run index:typesense
```

## API Endpoints (MVP)
- GET `/health`
- GET `/api/products/search?q&filters=&page=&perPage=` → Typesense-backed search with facets
- GET `/api/products/:id`
- POST `/api/recommendations/rank` → proxies to FastAPI and validates IDs
- CRUD `/api/wardrobe`
- CRUD `/api/reviews`
- POST `/api/track` → persists event, gated fan-out to GA4/Zoho/CDP
- POST `/api/integrations/cdp/dispatch` → internal webhook to CDP
- GET `/api/click_affiliate_link?url=` → logs server-side then 302 redirect

## Web (Next.js)
- Pages: `/`, `/search`, `/product/[slug]`, `/outfits`, `/community`, `/blog`, `/blog/[slug]`, `/account`, `/privacy`, `/terms`
- Minimalist UI, sticky filters, responsive grid

## GA4 / Zoho / CDP
- GA4: set `GA4_MEASUREMENT_ID` and `GA4_API_SECRET` to enable. Missing envs will warn and skip.
- Zoho: requires `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN`, `ZOHO_DATACENTER`.
- CDP: set `CDP_BASE_URL` and `CDP_API_KEY`.

Test `/api/track`:
```bash
curl -X POST http://localhost:4000/api/track \
  -H 'content-type: application/json' \
  -d '{
    "type":"search_performed",
    "clientId":"local-123",
    "payload": {"query":"coat"},
    "consent": {"analytics": true, "marketing": false, "cdp": true}
  }'
```

## Privacy & Consent
- Downstream dispatches are gated by per-event consent flags.
- Respect Do Not Track: wire client to omit analytics when `navigator.doNotTrack === "1"`.

## Running Typesense (example via Docker)
```bash
docker run -p 8108:8108 -v $(pwd)/typesense-data:/data \ 
  typesense/typesense:0.25.2 \ 
  --data-dir /data --api-key=xyz --enable-cors
```
Set envs: `TYPESENSE_HOST=localhost`, `TYPESENSE_PORT=8108`, `TYPESENSE_PROTOCOL=http`, `TYPESENSE_API_KEY=xyz`.

## Notes
- Recommendations return >=12 items; API filters to existing product IDs.
- Affiliate redirect preserves params and 302s; extend event logging for compliance.
