# Slice House — Simple Pizza Store

A complete pizza ordering app: Node.js + Express backend, MongoDB database
(via Mongoose), a REST API, and a frontend to browse the menu, build a cart,
and place an order.

## Setup

Requires Node.js 18+ and a MongoDB instance — local or [Atlas](https://www.mongodb.com/cloud/atlas) (free tier).

```bash
cd pizza-store
npm install
cp .env.example .env
# edit .env and set MONGODB_URI

npm run seed     # populates the menu with 6 starter pizzas
npm start
```

Open **http://localhost:3000**.

## Project structure

```
pizza-store/
├── server.js             # Express app entry point
├── db.js                 # MongoDB connection (Mongoose)
├── seed.js                # populates starter menu items
├── models/
│   ├── Pizza.js           # menu item schema
│   └── Order.js           # order schema (embeds order items)
├── routes/
│   ├── pizzas.js           # menu CRUD API
│   └── orders.js            # order placement + status API
├── public/
│   └── index.html          # frontend: menu, cart, checkout
├── package.json
└── .env.example
```

## API reference

Base URL: `http://localhost:3000/api`

### Menu — `/api/pizzas`
- `GET /api/pizzas` — list menu items. Optional `?available=true` and `?category=veg|non-veg` filters.
- `GET /api/pizzas/:id` — fetch one item.
- `POST /api/pizzas` — add a menu item. Body: `{ name, description, price, category, image_emoji, available }`
- `PUT /api/pizzas/:id` — update a menu item (e.g. mark unavailable, change price).
- `DELETE /api/pizzas/:id` — remove a menu item.

### Orders — `/api/orders`
- `POST /api/orders` — place an order. Body:
  ```json
  {
    "customer_name": "Asha",
    "phone": "9876543210",
    "address": "12 MG Road",
    "items": [
      { "pizza_id": "<id>", "quantity": 2, "size": "large" }
    ]
  }
  ```
  Prices are looked up and calculated **server-side** from the current menu
  and size multiplier — the client never dictates the price, which prevents
  a tampered request from placing a cheaper order.
- `GET /api/orders` — list all orders, newest first. Optional `?status=` filter.
- `GET /api/orders/:id` — fetch one order.
- `PUT /api/orders/:id/status` — update status. Body: `{ "status": "preparing" }`.
  Allowed values: `placed`, `preparing`, `out_for_delivery`, `delivered`, `cancelled`.
- `DELETE /api/orders/:id` — remove an order record.

### `GET /api/health`
Basic health check.

## Pricing logic

- Each pizza has a base price (medium size).
- Size multipliers: small ×0.8, medium ×1.0, large ×1.3 (defined in `routes/orders.js`).
- Order total = sum of (unit price × quantity) across all items, calculated
  server-side from the database, not from what the browser sends.

## Notes

- This is intentionally simple — no login/auth, no payment gateway, no
  admin UI (menu management is via the API directly, e.g. with curl or
  Postman). Ask if you'd like any of those added.
- `npm run seed` clears and repopulates the `pizzas` collection with 6
  starter items — safe to re-run any time you want to reset the menu.
