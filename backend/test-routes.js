const express = require('express');
const app = express();

app.use(express.json());

console.log('Testing individual route files...\n');

// Test auth routes
console.log('1. Testing auth routes...');
try {
  const authRoutes = require('./routes/authRoutes');
  app.use('/api/auth', authRoutes);
  console.log('✅ Auth routes loaded successfully');
} catch (error) {
  console.error('❌ Error loading auth routes:', error.message);
  process.exit(1);
}

// Test user routes
console.log('2. Testing user routes...');
try {
  const userRoutes = require('./routes/userRoutes');
  app.use('/api/users', userRoutes);
  console.log('✅ User routes loaded successfully');
} catch (error) {
  console.error('❌ Error loading user routes:', error.message);
  process.exit(1);
}

// Test activity routes
console.log('3. Testing activity routes...');
try {
  const activityRoutes = require('./routes/activityRoutes');
  app.use('/api/activities', activityRoutes);
  console.log('✅ Activity routes loaded successfully');
} catch (error) {
  console.error('❌ Error loading activity routes:', error.message);
  process.exit(1);
}

// Test friend routes
console.log('4. Testing friend routes...');
try {
  const friendRoutes = require('./routes/friendRoutes');
  app.use('/api/friends', friendRoutes);
  console.log('✅ Friend routes loaded successfully');
} catch (error) {
  console.error('❌ Error loading friend routes:', error.message);
  process.exit(1);
}

console.log('\n🎉 All routes loaded successfully!');

// Now test starting the server
const PORT = 5002;
app.listen(PORT, () => {
  console.log(`🚀 All routes test server running on port ${PORT}`);
  console.log('If you see this message, the routing error is not in the route files themselves.');
}); 