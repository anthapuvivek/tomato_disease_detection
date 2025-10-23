// fertilizer.js
const { mongoose } = require("./db");
const { Schema } = mongoose;

const FertilizerSchema = new Schema(
  {
    _id: { type: String, required: true }, // use string IDs like "neem_cake"
    name: { type: String, required: true },
    type: { type: String, enum: ["organic", "inorganic", "other"], default: "other" },
    composition: { type: Map, of: Number }, // { N: 2.5, P: 0.5, K: 0.5 }
    benefits: [String],
    application: {
      method: String,
      dosage_g_per_plant: { type: Map, of: Number },
      frequency_days: Number,
    },
    warnings: [String],
  },
  { collection: "fertilizers", versionKey: false }
);

module.exports = mongoose.model("Fertilizer", FertilizerSchema);
