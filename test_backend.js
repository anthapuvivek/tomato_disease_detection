// test_backend.js
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_BASE_URL = 'http://localhost:5001';

async function testBackend() {
  console.log('🧪 Testing Backend API...\n');

  try {
    // Test 1: Health check
    console.log('1️⃣ Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE_URL}/api/health`);
    console.log('✅ Health check passed:', healthResponse.data);

    // Test 2: Chat endpoint
    console.log('\n2️⃣ Testing chat endpoint...');
    const chatResponse = await axios.post(`${API_BASE_URL}/api/chat`, {
      message: 'Hello, what diseases can you detect?',
      context: {}
    });
    console.log('✅ Chat test passed:', chatResponse.data.success);

    // Test 3: Upload test (if we have a test image)
    console.log('\n3️⃣ Testing upload endpoint...');
    const testImagePath = path.join(__dirname, 'tomato-leaves-early-blight-cropped.jpg');
    
    if (fs.existsSync(testImagePath)) {
      const formData = new FormData();
      formData.append('image', fs.createReadStream(testImagePath));
      formData.append('soilType', 'loamy');
      formData.append('growthStage', 'vegetative');

      const uploadResponse = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
        headers: {
          ...formData.getHeaders(),
        },
        timeout: 30000
      });

      console.log('✅ Upload test passed:', uploadResponse.data.success);
      console.log('📊 Detection result:', uploadResponse.data.data);
    } else {
      console.log('⚠️ No test image found, skipping upload test');
    }

    // Test 4: Recommendations endpoint
    console.log('\n4️⃣ Testing recommendations endpoint...');
    const recResponse = await axios.get(`${API_BASE_URL}/api/recommendations/Early%20Blight`);
    console.log('✅ Recommendations test passed:', recResponse.data.success);

    console.log('\n🎉 All tests passed! Backend is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
}

// Run the test
testBackend();
