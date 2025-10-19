import mongoose from 'mongoose';

const vitalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bp: String,
  sugar: String,
  weight: String,
  notes: String,
  date: Date,
}, { timestamps: true });

const Vital = mongoose.model('Vital', vitalSchema);

export default Vital;   // ✅ ES Module default export
