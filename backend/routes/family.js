import express from "express";
import Family from "../models/family.js"; // Family member model
import verifyToken from "../middleware/auth.js"; // JWT verify middleware

const router = express.Router();

// ------------------ Add family member ------------------
router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, relation } = req.body;
    if (!name || !relation) return res.status(400).json({ msg: "All fields required" });

    const family = await Family.create({ name, relation, user: req.user });
    return res.json({ msg: "Family member added", family });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
});

// ------------------ Get all family members ------------------
router.get("/", verifyToken, async (req, res) => {
  try {
    const members = await Family.find({ user: req.user }); // req.user = user id from token
    return res.json(members);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
});

// ------------------ Delete family member ------------------
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    await Family.findByIdAndDelete(req.params.id);
    return res.json({ msg: "Family member deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
});

export default router;
