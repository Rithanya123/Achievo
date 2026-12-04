import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'certificates.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed certificates for HackIndia
const SEED_DATA = [
  {
    id: "cert_winner_001",
    verificationId: "ACH-2026-HI-8891W",
    recipientName: "Aarav Sharma",
    recipientEmail: "aarav.sharma@example.com",
    eventName: "HackIndia National Innovation Grand Finale 2026",
    track: "Autonomous AI & Web3 Security",
    projectTitle: "SentinelAI – Real-Time Smart Contract Exploit Interceptor",
    tier: "winner", // winner | runner_up | finalist | participant
    rank: "1st Place – Grand Champions",
    issueDate: "November 23, 2026",
    issuer: "HackIndia Executive Jury & Antigravity Labs",
    citation: "Awarded with highest distinction for architecting SentinelAI, a breakthrough zero-latency neural interceptor that detects cross-chain smart contract vulnerabilities in real-time, exemplifying technical mastery, exceptional design elegance, and groundbreaking innovation.",
    theme: "cyber-saffron",
    qrCodeData: "ACH-2026-HI-8891W",
    sha256Fingerprint: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "cert_runner_002",
    verificationId: "ACH-2026-HI-5542R",
    recipientName: "Rhea Sen",
    recipientEmail: "rhea.sen@example.com",
    eventName: "HackIndia National Innovation Grand Finale 2026",
    track: "HealthTech & Neural Computing",
    projectTitle: "NeuroVibe – Non-Invasive BCI EEG Diagnostics",
    tier: "runner_up",
    rank: "2nd Place – Silver Laureate",
    issueDate: "November 23, 2026",
    issuer: "HackIndia Executive Jury & Antigravity Labs",
    citation: "Honored for remarkable engineering excellence in creating NeuroVibe, bridging low-cost EEG hardware with real-time transformer diagnostic inference to deliver life-saving accessible neural telemetry.",
    theme: "cyber-silver",
    qrCodeData: "ACH-2026-HI-5542R",
    sha256Fingerprint: "7d1a54127b222502f5b79b5fb0803061152a44f92b37e23c65dd0f32957ffffe",
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "cert_finalist_003",
    verificationId: "ACH-2026-HI-3319F",
    recipientName: "Kabir Verma",
    recipientEmail: "kabir.v@example.com",
    eventName: "HackIndia National Innovation Grand Finale 2026",
    track: "CleanTech & Climate Intelligence",
    projectTitle: "AuraGrid – Decentralized Renewable Microgrid Orchestrator",
    tier: "finalist",
    rank: "Top 10 Finalist Selection",
    issueDate: "November 23, 2026",
    issuer: "HackIndia Executive Jury & Antigravity Labs",
    citation: "Recognized as a distinguished National Finalist for architecting AuraGrid, a high-throughput algorithmic power-dispatch mesh that democratizes community renewable energy distribution.",
    theme: "cyber-emerald",
    qrCodeData: "ACH-2026-HI-3319F",
    sha256Fingerprint: "c51a141b2c45127b3b9b4fb0803061152a44f92b37e23c65dd0f32957aaabbb",
    verified: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "cert_participant_004",
    verificationId: "ACH-2026-HI-1024P",
    recipientName: "Ananya Patel",
    recipientEmail: "ananya.patel@example.com",
    eventName: "HackIndia National Innovation Grand Finale 2026",
    track: "Open Innovation & GenAI",
    projectTitle: "KathaAI – Multilingual Cultural Storytelling Agent",
    tier: "participant",
    rank: "Honorary Hackathon Participant",
    issueDate: "November 23, 2026",
    issuer: "HackIndia Executive Jury & Antigravity Labs",
    citation: "Commended for active and enthusiastic participation in HackIndia 2026, building and demonstrating KathaAI with stellar collaboration, creative vigor, and persistent technical curiosity throughout the 36-hour sprint.",
    theme: "cyber-neon",
    qrCodeData: "ACH-2026-HI-1024P",
    sha256Fingerprint: "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3b4e94d8050942e05556a3e5c",
    verified: true,
    createdAt: new Date().toISOString()
  }
];

class Database {
  constructor() {
    this.init();
  }

  init() {
    if (!fs.existsSync(DB_FILE)) {
      this.write(SEED_DATA);
    }
  }

  read() {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading DB file, fallback to seed:', err);
      return SEED_DATA;
    }
  }

  write(data) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    } catch (err) {
      console.error('Error writing DB file:', err);
      return false;
    }
  }

  getAll() {
    return this.read();
  }

  getById(id) {
    const all = this.read();
    return all.find(c => c.id === id);
  }

  getByVerificationId(code) {
    if (!code) return null;
    const clean = code.trim().toUpperCase();
    const all = this.read();
    return all.find(c => c.verificationId && c.verificationId.toUpperCase() === clean);
  }

  create(cert) {
    const all = this.read();
    all.unshift(cert);
    this.write(all);
    return cert;
  }

  createBulk(certs) {
    const all = this.read();
    const updated = [...certs, ...all];
    this.write(updated);
    return certs;
  }
}

export const db = new Database();
