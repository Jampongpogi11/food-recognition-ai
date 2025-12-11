import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testGeminiModel() {
  console.log('Testing Gemini model availability...');
  
  // Check if API key is set
  if (!process.env.GEMINI_API_KEY) {
    console.error('Error: GEMINI_API_KEY is not set in environment variables');
    console.log('Please set your Google Gemini API key in the .env file');
    return;
  }

  try {
    // Initialize Google Gemini AI
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Test with the updated model
    console.log('Initializing model: gemini-2.0-flash');
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    
    // Test prompt
    const prompt = "Say hello world";
    
    console.log('Sending test request...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('Success! Model response:');
    console.log(text);
    
  } catch (error) {
    console.error('Error testing Gemini model:', error.message);
    
    // Provide troubleshooting suggestions
    if (error.message.includes('404')) {
      console.log('\nTroubleshooting suggestions:');
      console.log('1. The model name might still be incorrect');
      console.log('2. Try using "gemini-1.5-pro" instead');
      console.log('3. Check if your API key has access to the Gemini models');
      console.log('4. Verify your API key is valid and properly configured');
    }
  }
}

// Also test alternative models if the primary one fails
async function testAlternativeModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const modelsToTest = ["gemini-1.5-pro", "gemini-2.0-pro"];
  
  for (const modelName of modelsToTest) {
    try {
      console.log(`\nTesting alternative model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("Say hello");
      const response = await result.response;
      const text = response.text();
      console.log(`Success with ${modelName}:`, text.substring(0, 50) + '...');
      return modelName; // Return the first working model
    } catch (error) {
      console.log(`Failed with ${modelName}:`, error.message);
    }
  }
  
  return null;
}

// Run the tests
testGeminiModel().then(async () => {
  console.log('\nTesting alternative models...');
  const workingModel = await testAlternativeModels();
  if (workingModel) {
    console.log(`\nRecommendation: Use ${workingModel} in your application`);
  } else {
    console.log('\nNo alternative models worked. Please check your API key and network connection.');
  }
});