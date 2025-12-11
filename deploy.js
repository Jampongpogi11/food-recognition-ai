const fs = require('fs');
const path = require('path');

console.log('Preparing project for deployment...');

// Check if required files exist
const requiredFiles = [
  'backend/server.js',
  'backend/vercel.json',
  'backend/package.json',
  'backend/api/index.js',
  'frontend/package.json',
  'frontend/src/App.jsx',
  'frontend/vite.config.js'
];

console.log('\nChecking required files:');
let allFilesExist = true;
requiredFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    console.log(`✓ ${file} exists`);
  } else {
    console.log(`✗ ${file} is missing`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.log('\n❌ Some required files are missing. Please check your project structure.');
  process.exit(1);
}

// Check backend dependencies
const backendPackagePath = path.join(__dirname, 'backend', 'package.json');
if (fs.existsSync(backendPackagePath)) {
  const packageJson = JSON.parse(fs.readFileSync(backendPackagePath, 'utf8'));
  console.log('\nBackend dependencies:');
  Object.keys(packageJson.dependencies || {}).forEach(dep => {
    console.log(`  - ${dep}: ${packageJson.dependencies[dep]}`);
  });
}

// Check if .env file exists in backend
const backendEnvPath = path.join(__dirname, 'backend', '.env');
if (fs.existsSync(backendEnvPath)) {
  const envContent = fs.readFileSync(backendEnvPath, 'utf8');
  if (envContent.includes('AIzaSyD_pEEymTB4pI3unp1Mz1O8EW6KitwWzEE')) {
    console.log('\n⚠️  Warning: Your backend/.env file contains a sample API key.');
    console.log('   Please update it with your actual Google Gemini API key from https://aistudio.google.com/app/apikey');
  } else if (envContent.includes('GEMINI_API_KEY=')) {
    console.log('\n✓ Backend .env file appears to have an API key');
  } else {
    console.log('\n⚠️  Warning: backend/.env file does not contain a GEMINI_API_KEY variable');
  }
} else {
  console.log('\n⚠️  Warning: backend/.env file not found. Please create one with your Google Gemini API key');
}

console.log('\n✅ Project is ready for deployment!');
console.log('\nNext steps:');
console.log('1. Install Vercel CLI: npm install -g vercel');
console.log('2. Login to Vercel: vercel login');
console.log('3. Initialize Git: git init && git add . && git commit -m "Initial commit"');
console.log('4. Deploy: vercel');
console.log('5. Add environment variables when prompted (especially your real GEMINI_API_KEY)');
console.log('6. Deploy to production: vercel --prod');

console.log('\nFor detailed instructions, see DEPLOYMENT_INSTRUCTIONS.md');