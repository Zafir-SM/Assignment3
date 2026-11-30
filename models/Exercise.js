//git add .Mongoose schema for workout directory entries
const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  muscleGroup: { type: String, required: true },
  equipment: { type: String, required: true },
  sets: { type: Number, required: true, min: 1 },
  reps: { type: String, required: true },
  notes: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Exercise', exerciseSchema);