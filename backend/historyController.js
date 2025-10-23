// historyController.js
const mongoose = require('mongoose');

// History Schema
const historySchema = new mongoose.Schema({
  image: { type: String, required: true },
  disease: { type: String, required: true },
  confidence: { type: Number, required: true },
  recommendations: [{
    name: String,
    type: String,
    dosage: String,
    application: String,
    frequency: String,
    benefits: String
  }],
  soilType: String,
  growthStage: String,
  timestamp: { type: Date, default: Date.now }
}, { collection: 'detection_history' });

const History = mongoose.model('History', historySchema);

/**
 * Get all detection history
 */
async function getHistory(req, res) {
  try {
    const history = await History.find().sort({ timestamp: -1 }).lean();
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch history'
    });
  }
}

/**
 * Save detection result to history
 */
async function saveDetectionResult(req, res) {
  try {
    const {
      image,
      disease,
      confidence,
      recommendations,
      soilType,
      growthStage
    } = req.body;

    const historyItem = new History({
      image,
      disease,
      confidence,
      recommendations,
      soilType,
      growthStage
    });

    await historyItem.save();

    res.status(201).json({
      success: true,
      data: historyItem,
      message: 'Detection result saved successfully'
    });
  } catch (error) {
    console.error('Error saving detection result:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to save detection result'
    });
  }
}

/**
 * Delete a history item
 */
async function deleteHistoryItem(req, res) {
  try {
    const { id } = req.params;
    
    const deletedItem = await History.findByIdAndDelete(id);
    
    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        error: 'History item not found'
      });
    }

    res.json({
      success: true,
      message: 'History item deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting history item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete history item'
    });
  }
}

/**
 * Get recommendations for a specific disease
 */
async function getRecommendations(req, res) {
  try {
    const { diseaseName } = req.params;
    
    // Import the disease detection service
    const diseaseDetectionService = require('./simpleDiseaseDetection');
    
    const recommendations = diseaseDetectionService.getDiseaseRecommendations(diseaseName);
    
    res.json({
      success: true,
      recommendations: recommendations
    });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get recommendations'
    });
  }
}

module.exports = {
  getHistory,
  saveDetectionResult,
  deleteHistoryItem,
  getRecommendations
};
