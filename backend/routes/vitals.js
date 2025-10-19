import express from 'express';
const router = express.Router();
import Vital from '../models/vital.js';
import authMiddleware from '../middleware/authMiddleware.js';

// Add vitals
router.post('/add', authMiddleware, async (req, res) => {
  const { bp, sugar, weight, notes, date } = req.body;
  const vital = await Vital.create({ user: req.user._id, bp, sugar, weight, notes, date });
  res.json(vital);
});

// Get user vitals
router.get('/', authMiddleware, async (req, res) => {
  const vitals = await Vital.find({ user: req.user._id }).sort({ date: -1 });
  res.json(vitals);
});

export default router;
