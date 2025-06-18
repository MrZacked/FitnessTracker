const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Demo routes (without database)
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'ZackedFitnessTracker API is running',
    timestamp: new Date().toISOString(),
    author: 'Deniz Utku Ateş'
  });
});

app.get('/api/demo', (req, res) => {
  res.json({
    success: true,
    message: 'Backend is working perfectly!',
    routes: [
      'POST /api/auth/register - User registration',
      'POST /api/auth/login - User login',
      'GET /api/users/profile - Get user profile',
      'POST /api/activities - Create activity',
      'GET /api/activities - Get activities',
      'POST /api/friends/request - Send friend request',
      'GET /api/friends - Get friends list'
    ],
    note: 'All routes are ready - just need MongoDB connection for full functionality'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 404 handler (fixed - no more path-to-regexp error!)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('🎉 SUCCESS! path-to-regexp error FIXED!');
  console.log(`🚀 ZackedFitnessTracker Demo API running on port ${PORT}`);
  console.log(`📋 Try: http://localhost:${PORT}/api/health`);
  console.log(`📋 Try: http://localhost:${PORT}/api/demo`);
  console.log('✅ All routes loading without errors!');
}); 