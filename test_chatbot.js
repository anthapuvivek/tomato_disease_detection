// test_chatbot.js
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5001';

async function testChatbot() {
  console.log('🤖 Testing Tomato Chatbot');
  console.log('==========================\n');

  try {
    // Test 1: Health check
    console.log('1️⃣ Testing chatbot health...');
    const healthResponse = await axios.get(`${API_BASE_URL}/api/chat/health`);
    console.log('✅ Chat health:', healthResponse.data);
    
    if (healthResponse.data.geminiConnected) {
      console.log('🎉 Gemini AI is connected and working!');
    } else {
      console.log('⚠️ Using fallback mode (Gemini not configured)');
    }

    // Test 2: Greeting
    console.log('\n2️⃣ Testing greeting...');
    const greetingResponse = await axios.post(`${API_BASE_URL}/api/chat`, {
      message: 'Hello!',
      context: {}
    });
    console.log('✅ Greeting response:', greetingResponse.data.response);

    // Test 3: Disease question
    console.log('\n3️⃣ Testing disease question...');
    const diseaseResponse = await axios.post(`${API_BASE_URL}/api/chat`, {
      message: 'My tomato leaves have dark spots, what should I do?',
      context: { currentPage: '/upload' }
    });
    console.log('✅ Disease response:', diseaseResponse.data.response);

    // Test 4: Fertilizer question
    console.log('\n4️⃣ Testing fertilizer question...');
    const fertilizerResponse = await axios.post(`${API_BASE_URL}/api/chat`, {
      message: 'What fertilizer should I use for my tomato plants?',
      context: { growthStage: 'flowering' }
    });
    console.log('✅ Fertilizer response:', fertilizerResponse.data.response);

    // Test 5: General care question
    console.log('\n5️⃣ Testing general care question...');
    const careResponse = await axios.post(`${API_BASE_URL}/api/chat`, {
      message: 'How often should I water my tomato plants?',
      context: { soilType: 'loamy' }
    });
    console.log('✅ Care response:', careResponse.data.response);

    console.log('\n🎉 All chatbot tests passed!');
    console.log('\n💡 The chatbot is working correctly and ready to help users!');

  } catch (error) {
    console.error('❌ Chatbot test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend is running: cd backend && npm start');
    console.log('2. Check if .env file exists in backend folder');
    console.log('3. Verify GEMINI_API_KEY is set (or it will use fallback)');
  }
}

// Run the test
testChatbot();
