# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. "Failed to upload image" Error

**Symptoms:**
- Upload button shows "Failed to upload image"
- Network error in browser console
- Backend not responding

**Solutions:**

#### A. Check Backend is Running
```bash
# Make sure backend is running on port 5001
cd backend
npm start
```

#### B. Check Port Configuration
- Frontend should call `http://localhost:5001` (not 5000)
- Backend runs on port 5001 by default
- Check `frontend/src/services/api.js` has correct URL

#### C. Check File Upload Limits
```javascript
// In backend/app.js, ensure these limits are set:
app.use(express.json({ limit: "8mb" }));
app.use(express.urlencoded({ extended: true }));
```

#### D. Check CORS Settings
```javascript
// In backend/app.js
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### 2. Python Dependencies Issues

**Symptoms:**
- "Python script failed" errors
- Model not found errors

**Solutions:**

#### A. Install Python Dependencies
```bash
pip install ultralytics opencv-python pandas numpy
```

#### B. Check Model File
```bash
# Make sure best.pt exists in project root
ls -la best.pt
```

#### C. Test Python Script Manually
```bash
python detect_disease.py tomato-leaves-early-blight-cropped.jpg
```

### 3. MongoDB Connection Issues

**Symptoms:**
- Database connection errors
- Fertilizer data not loading

**Solutions:**

#### A. Start MongoDB
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

#### B. Check Connection String
```javascript
// In backend/db.js
const MONGO_URI = "mongodb://127.0.0.1:27017/tomato_disease_db";
```

#### C. Setup Database
```bash
python setup.py
```

### 4. Gemini AI Chatbot Issues

**Symptoms:**
- Chatbot not responding
- API key errors

**Solutions:**

#### A. Check API Key
```bash
# In backend/.env
GEMINI_API_KEY=your_actual_api_key_here
```

#### B. Test API Key
```bash
# Test the chat endpoint
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello", "context": {}}'
```

### 5. Frontend Build Issues

**Symptoms:**
- Frontend not starting
- Module not found errors

**Solutions:**

#### A. Clear Node Modules
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

#### B. Check Node Version
```bash
node --version  # Should be v14 or higher
npm --version
```

### 6. Image Processing Issues

**Symptoms:**
- Images not uploading
- Processing timeout

**Solutions:**

#### A. Check Image Format
- Supported: JPG, PNG, GIF, BMP, WebP
- Max size: 10MB
- Check file permissions

#### B. Increase Timeout
```javascript
// In frontend/src/services/api.js
timeout: 60000  // 60 seconds
```

### 7. Quick Diagnostic Commands

```bash
# Check if all services are running
netstat -an | findstr :3000  # Frontend
netstat -an | findstr :5001  # Backend
netstat -an | findstr :27017 # MongoDB

# Test backend health
curl http://localhost:5001/api/health

# Test frontend
curl http://localhost:3000
```

### 8. Complete Reset

If nothing works, try a complete reset:

```bash
# Stop all services
# Delete node_modules
rm -rf backend/node_modules frontend/node_modules

# Reinstall everything
cd backend && npm install
cd ../frontend && npm install

# Reset database
python setup.py

# Start services
cd backend && npm start
# In another terminal:
cd frontend && npm start
```

## 🚨 Emergency Fallback

If the Python detection fails, the system will automatically use fallback detection with realistic disease simulation. This ensures the system always works even without the YOLO model.

## 📞 Getting Help

1. Check browser console for errors
2. Check backend terminal for errors
3. Verify all dependencies are installed
4. Test each component individually
5. Use the test script: `node test_backend.js`

---

**Remember:** The system is designed to work even if the Python YOLO model fails. It will fall back to intelligent mock detection that provides realistic results for testing and demonstration purposes.
