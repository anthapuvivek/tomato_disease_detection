# 📮 Postman Testing Guide

## Testing the Upload API from Postman

### **Method 1: Full File Upload Test (Recommended)**

#### **Step 1: Setup Request**
- **Method**: `POST`
- **URL**: `http://localhost:5001/api/upload`
- **Headers**: Don't set Content-Type manually (Postman will set it automatically)

#### **Step 2: Body Configuration**
1. Go to **Body** tab
2. Select **form-data** (not raw or x-www-form-urlencoded)
3. Add these fields:

| Key | Type | Value |
|-----|------|-------|
| `image` | File | Select an image file |
| `soilType` | Text | `loamy` |
| `growthStage` | Text | `vegetative` |

#### **Step 3: Send Request**
- Click **Send**
- You should get a response like:
```json
{
  "success": true,
  "data": {
    "disease": "Early Blight",
    "confidence": 0.85,
    "soilType": "loamy",
    "growthStage": "vegetative",
    "recommendations": [...]
  },
  "file": {
    "path": "/uploads/1234567890_image.jpg",
    "filename": "1234567890_image.jpg"
  }
}
```

### **Method 2: Test Upload Endpoint (Simpler)**

#### **Step 1: Setup Request**
- **Method**: `POST`
- **URL**: `http://localhost:5001/api/test-upload`
- **Headers**: Don't set Content-Type manually

#### **Step 2: Body Configuration**
1. Go to **Body** tab
2. Select **form-data**
3. Add these fields:

| Key | Type | Value |
|-----|------|-------|
| `image` | File | Select an image file |
| `soilType` | Text | `loamy` |
| `growthStage` | Text | `vegetative` |

#### **Step 3: Expected Response**
```json
{
  "success": true,
  "message": "Test upload successful",
  "file": "1234567890_image.jpg",
  "body": {
    "soilType": "loamy",
    "growthStage": "vegetative"
  }
}
```

## 🚨 Common Postman Issues

### **Issue: "Unexpected field" error**
**Solution:**
- Make sure you're using **form-data** in Body tab
- Don't set Content-Type header manually
- Check that field names match exactly: `image`, `soilType`, `growthStage`

### **Issue: "No file uploaded" error**
**Solution:**
- Make sure you select **File** type for the `image` field
- Don't use **Text** type for the image field
- Actually select a file from your computer

### **Issue: "File too large" error**
**Solution:**
- Use an image smaller than 10MB
- Compress the image if needed
- Try with a smaller test image

### **Issue: "Only image files are allowed" error**
**Solution:**
- Make sure you're uploading JPG, PNG, GIF, BMP, or WebP
- Check the file extension
- Try with a different image file

## 🧪 Alternative: JSON Test Endpoint

If you want to test without file upload, I can create a JSON endpoint for testing the disease detection logic.

### **Create JSON Test Endpoint**
```javascript
// Add this to your backend/app.js
app.post("/api/test-disease", (req, res) => {
  try {
    const { disease, soilType, growthStage } = req.body;
    
    // Import disease detection service
    const diseaseDetectionService = require('./simpleDiseaseDetection');
    
    // Simulate detection result
    const detectionResult = {
      disease: disease || 'Early Blight',
      confidence: 0.85,
      soilType: soilType || 'loamy',
      growthStage: growthStage || 'vegetative',
      recommendations: diseaseDetectionService.getDiseaseRecommendations(disease || 'Early Blight', { soilType, growthStage }),
      detectionMethod: 'test'
    };
    
    res.json({ 
      success: true, 
      data: detectionResult
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: 'Test failed',
      message: error.message 
    });
  }
});
```

### **Test JSON Endpoint from Postman**
- **Method**: `POST`
- **URL**: `http://localhost:5001/api/test-disease`
- **Headers**: `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "disease": "Early Blight",
  "soilType": "loamy",
  "growthStage": "vegetative"
}
```

## 📊 Expected Responses

### **Successful Upload Response:**
```json
{
  "success": true,
  "data": {
    "disease": "Early Blight",
    "confidence": 0.85,
    "soilType": "loamy",
    "growthStage": "vegetative",
    "recommendations": [
      {
        "name": "Copper Fungicide",
        "type": "inorganic",
        "dosage": "10-15g per plant",
        "application": "Spray on affected leaves every 7-10 days",
        "frequency": "Every 7-10 days",
        "benefits": "Controls fungal infections effectively"
      }
    ],
    "detectionMethod": "fallback"
  },
  "file": {
    "path": "/uploads/1234567890_image.jpg",
    "filename": "1234567890_image.jpg"
  }
}
```

### **Error Response:**
```json
{
  "success": false,
  "error": "Upload error",
  "message": "Specific error message here"
}
```

## 🔧 Troubleshooting

### **Backend Not Running:**
```bash
cd backend
npm start
# Should see: 🚀 Backend server running at http://localhost:5001
```

### **Check Backend Logs:**
Look for these messages in your backend console:
```
📁 File uploaded: [filename]
🌱 Soil type: [type]
🌿 Growth stage: [stage]
🔍 Detection result: [disease]
```

### **Test Health Endpoint:**
- **Method**: `GET`
- **URL**: `http://localhost:5001/api/health`
- **Expected**: `{"ok": true}`

---

**Your API is ready for testing! Use the form-data method in Postman for the best results. 🚀**
