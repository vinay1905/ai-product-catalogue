# AI Product Catalogue

A simple product catalogue website built using React, TypeScript, Node.js and Express.

Users can browse products, search for items, view product details and send enquiries. The frontend connects to the backend, which handles product data and enquiries using the Fake Store API.

## Requirements

- Node.js 20 or above
- npm 10 or above

## How to Run the Project

1. Install the required packages:

```bash
npm install
```

2. Create the environment file:

```bash
cp server/.env.example server/.env
```

3. Start the project:

```bash
npm run dev
```

Open the frontend:

http://localhost:5173

Backend health check:

http://localhost:4000/api/health

## Docker Setup

You can also run the project using Docker:

```bash
docker compose up --build
```

## Main Features

- Display featured products.
- Browse all available products.
- Search products by name.
- Filter products by category.
- View individual product details.
- Submit product enquiries.
- Save enquiries locally.
- Send enquiry emails when SMTP is configured.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products/featured` | Get featured products |
| GET | `/api/products` | Get all products |
| GET | `/api/products/categories` | Get product categories |
| GET | `/api/products/categories/:category` | Get products by category |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/enquiries` | Submit an enquiry |
| GET | `/api/enquiries` | View saved enquiries |

## Project Structure

- **client:** Contains the React frontend, pages and components.
- **server:** Handles API requests and backend operations.
- **providers:** Fetches product information from the Fake Store API.
- **repositories:** Stores enquiry information.
- **services:** Handles enquiries and email functionality.

## Enquiries

When a customer submits an enquiry, the details are saved in:

`server/data/enquiries.json`

You can view saved enquiries at:

http://localhost:4000/api/enquiries

By default, enquiries are logged in the backend console. To send emails, add your SMTP details to `server/.env` and set:

`EMAIL_MODE=smtp`

The enquiry viewing endpoint is intended only for local testing and should be protected before public deployment.

## Featured Products

The website displays five featured products by default.

You can change the selected products by updating `FEATURED_PRODUCT_IDS` in `server/.env`.

## Running Tests

Run the following command:

```bash
npm test
```

The backend tests use mock data, so you don't need an external API connection to run them.

## Notes

This project uses the Fake Store API for sample product data. It is intended as a demonstration project.

Before using it in production, security, database storage, email configuration and error logging should be improved.

For more details about project decisions, see `DECISIONS.md`.