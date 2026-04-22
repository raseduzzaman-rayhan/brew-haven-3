import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Routes
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import userRoutes from './routes/userRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI;
let isDbConnected = false;

if (MONGODB_URI && MONGODB_URI.startsWith('mongodb')) {
  mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000 // Give it 5 seconds to find a server
  })
    .then(() => {
      console.log('Connected to MongoDB Atlas');
      isDbConnected = true;
    })
    .catch(err => {
      console.error('MongoDB connection error:', err.message);
      if (err.message.includes('IP that isn\'t whitelisted')) {
        console.error('CRITICAL: Your IP is not whitelisted in MongoDB Atlas. Access will be denied.');
      }
    });
} else {
  console.warn('MONGODB_URI is not set. Database features will not work.');
}

// Global DB Check Middleware
app.use('/api', (req, res, next) => {
  if (!isDbConnected && req.path !== '/health') {
    return res.status(503).json({ 
      message: 'Database is currently unavailable. Please check your MongoDB Atlas IP Whitelist settings.',
      error: 'DB_CONNECTION_ERROR'
    });
  }
  next();
});

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: isDbConnected ? 'connected' : 'disconnected',
    mongodb: isDbConnected ? 'ok' : 'error_check_whitelist'
  });
});
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);

// Vite middleware for development
if (process.env.NODE_ENV !== 'production') {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
