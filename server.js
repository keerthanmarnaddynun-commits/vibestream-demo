import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4001;

app.use(cors());
app.use(express.json());

// In-memory store for takedown notices
let takedownNotices = [];

// GET /api/get-content?postId=1
app.get('/api/get-content', (req, res) => {
  const { postId } = req.query;

  let videoFile;
  if (postId === '1') {
    videoFile = 'video1.mp4';
  } else if (postId === '2') {
    videoFile = 'video2.mp4';
  } else {
    return res.status(400).json({ error: 'Invalid postId' });
  }

  const videoPath = path.join(__dirname, 'public', 'videos', videoFile);

  // Use res.sendFile() to send video as per requirements
  if (fs.existsSync(videoPath)) {
    res.sendFile(videoPath);
  } else {
    res.status(404).json({ error: 'Video file not found' });
  }
});

// POST /api/takedown
app.post('/api/takedown', (req, res) => {
  const { sourceUrl, caseId, reason } = req.body;
  if (!sourceUrl) {
    return res.status(400).json({ error: 'sourceUrl is required' });
  }

  // Prevent duplicate notices for the same URL
  const exists = takedownNotices.some(n => n.sourceUrl === sourceUrl);
  if (!exists) {
    takedownNotices.push({
      id: Date.now().toString(),
      sourceUrl,
      caseId: caseId || `TDN-${Date.now()}`,
      reason: reason || 'Likely Deepfake (manipulation detected)',
      timestamp: new Date().toISOString(),
      status: 'pending'
    });
  }

  res.json({ success: true, message: 'Takedown notice logged successfully' });
});

// GET /api/takedown-notices
app.get('/api/takedown-notices', (req, res) => {
  res.json(takedownNotices);
});

// POST /api/resolve-takedown
app.post('/api/resolve-takedown', (req, res) => {
  const { id } = req.body;
  takedownNotices = takedownNotices.filter(n => n.id !== id);
  res.json({ success: true, message: 'Takedown notice resolved' });
});

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});

