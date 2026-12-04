import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Shield, Calendar, Award, Sparkles, ExternalLink } from 'lucide-react';
import { TierBadge } from './TierBadges';
import { ParticleCanvas } from './ParticleCanvas';
import { SecurityGuilloche } from './SecurityGuilloche';
import { LightSweepOverlay } from './LightSweepOverlay';

export function AnimatedCertificate({
  certificate,
  is3DTilt = true,
  isLightSweep = true,
  speed = 1,
  replayKey = 0,
  onVerifyClick
}) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [revealStage, setRevealStage] = useState(0);

  // Staggered sequential reveal stages:
  // 0: Loading / frame glow
  // 1: Brand Header + Badges (0.3s)
  // 2: Title & Track (0.7s)
  // 3: Recipient Name (1.1s)
  // 4: AI Citation (1.5s)
  // 5: Signatures & Meta (1.9s)
  // 6: QR Code & Security Attestation (2.3s)
  useEffect(() => {
    setRevealStage(0);

    const stepInterval = 400 / speed;
    const timers = [];

    for (let stage = 1; stage <= 6; stage++) {
      timers.push(
        setTimeout(() => {
          setRevealStage(stage);
          if (stage === 6 && certificate.tier === 'winner') {
            // Trigger celebration confetti for winners
            confetti({
              particleCount: 45,
              spread: 70,
              origin: { y: 0.65 },
              colors: ['#FF6F00', '#00E676', '#FFD700', '#10B981']
            });
          }
        }, stage * stepInterval)
      );
    }

    return () => timers.forEach(clearTimeout);
  }, [replayKey, speed, certificate.id, certificate.tier]);

  // 3D Parallax Tilt Handler
  const handleMouseMove = (e) => {
    if (!is3DTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg tilt
    const rotateY = ((x - centerX) / centerX) * 10;

    setTiltStyle({
      transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    if (!is3DTilt) return;
    setTiltStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-out'
    });
  };

  // Tier style themes
  const getTierTheme = () => {
    switch (certificate.tier) {
      case 'winner':
        return {
          cardBg: 'from-[#111827] via-[#0F172A] to-[#1E1B4B]',
          borderGlow: 'shadow-[0_0_50px_rgba(255,111,0,0.35),0_0_80px_rgba(0,230,118,0.25)]',
          titleColor: 'from-[#FF6F00] via-[#FFD700] to-[#00E676]',
          badgeBorder: 'border-[#FFD700]/70'
        };
      case 'runner_up':
        return {
          cardBg: 'from-[#0F172A] via-[#1E293B] to-[#0B1329]',
          borderGlow: 'shadow-[0_0_40px_rgba(226,232,240,0.3),0_0_70px_rgba(0,230,118,0.2)]',
          titleColor: 'from-slate-100 via-sky-200 to-[#00E676]',
          badgeBorder: 'border-slate-300/70'
        };
      case 'finalist':
        return {
          cardBg: 'from-[#064E3B]/40 via-[#0B1329] to-[#06202A]',
          borderGlow: 'shadow-[0_0_45px_rgba(0,230,118,0.4),0_0_70px_rgba(255,111,0,0.25)]',
          titleColor: 'from-[#00E676] via-[#69F0AE] to-[#FF8F00]',
          badgeBorder: 'border-[#00E676]/70'
        };
      default:
        return {
          cardBg: 'from-[#0B1120] via-[#0D1527] to-[#080C14]',
          borderGlow: 'shadow-[0_0_35px_rgba(0,230,118,0.25),0_0_60px_rgba(255,111,0,0.2)]',
          titleColor: 'from-[#00E676] via-slate-100 to-[#FF6F00]',
          badgeBorder: 'border-emerald-500/50'
        };
    }
  };

  const theme = getTierTheme();
  const verifyUrl = `${window.location.origin}/verify/${certificate.verificationId}`;

  return (
    <div className="w-full flex justify-center items-center py-4 px-2 sm:px-4">
      {/* Outer Perspective Wrapper */}
      <div
        id="achievo-certificate-container"
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tiltStyle}
        className={`relative w-full max-w-[940px] aspect-[1.48/1] rounded-3xl p-1 glow-border-laser ${theme.borderGlow} transition-shadow duration-700 select-none`}
      >
        {/* Certificate Card Body */}
        <div className={`relative w-full h-full rounded-[22px] bg-gradient-to-br ${theme.cardBg} border border-slate-700/60 p-6 sm:p-10 flex flex-col justify-between overflow-hidden shadow-2xl`}>
          
          {/* Animated Background Mesh & Particles */}
          <div className="absolute inset-0 bg-guilloche opacity-40 pointer-events-none" />
          <ParticleCanvas tier={certificate.tier} active={true} />
          <SecurityGuilloche
            verificationId={certificate.verificationId}
            sha256Fingerprint={certificate.sha256Fingerprint}
          />
          <LightSweepOverlay active={isLightSweep} speed={speed} />

          {/* Ambient Lighting Orbs */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#FF6F00]/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#00E676]/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

          {/* ================= HEADER ROW (Reveal Stage >= 1) ================= */}
          <div
            className={`relative z-20 flex items-center justify-between transition-all duration-700 ${
              revealStage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            {/* HackIndia Brand Identity */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF6F00] via-[#FF8F00] to-[#00E676] p-0.5 shadow-[0_0_15px_rgba(255,111,0,0.5)]">
                <div className="w-full h-full bg-[#080C14] rounded-[10px] flex items-center justify-center font-display font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] to-[#00E676]">
                  HI
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-widest text-[#FF8F00] uppercase font-mono">
                    HACKINDIA 2026
                  </span>
                  <span className="inline-block w-1.5 h-1.5 bg-[#00E676] rounded-full animate-ping"></span>
                  <span className="text-[10px] text-emerald-400 font-mono font-semibold">NATIONAL FINALE</span>
                </div>
                <h4 className="text-xs sm:text-sm font-semibold text-slate-300">
                  {certificate.eventName || 'National Innovation Grand Finale'}
                </h4>
              </div>
            </div>

            {/* Achievement Tier Badge (Center-Right) */}
            <div className="scale-90 sm:scale-100 transform origin-right">
              <TierBadge tier={certificate.tier} rank={certificate.rank} />
            </div>
          </div>

          {/* ================= CORE CONTENT ROW (Reveal Stage >= 2, 3, 4) ================= */}
          <div className="relative z-20 my-auto text-center py-2 sm:py-4">
            {/* Certificate Title (Stage 2) */}
            <div
              className={`transition-all duration-700 ${
                revealStage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase text-slate-300">
                  OFFICIAL DIGITAL CITATION OF ACHIEVEMENT
                </span>
              </div>
              <h1 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wider text-slate-200 uppercase">
                Certificate of {certificate.tier === 'winner' ? 'Excellence & Victory' : certificate.tier === 'runner_up' ? 'Distinguished Honor' : certificate.tier === 'finalist' ? 'Merit & Achievement' : 'Participation'}
              </h1>
              <p className="text-[11px] sm:text-xs font-mono text-slate-400 tracking-wider uppercase mt-1">
                THIS PRESTIGIOUS ACCREDITATION IS PROUDLY CONFERRED UPON
              </p>
            </div>

            {/* Recipient Name (Stage 3 - Cinematic Shimmer) */}
            <div
              className={`my-2 sm:my-3 transition-all duration-700 ${
                revealStage >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight py-1 gold-shimmer-text filter drop-shadow-[0_2px_15px_rgba(255,111,0,0.35)]">
                {certificate.recipientName || 'Participant Name'}
              </h2>
              {certificate.rank && (
                <div className="inline-block mt-1 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#FF6F00]/20 via-[#00E676]/20 to-[#FF6F00]/20 border border-[#00E676]/40 text-emerald-300 text-[11px] font-bold font-mono tracking-wide">
                  ✦ {certificate.rank} ✦
                </div>
              )}
            </div>

            {/* AI Citation & Project Statement (Stage 4) */}
            <div
              className={`max-w-2xl mx-auto px-4 transition-all duration-700 ${
                revealStage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="text-xs sm:text-[13px] md:text-sm font-sans font-normal text-slate-300 leading-relaxed italic bg-[#0B1120]/60 p-2.5 sm:p-3 rounded-xl border border-slate-800/80 backdrop-blur-sm shadow-inner">
                "{certificate.citation || 'Awarded for extraordinary dedication, innovation, and technological excellence during HackIndia 2026.'}"
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-slate-400">
                <span className="text-[#FF8F00] font-semibold">Project:</span>
                <span className="text-slate-200 font-bold">{certificate.projectTitle || 'AI Breakthrough'}</span>
                <span>•</span>
                <span className="text-[#00E676] font-semibold">Track:</span>
                <span className="text-slate-200">{certificate.track || 'Autonomous Systems'}</span>
              </div>
            </div>
          </div>

          {/* ================= FOOTER ROW (Reveal Stage >= 5 & 6) ================= */}
          <div className="relative z-20 pt-3 border-t border-slate-800/90 flex flex-wrap items-end justify-between gap-4">
            
            {/* Meta & Issuer Signatures (Stage 5) */}
            <div
              className={`flex items-center gap-6 sm:gap-10 transition-all duration-700 ${
                revealStage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              {/* Date */}
              <div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 uppercase">
                  <Calendar className="w-3 h-3 text-[#FF6F00]" /> Issue Date
                </div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">
                  {certificate.issueDate || 'November 23, 2026'}
                </div>
              </div>

              {/* Verified Issuer Signature */}
              <div>
                <div className="font-serif italic text-base sm:text-lg text-slate-300 tracking-wide select-none">
                  HackIndia Council
                </div>
                <div className="text-[10px] font-mono text-[#00E676] font-semibold tracking-wider uppercase border-t border-slate-700 pt-0.5">
                  {certificate.issuer || 'Executive Jury & Antigravity'}
                </div>
              </div>
            </div>

            {/* Cryptographic QR Code & Verification Tag (Stage 6) */}
            <div
              className={`flex items-center gap-3 bg-[#080C14]/90 p-2 sm:p-2.5 rounded-xl border border-slate-700/80 shadow-lg transition-all duration-700 cursor-pointer hover:border-[#00E676] group ${
                revealStage >= 6 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              onClick={() => onVerifyClick && onVerifyClick(certificate.verificationId)}
              title="Click to view Public Verification details"
            >
              {/* QR Code with scanline laser */}
              <div className="relative p-1 bg-white rounded-lg overflow-hidden flex items-center justify-center">
                <QRCodeSVG
                  value={verifyUrl}
                  size={52}
                  level="M"
                  includeMargin={false}
                />
                <div className="qr-scanline pointer-events-none" />
              </div>

              {/* Text Verification Info */}
              <div className="text-left">
                <div className="flex items-center gap-1 text-[10px] font-bold font-mono text-[#00E676]">
                  <CheckCircle2 className="w-3 h-3 text-[#00E676]" />
                  <span>VERIFIED RECORD</span>
                </div>
                <div className="text-xs font-mono font-bold text-slate-100 tracking-wider">
                  {certificate.verificationId}
                </div>
                <div className="text-[9px] text-slate-400 flex items-center gap-0.5 group-hover:text-[#FF8F00] transition">
                  <span>Click to Authenticate</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
