require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');
const enquiryRoutes = require('./routes/enquiry');
const { verifyMailer } = require('./utils/sendMail');

const app = express();
const PORT = process.env.PORT || 5000;

app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));

const allowed = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

// Render injects this automatically — keeps same-origin POSTs working after deploy
if (process.env.RENDER_EXTERNAL_URL) allowed.push(process.env.RENDER_EXTERNAL_URL);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowed.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
  })
);

app.get('/api/health', (req, res) =>
  res.json({ success: true, service: 'Green Recycle Mission API', time: new Date().toISOString() })
);

app.use('/api/enquiry', enquiryRoutes);

// --- Serve the built React app in production (single-server deploy) ---
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(__dirname, '..', 'client', 'dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ success: false, message: 'Server error' });
});

const start = async () => {
  await connectDB();
  verifyMailer();
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
};

start();
