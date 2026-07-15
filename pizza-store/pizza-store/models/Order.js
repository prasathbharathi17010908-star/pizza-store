const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  pizza:    { type: mongoose.Schema.Types.ObjectId, ref: 'Pizza', required: true },
  name:     { type: String, required: true },   // snapshot of pizza name at order time
  price:    { type: Number, required: true },   // snapshot of price at order time
  quantity: { type: Number, required: true, min: 1 },
  size:     { type: String, enum: ['small', 'medium', 'large'], default: 'medium' }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  customer_name:  { type: String, required: true },
  phone:          { type: String, required: true },
  address:        { type: String, required: true },
  items:          { type: [orderItemSchema], required: true, validate: v => v.length > 0 },
  total_amount:   { type: Number, required: true },
  status:         { type: String, enum: ['placed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'], default: 'placed' }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Order', orderSchema);
