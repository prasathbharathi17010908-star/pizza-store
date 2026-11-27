
require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./db');
const pizzasRouter = require('./routes/pizzas');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/pizzas', pizzasRouter);
app.use('/api/orders', ordersRouter);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Connect Database and Start Server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Pizza store running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Server startup failed:', err.message);
    process.exit(1);
  });
