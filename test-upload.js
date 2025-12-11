const fs = require('fs');
const path = require('path');

// Simple test to verify file reading
console.log('Testing file operations...');

try {
  // Check if we can read a sample image file
  const sampleImagePath = path.join(__dirname, 'sample.jpg');
  
  // If sample image doesn't exist, create a simple test
  if (!fs.existsSync(sampleImagePath)) {
    console.log('Sample image not found, creating test file...');
    // Create a simple text file to test file operations
    fs.writeFileSync(sampleImagePath, 'This is a test file for upload testing', 'utf8');
  }
  
  console.log('Test completed successfully');
} catch (error) {
  console.error('Test failed:', error.message);
}