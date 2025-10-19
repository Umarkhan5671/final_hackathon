import express from "express";
import Report from "../models/Report.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// ------------------- Add Report -------------------
router.post("/", authMiddleware, async (req,res)=>{
  try{
    const { familyMemberId, test, date, hospital, summary } = req.body;
    const report = await Report.create({ familyMemberId, test, date, hospital, summary });
    res.json(report);
  }catch(err){
    console.error(err);
    res.status(500).json({ msg:"Server Error" });
  }
});

// ------------------- Get Reports for Family Member -------------------
router.get("/:familyMemberId", authMiddleware, async (req,res)=>{
  try{
    const reports = await Report.find({ familyMemberId: req.params.familyMemberId });
    res.json(reports);
  }catch(err){
    console.error(err);
    res.status(500).json({ msg:"Server Error" });
  }
});

export default router;
