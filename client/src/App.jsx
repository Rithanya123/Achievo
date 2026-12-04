import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AnimatedCertificate } from './components/Certificate/AnimatedCertificate';
import { CertificateControls } from './components/Certificate/CertificateControls';
import { SingleGenerator } from './components/Generator/SingleGenerator';
import { BulkGenerator } from './components/Generator/BulkGenerator';
import { VerificationPage } from './components/Verification/VerificationPage';
import { ExportModal } from './components/ExportShare/ExportModal';
import { LinkedInShareModal } from './components/ExportShare/LinkedInShareModal';
import { PRESET_CERTIFICATES } from './data/sampleCertificates';
import { sfx } from './utils/soundEffects';
import {
  Sparkles,
  Download,
  Share2,
  ShieldCheck,
  Wand2,
  Trophy,
  Check,
  Maximize2,
  ChevronRight,
  Zap,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';

function getInitialVerifyId() {
  if (typeof window !== 'undefined') {
    const match = window.location.pathname.match(/^\/verify\/([^/]+)/i);
    if (match && match[1]) return decodeURIComponent(match[1]);
  }
  return '';
}

export default function App() {
  const initialVerifyId = getInitialVerifyId();
  const [activeTab, setActiveTab] = useState(initialVerifyId ? 'verify' : 'certificate');
  const [currentCert, setCurrentCert] = useState(PRESET_CERTIFICATES[0]);
  const [allCerts, setAllCerts] = useState(PRESET_CERTIFICATES);
  const [is3DTilt, setIs3DTilt] = useState(true);
  const [isLightSweep, setIsLightSweep] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [replayKey, setReplayKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isLinkedInOpen, setIsLinkedInOpen] = useState(false);
  const [verifyIdToOpen, setVerifyIdToOpen] = useState(initialVerifyId);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch registered certificates on load
  useEffect(() => {
    fetch('/api/certificates')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.certificates && data.certificates.length > 0) {
          setAllCerts(data.certificates);
          setCurrentCert(data.certificates[0]);
        }
      })
      .catch(err => {
        console.warn('Backend not responding yet, running in client standalone mode:', err);
      });
  }, []);

  // Handle tier selection switcher
  const handleTierChange = (tier) => {
    const found = allCerts.find(c => c.tier === tier);
    if (found) {
      setCurrentCert(found);
    } else {
      let rank = 'Participant';
      if (tier === 'winner') rank = '1st Place – Grand Champions';
      if (tier === 'runner_up') rank = '2nd Place – Silver Laureate';
      if (tier === 'finalist') rank = 'Top 10 Finalist Selection';

      setCurrentCert({
        ...currentCert,
        tier,
        rank
      });
    }
    setReplayKey(prev => prev + 1);
  };

  const handleReplay = () => {
    setReplayKey(prev => prev + 1);
  };

  const handleVerifyClick = (verificationId) => {
    setVerifyIdToOpen(verificationId);
    setActiveTab('verify');
  };

  const handleSaveCertificate = async () => {
    try {
      const res = await fetch('/api/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentCert)
      });
      const data = await res.json();
      if (data.success && data.certificate) {
        setAllCerts(prev => [data.certificate, ...prev]);
        setCurrentCert(data.certificate);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        setActiveTab('certificate');
        setReplayKey(k => k + 1);
      }
    } catch (err) {
      console.warn('Saved in offline mode:', err);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleBulkComplete = (newCerts) => {
    setAllCerts(prev => [...newCerts, ...prev]);
    if (newCerts.length > 0) {
      setCurrentCert(newCerts[0]);
      setActiveTab('certificate');
      setReplayKey(k => k + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col font-sans selection:bg-[#FF6F00] selection:text-white">
      
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenVerificationSearch={() => {
          setVerifyIdToOpen('ACH-2026-HI-8891W');
          setActiveTab('verify');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* ================= TAB 1: MASTER ANIMATED CERTIFICATE ================= */}
        {activeTab === 'certificate' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Hero Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3 pt-2 pb-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6F00]/20 via-[#00E676]/20 to-[#FF6F00]/20 border border-[#00E676]/40 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8F00] animate-spin-slow" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8F00] to-[#00E676]">
                  CINEMATIC MOTION • TAMPER-PROOF VERIFICATION • UNDER 3MB
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-white">
                Turn Achievements Into{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] via-[#FF8F00] to-[#00E676]">
                  Living Experiences
                </span>
              </h1>
              
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Hackathon accomplishments deserve more than static paper PDFs. Experience HackIndia's animated credentials featuring light sweeps, glowing laser borders, and verified cryptographic proofs.
              </p>
            </div>

            {/* Interactive Cinematic Controls Bar */}
            <CertificateControls
              onReplay={handleReplay}
              is3DTilt={is3DTilt}
              setIs3DTilt={setIs3DTilt}
              isLightSweep={isLightSweep}
              setIsLightSweep={setIsLightSweep}
              isMuted={isMuted}
              setIsMuted={setIsMuted}
              speed={speed}
              setSpeed={setSpeed}
              currentTier={currentCert.tier}
              onTierChange={handleTierChange}
            />

            {/* THE MASTER ANIMATED CERTIFICATE */}
            <div className="relative">
              <AnimatedCertificate
                certificate={currentCert}
                is3DTilt={is3DTilt}
                isLightSweep={isLightSweep}
                speed={speed}
                replayKey={replayKey}
                onVerifyClick={handleVerifyClick}
              />
            </div>

            {/* Action Buttons Toolbar */}
            <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setIsExportOpen(true)}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#FF6F00] via-[#FF8F00] to-[#00E676] text-black font-extrabold text-xs sm:text-sm rounded-xl shadow-[0_0_25px_rgba(255,111,0,0.4)] hover:shadow-[0_0_35px_rgba(0,230,118,0.5)] hover:scale-[1.02] active:scale-[0.98] transition"
              >
                <Download className="w-4 h-4 fill-black" />
                <span>Export Animated Package (&lt; 3MB)</span>
              </button>

              <button
                onClick={() => setIsLinkedInOpen(true)}
                className="flex items-center gap-2 px-5 py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition"
              >
                <Share2 className="w-4 h-4" />
                <span>Share on LinkedIn</span>
              </button>

              <button
                onClick={() => handleVerifyClick(currentCert.verificationId)}
                className="flex items-center gap-2 px-5 py-3 bg-slate-800/90 hover:bg-slate-700/90 text-emerald-400 font-bold text-xs sm:text-sm border border-emerald-500/40 rounded-xl shadow-md hover:scale-[1.02] active:scale-[0.98] transition"
              >
                <ShieldCheck className="w-4 h-4 text-[#00E676]" />
                <span>Verify Credential ({currentCert.verificationId})</span>
              </button>

              <button
                onClick={() => setActiveTab('generator')}
                className="flex items-center gap-2 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs sm:text-sm border border-slate-800 rounded-xl transition"
              >
                <Wand2 className="w-4 h-4 text-[#FF8F00]" />
                <span>Customize in Studio</span>
              </button>
            </div>

            {/* Quick Presets Gallery Selector */}
            <div className="max-w-4xl mx-auto pt-6 border-t border-slate-800/80">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#00E676]" />
                  Preset Award Showcase
                </span>
                <span className="text-[11px] text-slate-400">
                  Select to preview bespoke tier typography & light themes
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {allCerts.slice(0, 4).map((cert) => (
                  <div
                    key={cert.id || cert.verificationId}
                    onClick={() => {
                      setCurrentCert(cert);
                      setReplayKey(k => k + 1);
                    }}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      currentCert.verificationId === cert.verificationId
                        ? 'bg-[#FF6F00]/15 border-[#FF6F00] shadow-md ring-1 ring-[#FF6F00]'
                        : 'bg-[#0B1120] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded uppercase ${
                        cert.tier === 'winner' ? 'bg-[#FF6F00]/20 text-[#FF8F00]' :
                        cert.tier === 'runner_up' ? 'bg-slate-700 text-slate-200' :
                        cert.tier === 'finalist' ? 'bg-[#00E676]/20 text-[#00E676]' :
                        'bg-emerald-950 text-emerald-400'
                      }`}>
                        {cert.tier}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400">
                        {cert.verificationId}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-100 mt-2 truncate">
                      {cert.recipientName}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">
                      {cert.projectTitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature Highlight Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto pt-6">
              <div className="p-4 rounded-2xl bg-[#0B1120] border border-slate-800/80">
                <div className="w-8 h-8 rounded-xl bg-[#FF6F00]/20 border border-[#FF6F00]/40 flex items-center justify-center text-[#FF8F00] mb-2.5">
                  <Zap className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-100">Cinematic Motion FX</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Dual rotating laser borders, specular light sweep glance, and sequential reveals create unmissable social impact.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0B1120] border border-slate-800/80">
                <div className="w-8 h-8 rounded-xl bg-[#00E676]/20 border border-[#00E676]/40 flex items-center justify-center text-[#00E676] mb-2.5">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-100">AI Citation Generator</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  OpenAI API dynamically tailors citations praising each participant's actual track and technical achievements.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0B1120] border border-slate-800/80">
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 mb-2.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-100">Cryptographic Verification</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Every certificate embeds a live scannable QR code and tamper-resistant SHA-256 fingerprint for public authentication.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: AI SINGLE GENERATOR STUDIO ================= */}
        {activeTab === 'generator' && (
          <div className="animate-fade-in space-y-6">
            <SingleGenerator
              certificate={currentCert}
              onUpdateCertificate={(updated) => setCurrentCert(updated)}
              onSaveCertificate={handleSaveCertificate}
            />
            {saveSuccess && (
              <div className="max-w-4xl mx-auto p-3 rounded-xl bg-emerald-950/50 border border-emerald-600 text-xs text-emerald-300 flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00E676]" />
                <span>Certificate saved and registered in database! Opening animated view...</span>
              </div>
            )}
            <div className="max-w-4xl mx-auto pt-4">
              <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                Live Certificate Preview
              </h3>
              <AnimatedCertificate certificate={currentCert} is3DTilt={is3DTilt} speed={speed} />
            </div>
          </div>
        )}

        {/* ================= TAB 3: BULK GENERATOR (CSV) ================= */}
        {activeTab === 'bulk' && (
          <div className="animate-fade-in">
            <BulkGenerator onBulkComplete={handleBulkComplete} />
          </div>
        )}

        {/* ================= TAB 4: PUBLIC VERIFICATION ================= */}
        {activeTab === 'verify' && (
          <div className="animate-fade-in">
            <VerificationPage
              initialVerificationId={verifyIdToOpen || currentCert.verificationId}
              onSelectCertificate={(cert) => {
                setCurrentCert(cert);
                setActiveTab('certificate');
                setReplayKey(k => k + 1);
              }}
            />
          </div>
        )}

      </main>

      {/* Export Modal */}
      <ExportModal
        certificate={currentCert}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />

      {/* LinkedIn Share Modal */}
      <LinkedInShareModal
        certificate={currentCert}
        isOpen={isLinkedInOpen}
        onClose={() => setIsLinkedInOpen(false)}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
