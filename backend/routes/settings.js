const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Settings = require('../models/Settings');
const { auth, adminOnly } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, `upi-qr-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } });

router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({ storeName: "Monika's Creation" });
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/', auth, adminOnly, upload.single('upiQRCode'), async (req, res) => {
  try {
    const { upiId, storeName, storeDescription, contactEmail, contactPhone } = req.body;
    const updateData = { upiId, storeName, storeDescription, contactEmail, contactPhone, updatedAt: new Date() };

    if (req.file) {
      updateData.upiQRCode = `/uploads/${req.file.filename}`;
    }

    let settings = await Settings.findOneAndUpdate({}, updateData, { new: true, upsert: true });
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
