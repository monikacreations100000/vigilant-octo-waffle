# Monika's Creation - E-commerce Platform

A full-stack e-commerce website built with MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### Customer Features
- User registration with phone number and address (no verification required)
- Browse products by categories
- Search and filter products
- Add products to cart
- Checkout with UPI payment
- Upload payment screenshot
- Track order status
- Real-time notifications

### Admin Features
- Dashboard with sales analytics
- Product management (add/edit/delete with multiple images up to 50MB)
- Order management with status updates
- UPI QR code upload for payments
- Send notifications to all users
- Store settings management

## Tech Stack

**Frontend:**
- React 18
- React Router
- Axios
- Framer Motion (animations)
- Socket.io Client
- React Hot Toast
- React Icons

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.io (real-time notifications)
- JWT Authentication
- Multer (file uploads)
- Bcrypt (password hashing)

## Project Structure

```
monikas-creation/
├── backend/          # Express.js API server
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API routes
│   ├── middleware/   # Auth middleware
│   ├── uploads/      # Uploaded files
│   ├── server.js     # Entry point
│   └── .env          # Environment variables
├── frontend/         # React application
│   ├── src/
│   │   ├── api/          # API client
│   │   ├── components/   # Reusable components
│   │   ├── context/      # React context providers
│   │   ├── pages/        # Page components
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   └── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Step 1: Clone and Install Dependencies

```bash
# Install all dependencies (backend + frontend)
npm run install-all

# Or install manually:
cd backend && npm install
cd ../frontend && npm install
```

### Step 2: Configure Environment Variables

Edit `backend/.env` file:

```env
MONGO_URI=mongodb+srv://your_username:your_password@cluster0.ofrkida.mongodb.net/?appName=Cluster0
JWT_SECRET=your_secret_key_here
PORT=5000
```

**Important:** Add your server IP to MongoDB Atlas whitelist:
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (0.0.0.0/0) for development

### Step 3: Run the Application

**Development Mode (both frontend and backend):**
```bash
npm run dev
```

**Or run separately:**

Terminal 1 (Backend):
```bash
npm run backend
```

Terminal 2 (Frontend):
```bash
npm run frontend
```

### Step 4: Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/api/health

## Default Admin Account

After first run, an admin account is automatically created:
- **Email:** admin@monikas.com
- **Password:** admin123

**Change this immediately after first login!**

## Building for Production

```bash
# Build frontend
npm run build

# The built files will be in frontend/dist/
# Serve with any static server or integrate with backend
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my` - Get user orders
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

### Notifications
- `GET /api/notifications` - Get notifications
- `POST /api/notifications` - Create notification (admin)
- `PUT /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification (admin)

### Settings
- `GET /api/settings` - Get store settings
- `PUT /api/settings` - Update settings (admin)

## Features in Detail

### Image Upload
- Max file size: 50MB per image
- Multiple images per product
- Supported formats: JPG, PNG, GIF, WebP

### UPI Payment
- Admin uploads UPI QR code in settings
- Customers scan QR and upload payment screenshot
- Admin verifies payment in orders section

### Real-time Notifications
- New order alerts
- Product updates
- Promotional messages
- Socket.io for instant delivery

### Security
- JWT token authentication
- Password hashing with bcrypt
- Protected admin routes
- CORS enabled

## Troubleshooting

### MongoDB Connection Error
- Check if your IP is whitelisted in MongoDB Atlas
- Verify MONGO_URI in backend/.env
- Ensure MongoDB cluster is active

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Change port in frontend/vite.config.js

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## License

ISC

## Support

For issues or questions, contact the development team.

---

**Made with ❤️ for Monika's Creation**
"# vigilant-octo-waffle" 
