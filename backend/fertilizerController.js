// fertilizerController.js
const Fertilizer = require("./fertilizer");

/**
 * Controller functions for fertilizer CRUD
 */

async function listFertilizers(req, res) {
  try {
    const docs = await Fertilizer.find().lean();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getFertilizer(req, res) {
  try {
    const id = req.params.id;
    const doc = await Fertilizer.findById(id).lean();
    if (!doc) return res.status(404).json({ error: "Fertilizer not found" });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createFertilizer(req, res) {
  try {
    const payload = req.body;
    if (!payload._id || !payload.name) {
      return res.status(400).json({ error: "_id and name are required" });
    }
    const exists = await Fertilizer.findById(payload._id);
    if (exists) return res.status(409).json({ error: "Fertilizer with this _id already exists" });

    const f = new Fertilizer(payload);
    await f.save();
    res.status(201).json(f);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateFertilizer(req, res) {
  try {
    const id = req.params.id;
    const payload = req.body;
    const updated = await Fertilizer.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: "Fertilizer not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteFertilizer(req, res) {
  try {
    const id = req.params.id;
    const removed = await Fertilizer.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ error: "Fertilizer not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  listFertilizers,
  getFertilizer,
  createFertilizer,
  updateFertilizer,
  deleteFertilizer,
};
