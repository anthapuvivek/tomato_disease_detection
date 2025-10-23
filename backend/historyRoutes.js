// historyRoutes.js
const express = require('express');
const router = express.Router();
const historyController = require('./historyController');

// GET /api/history - Get all detection history
router.get('/', historyController.getHistory);

// POST /api/history - Save detection result
router.post('/', historyController.saveDetectionResult);

// DELETE /api/history/:id - Delete specific history item
router.delete('/:id', historyController.deleteHistoryItem);

// GET /api/recommendations/:diseaseName - Get recommendations for disease
router.get('/recommendations/:diseaseName', historyController.getRecommendations);

module.exports = router;
