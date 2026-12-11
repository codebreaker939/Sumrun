import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './config/db.js';
import { ensureSeedData } from './seed/seedData.js';
import publicRoutes from './routes/publicRoutes.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const globalCache = globalThis;

export async function ensureInitialized() {
  await connectDB();
  if (!globalCache.__sumrunSeededPromise) {
    globalCache.__sumrunSeededPromise = ensureSeedData({ force: false }).catch((err) => {
      globalCache.__sumrunSeededPromise = null;
      throw err;
    });
  }
  await globalCache.__sumrunSeededPromise;
}

const app = express();
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false
  })
);
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map((s) => s.trim()) : true,
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));

// Ensure MongoDB connection & initial seed data before handling API requests
app.use('/api', async (req, _res, next) => {
  if (req.path === '/health') return next();
  try {
    await ensureInitialized();
    return next();
  } catch (err) {
    return next(err);
  }
});

// API routes
app.use('/api', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Serve production React build when running outside Vercel (e.g. local/VPS)
if (!process.env.VERCEL) {
  const clientDistPath = path.resolve(__dirname, '../client/dist');
  if (fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.sendFile(path.join(clientDistPath, 'index.html'));
    });
  }
}

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  if (err.code === 11000) {
    return res.status(409).json({ message: 'A record with this unique identifier already exists.' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

export default app;

