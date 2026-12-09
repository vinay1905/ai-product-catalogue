# AI Product Catalogue

A small, extensible product catalogue built with React, TypeScript, Node.js and Express. The browser communicates only with the local backend; the backend owns the Fake Store API integration.

## Requirements
- Node.js 20+
- npm 10+

## Run locally
```bash
npm install
cp server/.env.example server/.env
npm run dev
```
- Frontend: http://localhost:5173
- Backend health: http://localhost:4000/api/health

No paid service or account is required. Enquiries are logged to the backend console by default. To send real email, configure SMTP variables in `server/.env` and set `EMAIL_MODE=smtp`.

## Run with Docker
```bash
docker compose up --build
```
The container runs both applications. For local development, the standard npm workflow above is recommended.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products/featured` | Five configured featured products |
| GET | `/api/products` | Product list; supports `search` and `category` |
| GET | `/api/products/categories` | Category names |
| GET | `/api/products/categories/:category` | Products in a category |
| GET | `/api/products/:id` | Product details |
| POST | `/api/enquiries` | Validate, persist and submit an enquiry |
| GET | `/api/enquiries` | Inspect locally stored enquiries (PoC only; unauthenticated) |

## Architecture
- `client`: presentation, routing and typed API client.
- `server`: HTTP routes, validation, product use cases and email delivery.
- `providers`: replaceable product-source adapter. Replace `FakeStoreProvider` without changing controllers or the UI.
- `repositories/enquiryRepository`: JSON persistence at `server/data/enquiries.json`.
- `services/enquiryService`: looks up the product, saves the enquiry, then attempts email delivery.
- `services/emailService`: replaceable email boundary. Console mode works without credentials.

## Enquiry storage
Enquiries are saved in `server/data/enquiries.json` and survive backend restarts. Inspect them at `http://localhost:4000/api/enquiries`. This read endpoint is for local assessment only; protect it with authentication or remove it before public deployment. JSON storage is suitable for a single-process PoC, not concurrent production workloads.

## Featured products
The first five products returned by the provider are used as the proof-of-concept featured set. Change `FEATURED_PRODUCT_IDS` in `server/.env` to select specific product IDs. The backend always returns at most five.

## Assumptions and limitations
See [DECISIONS.md](./DECISIONS.md). Email delivery is console-only unless SMTP is configured. Fake Store API metadata is demonstration data and is not curated commercial inventory.

## Tests
```bash
npm test
```
Backend tests use mocked provider/email dependencies and do not require the external Fake Store API.

## Production considerations
Before production: add persistent product curation, rate limiting, request logging, observability, CSRF strategy if cookie auth is introduced, CAPTCHA/abuse controls on enquiries, secrets management, and a real transactional email provider. Deploy the API and static frontend as separate AWS-compatible services (for example ECS/Fargate + S3/CloudFront).
