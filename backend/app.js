// app.js
require('dotenv').config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const { connectDB } = require("./db");

// Routers
const fertilizerRoutes = require("./fertilizerRoutes");
const chatRoutes = require("./chatRoutes");
const historyRoutes = require("./historyRoutes");

const app = express();

// middlewares
app.use(cors());
app.use(express.json({ limit: "8mb" }));
app.use(express.urlencoded({ extended: true }));

// Uploads — make sure uploads folder exists
const uploadsDir = path.join(__dirname, "uploads");
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ts = Date.now();
    const safeName = file.originalname.replace(/\s+/g, "_");
    cb(null, `${ts}_${safeName}`);
  },
});

// Configure multer to handle single file upload with additional form fields
const upload = multer({ 
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check if file is an image
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Connect DB before handling requests (optional)
connectDB().catch((err) => {
  console.error("Failed initial DB connect:", err);
});

// mount routes
app.use("/api/fertilizers", fertilizerRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api", historyRoutes);

// Disease detection upload endpoint with error handling
app.post("/api/upload", (req, res) => {
  // Use multer middleware with error handling
  upload.single("image")(req, res, async (err) => {
    // Handle multer errors
    if (err) {
      console.error('Multer error:', err);
      
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ 
          success: false,
          error: 'File too large',
          message: 'File size must be less than 10MB' 
        });
      }
      
      if (err.message === 'Only image files are allowed!') {
        return res.status(400).json({ 
          success: false,
          error: 'Invalid file type',
          message: 'Only image files are allowed' 
        });
      }
      
      return res.status(400).json({ 
        success: false,
        error: 'Upload error',
        message: err.message 
      });
    }
    
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        error: "No file uploaded",
        message: "Please select an image file to upload" 
      });
    }
    
    try {
      // Extract additional form data
      const { soilType, growthStage } = req.body;
      
      console.log('📁 File uploaded:', req.file.filename);
      console.log('🌱 Soil type:', soilType);
      console.log('🌿 Growth stage:', growthStage);
      
      // Import disease detection service
      const diseaseDetectionService = require('./simpleDiseaseDetection');
      
      // Process the image for disease detection
      const detectionResult = await diseaseDetectionService.detectDisease(
        req.file.path, 
        { soilType, growthStage }
      );
      
      console.log('🔍 Detection result:', detectionResult.disease);
      
      res.json({ 
        success: true, 
        data: detectionResult,
        file: { 
          path: `/uploads/${req.file.filename}`, 
          filename: req.file.filename 
        } 
      });
    } catch (error) {
      console.error('Disease detection error:', error);
      res.status(500).json({ 
        success: false,
        error: 'Failed to process image for disease detection',
        message: error.message 
      });
    }
  });
});

// static serve uploaded files (optional)
app.use("/uploads", express.static(uploadsDir));

// health check
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Test upload endpoint (for debugging)
app.post("/api/test-upload", upload.single("image"), (req, res) => {
  console.log('🧪 Test upload received');
  console.log('File:', req.file);
  console.log('Body:', req.body);
  
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  
  res.json({ 
    success: true, 
    message: "Test upload successful",
    file: req.file.filename,
    body: req.body
  });
});

// JSON test endpoint (for Postman testing without file upload)
app.post("/api/test-disease", (req, res) => {
  try {
    const { disease, soilType, growthStage } = req.body;
    
    console.log('🧪 JSON test received:', { disease, soilType, growthStage });
    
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
    
    console.log('🔍 Test detection result:', detectionResult.disease);
    
    res.json({ 
      success: true, 
      data: detectionResult,
      message: "Test disease detection successful"
    });
  } catch (error) {
    console.error('Test disease error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Test failed',
      message: error.message 
    });
  }
});

module.exports = app;
