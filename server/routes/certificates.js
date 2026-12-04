import express from 'express';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db.js';

const router = express.Router();

function generateVerificationId(tier = 'participant') {
  const prefix = 'ACH-2026-HI';
  const tierMap = {
    winner: 'W',
    runner_up: 'R',
    finalist: 'F',
    participant: 'P'
  };
  const suffix = tierMap[tier] || 'P';
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${randomNum}${suffix}`;
}

function generateFingerprint(dataString) {
  return crypto.createHash('sha256').update(dataString + Date.now().toString()).digest('hex');
}

// GET all certificates
router.get('/', (req, res) => {
  try {
    const certs = db.getAll();
    res.json({ success: true, count: certs.length, certificates: certs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET certificate by ID
router.get('/:id', (req, res) => {
  try {
    const cert = db.getById(req.params.id);
    if (!cert) {
      return res.status(404).json({ success: false, error: 'Certificate not found' });
    }
    res.json({ success: true, certificate: cert });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST single certificate
router.post('/', (req, res) => {
  try {
    const {
      recipientName,
      recipientEmail,
      eventName,
      track,
      projectTitle,
      tier,
      rank,
      issueDate,
      issuer,
      citation,
      theme
    } = req.body;

    if (!recipientName) {
      return res.status(400).json({ success: false, error: 'Recipient name is required' });
    }

    const tierClean = tier || 'participant';
    const verificationId = generateVerificationId(tierClean);
    const fingerprint = generateFingerprint(`${recipientName}_${eventName}_${verificationId}`);

    const newCert = {
      id: `cert_${uuidv4().slice(0, 8)}`,
      verificationId,
      recipientName: recipientName.trim(),
      recipientEmail: (recipientEmail || '').trim(),
      eventName: eventName || 'HackIndia National Grand Finale 2026',
      track: track || 'Open Innovation & AI',
      projectTitle: projectTitle || 'AI-Powered Solutions',
      tier: tierClean,
      rank: rank || (tierClean === 'winner' ? '1st Place Winner' : tierClean === 'runner_up' ? '2nd Place Runner-Up' : tierClean === 'finalist' ? 'Top Finalist' : 'Hackathon Participant'),
      issueDate: issueDate || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      issuer: issuer || 'HackIndia Executive Jury & Antigravity Labs',
      citation: citation || `Awarded for remarkable achievement and technical dedication during HackIndia 2026.`,
      theme: theme || (tierClean === 'winner' ? 'cyber-saffron' : tierClean === 'runner_up' ? 'cyber-silver' : tierClean === 'finalist' ? 'cyber-emerald' : 'cyber-neon'),
      qrCodeData: verificationId,
      sha256Fingerprint: fingerprint,
      verified: true,
      createdAt: new Date().toISOString()
    };

    const saved = db.create(newCert);
    res.status(201).json({ success: true, certificate: saved });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST bulk certificates
router.post('/bulk', (req, res) => {
  try {
    const { items, defaultEvent, defaultIssuer } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, error: 'Array of certificate items required' });
    }

    const createdCerts = items.map((item, idx) => {
      const tierClean = (item.tier || 'participant').toLowerCase().replace(/\s+/g, '_');
      const verificationId = generateVerificationId(tierClean);
      const recipientName = item.name || item.recipientName || `Participant ${idx + 1}`;
      const fingerprint = generateFingerprint(`${recipientName}_${verificationId}`);

      return {
        id: `cert_${uuidv4().slice(0, 8)}`,
        verificationId,
        recipientName: recipientName.trim(),
        recipientEmail: (item.email || item.recipientEmail || '').trim(),
        eventName: item.eventName || defaultEvent || 'HackIndia National Grand Finale 2026',
        track: item.track || 'Open Innovation & AI',
        projectTitle: item.project || item.projectTitle || 'Innovative Hackathon Solution',
        tier: ['winner', 'runner_up', 'finalist', 'participant'].includes(tierClean) ? tierClean : 'participant',
        rank: item.rank || (tierClean === 'winner' ? 'Grand Champion' : tierClean === 'runner_up' ? 'Silver Finalist' : tierClean === 'finalist' ? 'Distinguished Finalist' : 'Hackathon Participant'),
        issueDate: item.issueDate || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        issuer: item.issuer || defaultIssuer || 'HackIndia Executive Jury & Antigravity Labs',
        citation: item.citation || `Honored for outstanding achievement, teamwork, and innovative problem-solving in HackIndia 2026.`,
        theme: tierClean === 'winner' ? 'cyber-saffron' : tierClean === 'runner_up' ? 'cyber-silver' : tierClean === 'finalist' ? 'cyber-emerald' : 'cyber-neon',
        qrCodeData: verificationId,
        sha256Fingerprint: fingerprint,
        verified: true,
        createdAt: new Date().toISOString()
      };
    });

    const savedAll = db.createBulk(createdCerts);
    res.status(201).json({
      success: true,
      count: savedAll.length,
      certificates: savedAll
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
