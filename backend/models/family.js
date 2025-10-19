import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  testName: { type: String, required: true },
  date: { type: Date, required: true },
  hospital: String,
  summary: String,
});



const FamilySchema = new mongoose.Schema({
  name: { type: String, required: true },
  relation: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });




export default mongoose.model("Family", familySchema);


