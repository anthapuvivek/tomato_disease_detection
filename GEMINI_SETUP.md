# 🤖 Gemini AI Chatbot Setup Guide

## Quick Setup (3 Steps)

### 1. Get Your Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated key (starts with `AIzaSy...`)

### 2. Configure the API Key
```bash
# Navigate to backend folder
cd backend

# Create .env file (if it doesn't exist)
copy env.example .env

# Edit .env file and replace the API key
# Change this line:
GEMINI_API_KEY=your_gemini_api_key_here
# To this:
GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Test the Chatbot
```bash
# Test the setup
node setup_gemini.js

# Test the chatbot
node test_chatbot.js
```

## 🎯 What the Chatbot Can Do

### Disease Help
- **"My tomato leaves have dark spots"** → Identifies Early Blight, suggests treatments
- **"What's wrong with my plant?"** → Asks for symptoms, provides diagnosis
- **"How to treat bacterial spot?"** → Gives organic and inorganic solutions

### Fertilizer Advice
- **"What fertilizer should I use?"** → Recommends based on growth stage
- **"Organic vs inorganic fertilizers"** → Explains differences and benefits
- **"How much NPK should I use?"** → Provides specific dosages

### Plant Care
- **"How often should I water?"** → Gives watering schedules
- **"When to prune tomatoes?"** → Explains pruning techniques
- **"Best soil for tomatoes?"** → Recommends soil types and amendments

## 🔧 Troubleshooting

### Issue: "Chatbot not responding"
**Solution:**
```bash
# Check if backend is running
curl http://localhost:5001/api/chat/health

# Should return: {"success": true, "geminiConnected": true/false}
```

### Issue: "API key not working"
**Solution:**
1. Verify key format: `AIzaSy...` (39 characters)
2. Check .env file is in `backend/` folder
3. Restart backend: `cd backend && npm start`

### Issue: "Fallback responses only"
**Solution:**
- This is normal if Gemini API key is not set
- The chatbot will still work with intelligent fallback responses
- To enable full Gemini features, add your API key

## 🚀 Advanced Features

### Context-Aware Responses
The chatbot considers:
- Current page (upload, result, history)
- User's soil type and growth stage
- Previous detection results
- Time of day and season

### Smart Fallbacks
If Gemini is unavailable, the chatbot provides:
- Disease identification help
- Fertilizer recommendations
- General plant care advice
- Encouraging and helpful responses

## 📱 Testing the Chatbot

### Manual Testing
1. Start the application
2. Click the chat icon (💬) in bottom-right
3. Try these questions:
   - "Hello!"
   - "My tomato has yellow leaves"
   - "What fertilizer should I use?"
   - "How to prevent diseases?"

### Automated Testing
```bash
# Test all chatbot features
node test_chatbot.js

# Test Gemini connection specifically
node setup_gemini.js
```

## 🎨 Customization

### Adding New Responses
Edit `backend/improvedGeminiService.js`:
```javascript
const fallbackResponses = {
  "your_key": "Your custom response here",
  // ... existing responses
};
```

### Modifying the System Prompt
In `backend/improvedGeminiService.js`, update the `systemPrompt` variable to change how Gemini responds.

## 🔒 Security Notes

- Never commit your `.env` file to version control
- Keep your API key secure and don't share it
- The API key is only used for chatbot responses
- No user data is sent to Google (only the chat messages)

## 📊 Monitoring

### Check Chatbot Health
```bash
curl http://localhost:5001/api/chat/health
```

**Response:**
```json
{
  "success": true,
  "message": "Chat API is healthy",
  "geminiConnected": true,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Logs
- Backend logs show chatbot requests
- Check console for "🤖" emoji messages
- Errors are logged with "❌" emoji

## 🎉 Success Indicators

✅ **Chatbot Working:**
- Chat icon appears in bottom-right
- Clicking opens chat window
- Messages send and receive responses
- Responses are helpful and relevant

✅ **Gemini Connected:**
- Health check shows `"geminiConnected": true`
- Responses are detailed and contextual
- No fallback messages in console

✅ **Fallback Mode:**
- Health check shows `"geminiConnected": false`
- Still provides helpful responses
- Uses local knowledge base

---

**Your tomato chatbot is ready to help users with plant care! 🌱🤖**
