const fs = require('fs');
const path = require('path');

console.log('Checking Vercel deployment readiness...');

// Check if required files exist
const requiredFiles = [
  'backend/server.js',
  'backend/vercel.json',
  'backend/package.json',
  'backend/api/index.js'
];

console.log('\nChecking required files:');
requiredFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    console.log(`✓ ${file} exists`);
  } else {
    console.log(`✗ ${file} is missing`);
  }
});

// Check backend package.json
const backendPackagePath = path.join(__dirname, 'backend', 'package.json');
if (fs.existsSync(backendPackagePath)) {
  const packageJson = JSON.parse(fs.readFileSync(backendPackagePath, 'utf8'));
  console.log('\nBackend dependencies:');
  Object.keys(packageJson.dependencies || {}).forEach(dep => {
    console.log(`  - ${dep}: ${packageJson.dependencies[dep]}`);
  });
}

// Check vercel.json configuration
const vercelConfigPath = path.join(__dirname, 'backend', 'vercel.json');
if (fs.existsSync(vercelConfigPath)) {
  const vercelConfig = JSON.parse(fs.readFileSync(vercelConfigPath, 'utf8'));
  console.log('\nVercel configuration:');
  console.log(`  Version: ${vercelConfig.version}`);
  console.log(`  Builds: ${vercelConfig.builds ? vercelConfig.builds.length : 0}`);
  console.log(`  Routes: ${vercelConfig.routes ? vercelConfig.routes.length : 0}`);
}

console.log('\nDeployment check completed.');