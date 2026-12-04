import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import certificateRoutes from './routes/certificates.js';
import verifyRoutes from './routes/verify.js';
import aiRoutes from './routes/ai.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Achievo Backend & Verification Engine',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/certificates', certificateRoutes);
app.use('/api/verify', verifyRoutes);
app.use('/api/ai', aiRoutes);

// Serve built React frontend in production
const clientDistPath = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

const hasOpenAiKey = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-'));

app.listen(PORT, () => {
  console.log(`\n=================================================`);
  console.log(`🚀 Achievo Server running on http://localhost:${PORT}`);
  console.log(`📡 Verification API at http://localhost:${PORT}/api/verify/:code`);
  console.log(`✨ AI Personalization API at http://localhost:${PORT}/api/ai/personalize`);
  console.log(`🤖 OpenAI API Status: ${hasOpenAiKey ? '✅ ACTIVE (Key loaded from server/.env)' : '⚠️ INACTIVE (Running offline engine)'}`);
  console.log(`=================================================\n`);
});
