// setup_gemini.js
const fs = require('fs');
const path = require('path');
const { testGeminiConnection } = require('./backend/improvedGeminiService');

async function setupGemini() {
  console.log('🤖 Gemini AI Chatbot Setup');
  console.log('==========================\n');

  // Check if .env file exists
  const envPath = path.join(__dirname, 'backend', '.env');
  const envExamplePath = path.join(__dirname, 'backend', 'env.example');

  if (!fs.existsSync(envPath)) {
    console.log('📝 Creating .env file...');
    
    if (fs.existsSync(envExamplePath)) {
      // Copy from example
      const envContent = fs.readFileSync(envExamplePath, 'utf8');
      fs.writeFileSync(envPath, envContent);
      console.log('✅ .env file created from template');
    } else {
      // Create basic .env
      const basicEnv = `# MongoDB Configuration
MONGO_URI=mongodb://127.0.0.1:27017/tomato_disease_db?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.8

# Gemini AI API Key - Replace with your actual API key
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=5001
NODE_ENV=development`;
      
      fs.writeFileSync(envPath, basicEnv);
      console.log('✅ Basic .env file created');
    }
  } else {
    console.log('✅ .env file already exists');
  }

  // Check current API key
  require('dotenv').config({ path: envPath });
  const currentKey = process.env.GEMINI_API_KEY;

  console.log('\n🔑 Current API Key Status:');
  if (!currentKey || currentKey === 'your_gemini_api_key_here') {
    console.log('❌ No valid API key found');
    console.log('\n📋 To get your Gemini API key:');
    console.log('1. Go to: https://makersuite.google.com/app/apikey');
    console.log('2. Sign in with your Google account');
    console.log('3. Click "Create API Key"');
    console.log('4. Copy the generated key');
    console.log('5. Replace "your_gemini_api_key_here" in backend/.env with your actual key');
    console.log('\n💡 Example:');
    console.log('GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');
  } else {
    console.log('✅ API key is configured');
    
    // Test the connection
    console.log('\n🧪 Testing Gemini connection...');
    try {
      const isWorking = await testGeminiConnection();
      if (isWorking) {
        console.log('🎉 Gemini AI is working perfectly!');
        console.log('🤖 Your chatbot is ready to use!');
      } else {
        console.log('⚠️ Gemini connection failed');
        console.log('🔧 The chatbot will use fallback responses');
      }
    } catch (error) {
      console.log('❌ Error testing Gemini:', error.message);
      console.log('🔧 The chatbot will use fallback responses');
    }
  }

  console.log('\n📚 Chatbot Features:');
  console.log('• Disease identification and treatment advice');
  console.log('• Organic and inorganic fertilizer recommendations');
  console.log('• Plant care tips and growth stage guidance');
  console.log('• Soil management advice');
  console.log('• Fallback responses when Gemini is unavailable');

  console.log('\n🚀 Next Steps:');
  console.log('1. Update your API key in backend/.env if needed');
  console.log('2. Start the backend: cd backend && npm start');
  console.log('3. Start the frontend: cd frontend && npm start');
  console.log('4. Test the chatbot by clicking the chat icon');

  console.log('\n✨ Setup complete!');
}

// Run setup
setupGemini().catch(console.error);
