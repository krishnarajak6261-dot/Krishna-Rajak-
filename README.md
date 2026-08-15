# Shoppme — Full Source Code

This is a complete Next.js starter for the Shoppme ecommerce concept.

## Included
- Responsive Shoppme storefront
- Search and category filtering
- Shopping assistant
- Need + budget recommendation API
- Product catalogue
- Cart counter
- PostgreSQL production schema
- API route structure
- SEO metadata
- Environment variable template

## Run locally

Install Node.js 20.9+.

```bash
npm install
npm run dev
```

Open:
http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Database

Create a PostgreSQL database and run:

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

Then put DATABASE_URL in `.env.local`.

## Payments

For real Indian ecommerce payments, connect Razorpay on the server:
1. Create the order on the server.
2. Open checkout on the client.
3. Verify the payment signature on the server.
4. Process webhooks for payment/order status.

Never expose RAZORPAY_KEY_SECRET or database credentials in browser code.

## What still needs business configuration before accepting real orders

- Real product catalogue and inventory
- Product image storage/CDN
- User authentication and password reset
- Address management
- Razorpay live credentials and webhook endpoint
- Order creation and stock locking
- Shipping/courier integration
- Refund/cancellation rules
- Admin dashboard
- Email/SMS/WhatsApp notifications
- Legal pages: Terms, Privacy, Refund, Shipping
- Analytics, logging, rate limiting and backups

The recommendation engine in this starter is deterministic and local. It can later be replaced with a more advanced ML/AI ranking service using purchase history, ratings, availability, preferences and repeat-purchase behavior.
