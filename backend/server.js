require('dotenv').config();
process.on('unhandledRejection', (err) => console.log('Unhandled:', err?.message));
process.on('uncaughtException', (err) => console.log('Uncaught:', err?.message));

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { 
  cors: { 
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  } 
});
app.set('io', io);

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/settings', require('./routes/settings'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running' });
});

// Socket.IO
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => console.log('Client disconnected:', socket.id));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => console.log(`Backend server running on port ${PORT}`));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('MongoDB connected successfully');
    // Create admin if not exists
    const User = require('./models/User');
    return User.findOne({ role: 'admin' }).then(admin => {
      if (!admin) {
        return User.create({
          name: 'Admin',
          email: 'admin@monikas.com',
          password: 'admin123',
          phone: '9999999999',
          address: 'Admin Office',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          role: 'admin'
        }).then(() => console.log('Admin created: admin@monikas.com / admin123'));
      }
    });
  })
  .catch(err => console.log('MongoDB:', err.message));
