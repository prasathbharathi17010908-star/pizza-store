const express = require('express');
const router = express.Router();
const Pizza = require('../models/Pizza');

// CREATE
router.post('/', async (req, res) => {
  try {
    const { name, description = '', price, category = 'veg', image_emoji = '🍕', available = true } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ error: 'name and price are required' });
    }
    const pizza = await Pizza.create({ name, description, price, category, image_emoji, available });
    res.status(201).json(pizza);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ all — optional ?available=true and ?category=veg filters
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.available !== undefined) filter.available = req.query.available === 'true';
    if (req.query.category) filter.category = req.query.category;
    const pizzas = await Pizza.find(filter).sort({ name: 1 });
    res.json(pizzas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ one
router.get('/:id', async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) return res.status(404).json({ error: 'Pizza not found' });
    res.json(pizza);
  } catch (err) {
    res.status(400).json({ error: 'Invalid pizza id' });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!pizza) return res.status(404).json({ error: 'Pizza not found' });
    res.json(pizza);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Pizza.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Pizza not found' });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: 'Invalid pizza id' });
  }
});

module.exports = router;
