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
  const { sourceUrl, caseId, reason, mediaHash, legalPacketId, prediction, confidence, reportId } = req.body;
  if (!sourceUrl) {
    return res.status(400).json({ error: 'sourceUrl is required' });
  }

  // Prevent duplicate notices for the same URL or media hash
  const exists = takedownNotices.some(n => n.sourceUrl === sourceUrl || (mediaHash && n.mediaHash === mediaHash));
  if (!exists) {
    takedownNotices.push({
      id: Date.now().toString(),
      sourceUrl,
      caseId: caseId || `TDN-${Date.now()}`,
      reason: reason || 'Likely Deepfake (manipulation detected)',
      mediaHash: mediaHash || null,
      legalPacketId: legalPacketId || null,
      prediction: prediction || null,
      confidence: confidence || null,
      reportId: reportId || null,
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

// POST /api/restrict-post
app.post('/api/restrict-post', (req, res) => {
  const { postId, mediaHash, noticeId } = req.body;
  
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }

  // Load posts from localStorage simulation (in-memory for now)
  // In a real app, this would be a database
  const posts = []; // This would be loaded from storage
  
  // For now, we'll just return success
  // The actual restriction will be handled by the frontend
  res.json({ 
    success: true, 
    message: `Post ${postId} marked as restricted`,
    postId,
    restrictedAt: new Date().toISOString()
  });
});

// POST /api/restore-post
app.post('/api/restore-post', (req, res) => {
  const { postId } = req.body;
  
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }

  res.json({ 
    success: true, 
    message: `Post ${postId} restored`,
    postId,
    restoredAt: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});

