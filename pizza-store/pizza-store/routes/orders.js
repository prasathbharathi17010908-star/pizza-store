const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Pizza = require('../models/Pizza');

const SIZE_MULTIPLIER = { small: 0.8, medium: 1, large: 1.3 };

// CREATE — client sends { customer_name, phone, address, items: [{ pizza_id, quantity, size }] }
// Prices are looked up and calculated server-side, never trusted from the client.
router.post('/', async (req, res) => {
  try {
    const { customer_name, phone, address, items } = req.body;

    if (!customer_name || !phone || !address) {
      return res.status(400).json({ error: 'customer_name, phone, and address are required' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items must be a non-empty array' });
    }

    const orderItems = [];
    let total_amount = 0;

    for (const item of items) {
      const pizza = await Pizza.findById(item.pizza_id);
      if (!pizza) return res.status(400).json({ error: `Pizza not found: ${item.pizza_id}` });
      if (!pizza.available) return res.status(400).json({ error: `${pizza.name} is currently unavailable` });

      const size = SIZE_MULTIPLIER[item.size] ? item.size : 'medium';
      const quantity = Math.max(1, parseInt(item.quantity) || 1);
      const unitPrice = Math.round(pizza.price * SIZE_MULTIPLIER[size] * 100) / 100;

      orderItems.push({ pizza: pizza._id, name: pizza.name, price: unitPrice, quantity, size });
      total_amount += unitPrice * quantity;
    }

    total_amount = Math.round(total_amount * 100) / 100;

    const order = await Order.create({
      customer_name, phone, address, items: orderItems, total_amount
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ all — optional ?status=placed filter
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const orders = await Order.find(filter).sort({ created_at: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ one
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: 'Invalid order id' });
  }
});

// UPDATE status
router.put('/:id/status', async (req, res) => {
  const allowed = ['placed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];
  const { status } = req.body;
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${allowed.join(', ')}` });
  }
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE (cancel/remove an order record)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Order not found' });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: 'Invalid order id' });
  }
});

module.exports = router;
