# 🏆 Achievo – Turn Achievements Into Experiences
### *The Certificate Agent – Animated Achievement & Verification System*

> **Built for HackIndia 2026 Grand Finale**  
> Brand Colors: Energetic Saffron Orange (`#FF6F00`) & Cyber Emerald Green (`#00E676`)

---

## 🌟 The Vision & Problem Statement

Hackathons frequently culminate in flat, lifeless PDF certificates that gather dust in downloads folders. They lack personalization, visual appeal, cinematic celebration, and instantaneous verification.

**Achievo** re-imagines accreditation as a **living, cinematic digital experience**:
- ⚡ **Left-to-Right Specular Light Sweeps**: Periodic specular glare gliding across metallic foils, typography, and badges.
- 🌈 **Glowing Laser Borders**: Continuous dual-laser conic beam tracing the certificate's perimeter in HackIndia saffron and emerald green.
- 🎭 **Sequentially Revealed Achievement Details**: Staggered theatrical reveals (Border → Tier Crest → Typography → Metallic Name Shimmer → AI Citation → Signatures → QR Code).
- 🤖 **AI-Powered Citation Personalization**: Integrates OpenAI API (`gpt-4o-mini`) to write bespoke, inspiring award commendations tailored to each participant's project, track, and tier.
- 🛡️ **Public Verification Portal & Scannable QR Codes**: Every certificate is stamped with an immutable cryptographic ID (e.g. `ACH-2026-HI-8891W`) and scannable QR code linking to a live verification registry.
- 📊 **Bulk CSV Generation Engine**: Upload hackathon participant spreadsheets and generate hundreds of certificates in seconds.
- 📦 **One-Click Share & Export Suite (< 3 MB)**:
  - Cinematic Animated Looping Video (`.webm`, ~1.1 MB — well below the 3 MB threshold!)
  - Ultra-HD 4K Image (`.png`)
  - Print-Ready Vector Document (`.pdf`)
  - 1-Click Viral LinkedIn Post Generator with hashtags and verification link

---

## 🎨 Tier-Specific Visual Identities

Achievo gives each tier a unique aesthetic identity:
| Tier | Visual Theme | Badge & Accents | Particle Ambience |
| :--- | :--- | :--- | :--- |
| **🏆 Winner** | Radiant Saffron & Cyber Gold | Celestial rotating sunburst crest, gold foil stamp | Floating golden embers & stardust |
| **🥈 Runner-Up** | Cyber Platinum Silver & Sky Blue | Precision geometric diamond shields & laurel stars | Holographic silver flakes |
| **🌟 Finalist** | Cyber Emerald Matrix & Saffron Sparks | Glowing cybernetic hexagon badge | Emerald energy orbs |
| **🎖️ Participant** | Modern Cyber Glassmorphism & Neon Green | HackIndia dual-color ribbon crest | Ambient subtle constellation mesh |

---

## 🛠️ Architecture & Folder Structure

```
d:\RITHU\Achievo/
├── server/                               # Node.js + Express backend
│   ├── server.js                         # API server (port 5000)
│   ├── db.js                             # File-backed JSON database engine
│   ├── .env                              # Environment configuration (OPENAI_API_KEY)
│   ├── data/
│   │   └── certificates.json             # Persistent certificate database
│   └── routes/
│       ├── certificates.js               # CRUD & bulk certificate minting
│       ├── verify.js                     # Cryptographic verification endpoint
│       └── ai.js                         # OpenAI API citation engine
├── client/                               # Vite + React + Tailwind CSS frontend
│   ├── index.html                        # Application entrypoint with custom typography
│   ├── vite.config.js                    # Vite configuration with API proxy
│   ├── tailwind.config.js                # Custom HackIndia theme palette & keyframes
│   ├── src/
│   │   ├── main.jsx                      # React root
│   │   ├── App.jsx                       # Master Application & Showcase Shell
│   │   ├── index.css                     # Custom animations, light sweeps & glow lasers
│   │   ├── components/
│   │   │   ├── Navbar.jsx                # Brand navigation & quick verification search
│   │   │   ├── Footer.jsx                # HackIndia accreditation footer
│   │   │   ├── Certificate/
│   │   │   │   ├── AnimatedCertificate.jsx   # THE MASTER CINEMATIC CERTIFICATE
│   │   │   │   ├── CertificateControls.jsx   # 3D Tilt, speed, replay, & tier controls
│   │   │   │   ├── TierBadges.jsx            # Bespoke SVG crests for all 4 tiers
│   │   │   │   ├── ParticleCanvas.jsx        # High-performance HTML5 particle backdrop
│   │   │   │   ├── LightSweepOverlay.jsx     # Specular light glance overlay
│   │   │   │   └── SecurityGuilloche.jsx     # Security rosettes & anti-tamper microtext
│   │   │   ├── Generator/
│   │   │   │   ├── SingleGenerator.jsx       # AI Studio with live preview
│   │   │   │   └── BulkGenerator.jsx         # CSV upload, preview grid & batch minting
│   │   │   ├── Verification/
│   │   │   │   └── VerificationPage.jsx      # Public verification page & certificate lookup
│   │   │   └── ExportShare/
│   │   │       ├── ExportModal.jsx           # WebM video (<3MB), PNG, and PDF export
│   │   │       └── LinkedInShareModal.jsx    # Pre-formatted viral LinkedIn post creator
│   │   ├── utils/
│   │   │   ├── exportUtils.js                # MediaRecorder WebM, html2canvas, and jsPDF
│   │   │   ├── soundEffects.js               # Synthesized Web Audio API fanfare & swoosh
│   │   │   └── csvParser.js                  # CSV parser & sample template generator
│   │   └── data/
│   │       └── sampleCertificates.js         # Default HackIndia seed certificates
├── start-dev.js                          # Single-command concurrent startup script
└── package.json                          # Root repository scripts
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### 2. Quick Run (One-Command Start)
From the root directory:
```bash
node start-dev.js
```
This automatically boots:
- **Express Backend**: `http://localhost:5000`
- **Vite React Frontend**: `http://localhost:5173`

*(Alternatively, run `cd server; npm start` in one terminal and `cd client; npm run dev` in another).*

### 3. Optional OpenAI Configuration
To enable live OpenAI generation for custom AI citations:
1. Open `server/.env`
2. Add your API key:
   ```env
   OPENAI_API_KEY=sk-...
   PORT=5000
   ```
*(Note: Achievo has a built-in neural fallback engine that crafts rich, context-specific citations even without an API key!).*

---

## ⚡ Key Highlights & Features

1. **Interactive 3D Parallax Tilt**:
   - The certificate tracks mouse coordinates in real-time, tilting with realistic perspective depth and dynamic surface sheen.
2. **Web Audio API Fanfare**:
   - Built-in futuristic synthesizer plays victory chimes on reveal without requiring any external mp3 files.
3. **Optimized Under 3 MB**:
   - Client-side canvas video stream encodes a 3.5s looping WebM animation with variable bitrate at ~1.1 MB.
4. **Public Verification**:
   - Navigate to `/verify/ACH-2026-HI-8891W` to test the public verification portal.
5. **Bulk CSV Generation**:
   - Download the built-in sample CSV template, upload it, and watch as hundreds of recipients receive their unique credentials in 1 click.

---

*Achievo – Turn Achievements Into Experiences. Proudly crafted for HackIndia 2026.*
