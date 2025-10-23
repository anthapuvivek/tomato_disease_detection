// fertilizerRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("./fertilizerController");

// GET /api/fertilizers
router.get("/", controller.listFertilizers);

// GET /api/fertilizers/:id
router.get("/:id", controller.getFertilizer);

// POST /api/fertilizers
router.post("/", controller.createFertilizer);

// PUT /api/fertilizers/:id
router.put("/:id", controller.updateFertilizer);

// DELETE /api/fertilizers/:id
router.delete("/:id", controller.deleteFertilizer);

module.exports = router;
