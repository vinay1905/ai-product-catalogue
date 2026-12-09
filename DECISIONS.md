# Decisions and assumptions

## Scope assumptions
1. "Top rated" is represented by a stable, configurable set of up to five product IDs. Fake Store API ratings are demo metadata; they are not treated as a business-curated ranking.
2. If no IDs are configured, the first five products returned by the provider are featured so the reviewer can run the app immediately.
3. A category page displays all matching products, with featured products visually identified when they belong to the category.
4. Search is case-insensitive substring matching against title, description and category. It is performed by the backend.
5. Enquiry fields are name, email and message, associated with the product being viewed.
6. Enquiries are persisted to `server/data/enquiries.json`; local email mode logs the notification to the server console. SMTP is optional; no paid account is required to run the challenge.

## Simplifications
- No authentication or admin UI for managing featured product IDs; configuration is via environment variables.
- No database: the external demo API is the product source and enquiries are persisted in a local JSON file. A real product catalogue should use a database and durable enquiry storage.
- No image upload, cart, checkout, inventory, pagination or multi-language support; these are outside the stated acceptance criteria.
- No paid email dependency. SMTP can be configured, and the email service is isolated for replacement.

## Growth path
- `ProductProvider` isolates the data source from business logic.
- Controllers call services; the React client calls a typed API service rather than the third-party API.
- Email delivery is behind an `EmailService` boundary.
- Shared domain types make contracts explicit.
- Environment-based configuration supports local and AWS deployments.

## Next day of work
1. Add database-backed product curation and enquiry persistence.
2. Add admin workflow for featured products and categories.
3. Add contract/integration tests against a local provider fixture.
4. Add rate limiting, structured logs, monitoring and anti-spam controls.
5. Add CI pipeline and deploy frontend/API to AWS.
