const express = require('express');
const mongoose = require('mongoose');

const app = express();

console.log('Testing server.js components step by step...\n');

// Step 1: Basic Express app
console.log('1. Basic Express app...');
try {
  app.get('/test', (req, res) => res.json({ message: 'Basic works' }));
  console.log('✅ Basic Express app works');
} catch (error) {
  console.error('❌ Basic Express failed:', error.message);
  process.exit(1);
}

// Step 2: Add CORS
console.log('2. Adding CORS...');
try {
  const cors = require('cors');
  app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
  }));
  console.log('✅ CORS works');
} catch (error) {
  console.error('❌ CORS failed:', error.message);
  process.exit(1);
}

// Step 3: Add helmet
console.log('3. Adding helmet...');
try {
  const helmet = require('helmet');
  app.use(helmet());
  console.log('✅ Helmet works');
} catch (error) {
  console.error('❌ Helmet failed:', error.message);
  process.exit(1);
}

// Step 4: Add rate limiting
console.log('4. Adding rate limiting...');
try {
  const rateLimit = require('express-rate-limit');
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP, please try again later.'
  });
  app.use(limiter);
  console.log('✅ Rate limiting works');
} catch (error) {
  console.error('❌ Rate limiting failed:', error.message);
  process.exit(1);
}

// Step 5: Add body parsing
console.log('5. Adding body parsing...');
try {
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));
  console.log('✅ Body parsing works');
} catch (error) {
  console.error('❌ Body parsing failed:', error.message);
  process.exit(1);
}

// Step 6: Add routes one by one
console.log('6. Adding auth routes...');
try {
  const authRoutes = require('./routes/authRoutes');
  app.use('/api/auth', authRoutes);
  console.log('✅ Auth routes added');
} catch (error) {
  console.error('❌ Auth routes failed:', error.message);
  process.exit(1);
}

console.log('7. Adding user routes...');
try {
  const userRoutes = require('./routes/userRoutes');
  app.use('/api/users', userRoutes);
  console.log('✅ User routes added');
} catch (error) {
  console.error('❌ User routes failed:', error.message);
  process.exit(1);
}

console.log('8. Adding activity routes...');
try {
  const activityRoutes = require('./routes/activityRoutes');
  app.use('/api/activities', activityRoutes);
  console.log('✅ Activity routes added');
} catch (error) {
  console.error('❌ Activity routes failed:', error.message);
  process.exit(1);
}

console.log('9. Adding friend routes...');
try {
  const friendRoutes = require('./routes/friendRoutes');
  app.use('/api/friends', friendRoutes);
  console.log('✅ Friend routes added');
} catch (error) {
  console.error('❌ Friend routes failed:', error.message);
  process.exit(1);
}

// Step 7: Add health endpoint
console.log('10. Adding health endpoint...');
try {
  app.get('/api/health', (req, res) => {
    res.status(200).json({ 
      status: 'OK', 
      message: 'ZackedFitnessTracker API is running',
      timestamp: new Date().toISOString()
    });
  });
  console.log('✅ Health endpoint added');
} catch (error) {
  console.error('❌ Health endpoint failed:', error.message);
  process.exit(1);
}

// Step 8: Add error handlers
console.log('11. Adding error handlers...');
try {
  // Global error handler
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
      success: false,
      message: err.message || 'Internal Server Error'
    });
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: 'API endpoint not found'
    });
  });
  console.log('✅ Error handlers added');
} catch (error) {
  console.error('❌ Error handlers failed:', error.message);
  process.exit(1);
}

console.log('\n🎉 All components added successfully!');

// Step 9: Start server
console.log('12. Starting server...');
const PORT = 5003;
app.listen(PORT, () => {
  console.log(`🚀 Complete test server running on port ${PORT}`);
  console.log('✅ Server started successfully - no path-to-regexp errors!');
}); 