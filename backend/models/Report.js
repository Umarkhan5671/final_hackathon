import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  familyMemberId: { type: mongoose.Schema.Types.ObjectId, ref: "FamilyMember", required: true },
  test: { type: String, required: true },
  date: { type: Date, required: true },
  hospital: { type: String },
  summary: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Report", reportSchema);
