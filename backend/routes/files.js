import express from 'express';
const router = express.Router();
import multer from 'multer';
import File from '../models/file.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { v2 as cloudinary } from 'cloudinary';
import axios from 'axios';

const storage = multer.memoryStorage();
const upload = multer({ storage });

// Upload file
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
  const result = cloudinary.uploader.upload_stream(
    { resource_type: "auto" },
    async (error, resultCloud) => {
      if (error) return res.status(500).json(error);
      const file = await File.create({
        user: req.user._id,
        title: req.body.title,
        fileUrl: resultCloud.secure_url,
        public_id: resultCloud.public_id,
        type: req.file.mimetype.includes('pdf') ? 'PDF' : 'Image'
      });
      res.json(file);
    }
  );
  result.end(req.file.buffer);
});

// Gemini AI summarize
router.post('/summarize/:id', authMiddleware, async (req, res) => {
  const file = await File.findById(req.params.id);
  if (!file) return res.status(404).send('File not found');

  const geminiRes = await axios.post('https://gemini.api/summarize', {
    fileUrl: file.fileUrl,
    language: ['en', 'roman-ur']
  }, {
    headers: { 'Authorization': `Bearer ${process.env.GEMINI_KEY}` }
  });

  file.aiSummary = geminiRes.data.summary_en;
  file.aiSummaryUrdu = geminiRes.data.summary_roman_ur;
  await file.save();
  res.json(file);
});

export default router;
