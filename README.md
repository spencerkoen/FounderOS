# FounderOS (Shopify MVP Foundation)

This repository now includes the **Milestone 1 foundation** for a Shopify-focused FounderOS:
- Next.js app shell with top-level sections
- workspace-aware middleware scaffold
- Prisma schema for core tenancy, event, activity, and approval entities
- Shopify webhook ingestion endpoint with HMAC verification + idempotent upsert
- Seed script with realistic merchant demo records

## Can I open the application?
Yes — once dependencies are installed, open it locally at **http://localhost:3000**.

## Quick Start
1. Copy env:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate Prisma client + migrate:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate -- --name init
   ```
4. Seed demo data:
   ```bash
   npm run prisma:seed
   ```
5. Start app:
   ```bash
   npm run dev
   ```
6. Open browser:
   ```text
   http://localhost:3000
   ```

## If install fails in this environment
If `npm install` fails due registry/network policy (e.g., 403), run the same steps on your local machine or a CI/devcontainer with npm registry access.

## Webhook Endpoint
`POST /api/shopify/webhooks`

Required headers:
- `x-shopify-topic`
- `x-shopify-event-id`
- `x-shopify-shop-domain`
- `x-shopify-hmac-sha256`

Payloads are stored in `ShopifyEvent` and logged through `EventLog`.
