import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Import routes
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import adminRequestRoutes from './routes/adminRequestRoutes.js';
import donorRoutes from './routes/donorRoutes.js';
import noticeRoutes from './routes/noticeRoutes.js';
import formRoutes from './routes/formRoutes.js';
import adminNoticeRoutes from './routes/adminNoticeRoutes.js';
import adminFormRoutes from './routes/adminFormRoutes.js';
import adminDonorRoutes from './routes/adminDonorRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(limiter);
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mmmut_nss_blood_camp')
  .then(() => {
    console.log('Connected to MongoDB');
    initializeDatabase();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });

// Initialize database with Super Admin
async function initializeDatabase() {
  try {
    const { Admin } = await import('./models/Admin.js');
    const bcrypt = await import('bcryptjs');

    // Check if Super Admin exists
    const superAdmin = await Admin.findOne({ role: 'main' });
    
    if (!superAdmin) {
      const hashedPassword = await bcrypt.default.hash('admin123', 12);
      
      await Admin.create({
        name: 'Super Admin',
        email: 'superadmin@mmmut.ac.in',
        password: hashedPassword,
        role: 'main'
      });
      
      console.log('Super Admin created: superadmin@mmmut.ac.in / admin123');
    }
  } catch (error) {
    console.error('Database initialization error:', error);
  }
}

// Routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin-requests', adminRequestRoutes);
app.use('/api/donors', donorRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/forms', formRoutes);
app.use('/api/admin/notices', adminNoticeRoutes);
app.use('/api/admin/forms', adminFormRoutes);
app.use('/api/admin/donors', adminDonorRoutes);

// Serve uploaded files
app.use('/uploads', express.static('server/uploads'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});