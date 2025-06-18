const express = require('express');
const app = express();

// Test basic routes first
app.get('/test', (req, res) => {
  res.json({ message: 'Basic route works' });
});

// Test the validation imports
console.log('Testing validation imports...');
try {
  const validation = require('./utils/validation');
  console.log('✅ Validation imported successfully');
  console.log('Validation structure:', Object.keys(validation));
  console.log('paramValidation.mongoId type:', typeof validation.paramValidation.mongoId);
  console.log('paramValidation.mongoId length:', validation.paramValidation.mongoId?.length);
} catch (error) {
  console.error('❌ Error importing validation:', error.message);
}

// Test specific route patterns
console.log('\nTesting route patterns...');
try {
  app.get('/users/:userId', (req, res) => res.json({ success: true }));
  console.log('✅ Basic parameterized route works');
} catch (error) {
  console.error('❌ Error with basic parameterized route:', error.message);
}

// Test with validation middleware
try {
  const { paramValidation } = require('./utils/validation');
  console.log('Testing with validation middleware...');
  
  // Test each validation separately
  paramValidation.mongoId.forEach((middleware, index) => {
    console.log(`Middleware ${index}:`, typeof middleware);
  });
  
  app.get('/test-validation/:id', ...paramValidation.mongoId, (req, res) => {
    res.json({ success: true });
  });
  console.log('✅ Validation middleware route works');
} catch (error) {
  console.error('❌ Error with validation middleware:', error.message);
  console.error('Full error:', error);
}

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`\n🚀 Test server running on port ${PORT}`);
}); 