import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testModels() {
  console.log('🧪 Testing Gemini models with your API key...\n');
  
  // Check if API key is set
  if (!process.env.GEMINI_API_KEY) {
    console.error('❌ Error: GEMINI_API_KEY is not set in environment variables');
    console.log('Please set your Google Gemini API key in the .env file');
    return;
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  
  // List of models to test
  const modelsToTest = [
    "gemini-2.0-flash",
    "gemini-2.0-pro",
    "gemini-1.5-pro",
    "gemini-1.5-flash"
  ];
  
  const workingModels = [];
  
  for (const modelName of modelsToTest) {
    try {
      console.log(`🔄 Testing model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      // Test with a simple prompt
      const result = await model.generateContent("Say hello in one word");
      const response = await result.response;
      const text = response.text();
      
      console.log(`✅ SUCCESS: ${modelName} - Response: "${text.trim()}"`);
      workingModels.push(modelName);
    } catch (error) {
      console.log(`❌ FAILED: ${modelName} - Error: ${error.message}`);
    }
  }
  
  console.log('\n📊 RESULTS:');
  console.log('==========='); 
  
  if (workingModels.length > 0) {
    console.log(`✅ Working models: ${workingModels.join(', ')}`);
    console.log(`✨ Recommended model: ${workingModels[0]}`);
  } else {
    console.log('❌ No models are working with your API key');
    console.log('\nTroubleshooting steps:');
    console.log('1. Verify your API key is valid at https://aistudio.google.com/app/apikey');
    console.log('2. Check if your API key has quota');
    console.log('3. Ensure you have internet connectivity');
  }
}

// Run the test
testModels().catch(console.error);