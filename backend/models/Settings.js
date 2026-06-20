const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  upiQRCode: { type: String, default: '' },
  upiId: { type: String, default: '' },
  storeName: { type: String, default: "Monika's Creation" },
  storeDescription: { type: String, default: '' },
  contactEmail: { type: String, default: '' },
  contactPhone: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Settings', settingsSchema);
