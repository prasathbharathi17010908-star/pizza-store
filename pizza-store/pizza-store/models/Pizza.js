const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, default: '' },
  price:       { type: Number, required: true },       // base price (medium size)
  category:    { type: String, enum: ['veg', 'non-veg'], default: 'veg' },
  image_emoji: { type: String, default: '🍕' },          // simple stand-in for a photo
  available:   { type: Boolean, default: true }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Pizza', pizzaSchema);
