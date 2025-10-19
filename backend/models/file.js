import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  public_id: { type: String, required: true },
  type: { type: String, enum: ['PDF', 'Image'], required: true },
  aiSummary: { type: String },
  aiSummaryUrdu: { type: String },
}, { timestamps: true });

const File = mongoose.model('File', fileSchema);

export default File;   // ✅ ES Module default export
