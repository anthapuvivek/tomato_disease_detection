// test_upload.js
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_BASE_URL = 'http://localhost:5001';

async function testUpload() {
  console.log('🧪 Testing Image Upload');
  console.log('========================\n');

  try {
    // Test 1: Health check
    console.log('1️⃣ Testing backend health...');
    const healthResponse = await axios.get(`${API_BASE_URL}/api/health`);
    console.log('✅ Backend health:', healthResponse.data);

    // Test 2: Test upload endpoint
    console.log('\n2️⃣ Testing upload endpoint...');
    const testImagePath = path.join(__dirname, 'tomato-leaves-early-blight-cropped.jpg');
    
    if (fs.existsSync(testImagePath)) {
      const formData = new FormData();
      formData.append('image', fs.createReadStream(testImagePath));
      formData.append('soilType', 'loamy');
      formData.append('growthStage', 'vegetative');

      const testResponse = await axios.post(`${API_BASE_URL}/api/test-upload`, formData, {
        headers: {
          ...formData.getHeaders(),
        },
        timeout: 30000
      });

      console.log('✅ Test upload successful:', testResponse.data);
    } else {
      console.log('⚠️ No test image found, skipping upload test');
    }

    // Test 3: Main upload endpoint
    console.log('\n3️⃣ Testing main upload endpoint...');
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

      console.log('✅ Main upload successful:', uploadResponse.data.success);
      console.log('🔍 Detection result:', uploadResponse.data.data?.disease);
    } else {
      console.log('⚠️ No test image found, skipping main upload test');
    }

    console.log('\n🎉 Upload tests completed!');

  } catch (error) {
    console.error('❌ Upload test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
    
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend is running: cd backend && npm start');
    console.log('2. Check if uploads folder exists in backend directory');
    console.log('3. Verify file permissions for uploads folder');
    console.log('4. Check if test image exists in project root');
  }
}

// Run the test
testUpload();
