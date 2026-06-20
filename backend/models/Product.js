const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, default: 0 },
  category: { type: String, required: true },
  images: [{ type: String }],
  quantity: { type: Number, required: true, default: 0 },
  featured: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  soldCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
