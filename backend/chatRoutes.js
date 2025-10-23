// chatRoutes.js
const express = require('express');
const router = express.Router();
const { getGeminiResponse, testGeminiConnection } = require('./improvedGeminiService');

// POST /api/chat
router.post('/', async (req, res) => {
  try {
    const { message, context } = req.body;
    
    if (!message || !message.trim()) {
      return res.status(400).json({ 
        success: false, 
        error: 'Message is required' 
      });
    }

    const response = await getGeminiResponse(message, context || {});
    
    res.json({
      success: true,
      response: response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process chat message',
      message: 'Please try again later'
    });
  }
});

// GET /api/chat/health
router.get('/health', async (req, res) => {
  try {
    const geminiWorking = await testGeminiConnection();
    res.json({
      success: true,
      message: 'Chat API is healthy',
      geminiConnected: geminiWorking,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.json({
      success: true,
      message: 'Chat API is healthy (fallback mode)',
      geminiConnected: false,
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;
