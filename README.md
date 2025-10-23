# 🍅 Tomato Disease Detection System

An AI-powered web application that detects tomato diseases from leaf images and provides organic/inorganic fertilizer recommendations with an integrated chatbot.

## 🌟 Features

- **Disease Detection**: Upload tomato leaf images for AI-powered disease detection using YOLO model
- **Fertilizer Recommendations**: Get both organic and inorganic fertilizer suggestions with dosage information
- **MongoDB Database**: Stores fertilizer data and detection history
- **Gemini AI Chatbot**: Interactive chatbot for plant care questions
- **Modern UI**: React-based frontend with responsive design
- **History Tracking**: Save and view detection results

## 🏗️ Architecture

```
Frontend (React) ←→ Backend (Node.js/Express) ←→ MongoDB
                           ↓
                    Python YOLO Model (best.pt)
                           ↓
                    Gemini AI API
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- Python (v3.8 or higher)
- MongoDB (local or cloud)
- Gemini AI API Key

## 🚀 Quick Setup

### 1. Clone and Setup

```bash
git clone <repository-url>
cd tomato_disease_detection
```

### 2. Python Dependencies

```bash
pip install -r requirements.txt
```

### 3. Database Setup

```bash
python setup.py
```

### 4. Environment Configuration

```bash
# Copy environment template
cp backend/env.example backend/.env

# Edit backend/.env and add your Gemini API key
GEMINI_API_KEY=your_gemini_api_key_here
```

### 5. Install Dependencies

```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 6. Start the Application

```bash
# Terminal 1: Start backend
cd backend
npm start

# Terminal 2: Start frontend
cd frontend
npm start
```

## 🔧 Configuration

### MongoDB Setup

The system uses MongoDB to store:
- Fertilizer database with organic/inorganic options
- Detection history
- User preferences

Default connection: `mongodb://127.0.0.1:27017/tomato_disease_db`

### Gemini AI Integration

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add it to `backend/.env`:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

### Disease Detection Model

The system uses a YOLO model (`best.pt`) for disease detection. Supported diseases:
- Early Blight
- Bacterial Spot
- Leaf Mold
- Leaf Miner
- Mosaic Virus
- Septoria
- Spider Mites
- Yellow Leaf Curl Virus
- Healthy

## 📊 Database Schema

### Fertilizers Collection

```javascript
{
  _id: String,
  name: String,
  type: "organic" | "inorganic",
  composition: { N: Number, P: Number, K: Number },
  benefits: [String],
  application: {
    method: String,
    dosage_g_per_plant: { seedling: Number, vegetative: Number, flowering: Number },
    frequency_days: Number
  },
  warnings: [String]
}
```

### Detection History

```javascript
{
  image: String,
  disease: String,
  confidence: Number,
  recommendations: [Object],
  soilType: String,
  growthStage: String,
  timestamp: Date
}
```

## 🎯 API Endpoints

### Disease Detection
- `POST /api/upload` - Upload image for disease detection

### Fertilizer Management
- `GET /api/fertilizers` - List all fertilizers
- `GET /api/fertilizers/:id` - Get specific fertilizer
- `POST /api/fertilizers` - Create new fertilizer
- `PUT /api/fertilizers/:id` - Update fertilizer
- `DELETE /api/fertilizers/:id` - Delete fertilizer

### Recommendations
- `GET /api/recommendations/:diseaseName` - Get recommendations for disease

### History
- `GET /api/history` - Get detection history
- `POST /api/history` - Save detection result
- `DELETE /api/history/:id` - Delete history item

### Chat
- `POST /api/chat` - Send message to chatbot

## 🤖 Chatbot Features

The integrated Gemini AI chatbot can help with:
- Disease identification and symptoms
- Fertilizer recommendations
- Plant care advice
- Soil type guidance
- Growth stage information
- Organic vs inorganic options

## 🧪 Testing

### Test Disease Detection

1. Upload a tomato leaf image through the web interface
2. Check the detection results and recommendations
3. Verify the chatbot responses

### Test Database

```bash
# Run setup script to populate database
python setup.py

# Check MongoDB collections
mongosh tomato_disease_db
```

## 🐛 Troubleshooting

### Common Issues

1. **Model not found**: Ensure `best.pt` is in the project root
2. **Python dependencies**: Run `pip install -r requirements.txt`
3. **MongoDB connection**: Check if MongoDB is running
4. **Gemini API**: Verify API key in `.env` file
5. **Port conflicts**: Change ports in `backend/server.js` and `frontend/package.json`

### Logs

- Backend logs: Check terminal running `npm start` in backend folder
- Frontend logs: Check browser console
- Python logs: Check terminal when running detection

## 📈 Performance

- Image upload limit: 10MB
- Supported formats: JPG, PNG, GIF, BMP, WebP
- Detection timeout: 30 seconds
- Chat response timeout: 10 seconds

## 🔒 Security

- File upload validation
- Image type checking
- Size limits
- CORS configuration
- Environment variable protection

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the logs
3. Create an issue with detailed information
4. Include system information and error messages

---

**Happy Farming! 🌱🍅**
