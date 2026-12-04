import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, AlertOctagon, Search, Copy, ExternalLink, Calendar, Award } from 'lucide-react';
import { AnimatedCertificate } from '../Certificate/AnimatedCertificate';

export function VerificationPage({ initialVerificationId, onSelectCertificate }) {
  const [searchId, setSearchId] = useState(initialVerificationId || 'ACH-2026-HI-8891W');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const fetchVerification = async (idToSearch) => {
    if (!idToSearch) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/verify/${idToSearch.trim()}`);
      const data = await res.json();

      if (data.success && data.certificate) {
        setResult(data);
        if (typeof window !== 'undefined' && window.history?.replaceState) {
          window.history.replaceState(null, '', `/verify/${data.certificate.verificationId}`);
        }
      } else {
        setResult(null);
        setError(data.error || 'Verification code not found in cryptographic registry.');
      }
    } catch (err) {
      setError('Error communicating with verification node: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialVerificationId) {
      setSearchId(initialVerificationId);
      fetchVerification(initialVerificationId);
    } else {
      fetchVerification('ACH-2026-HI-8891W');
    }
  }, [initialVerificationId]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Verification Search Header */}
      <div className="bg-[#0B1120] border border-slate-800 rounded-2xl p-6 shadow-xl text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00E676]/15 border border-[#00E676]/30 text-[#00E676] text-xs font-mono font-bold mb-3">
          <ShieldCheck className="w-4 h-4" />
          <span>HACKINDIA PUBLIC CRYPTOGRAPHIC REGISTRY</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
          Certificate Authentication & Verification
        </h1>
        <p className="text-xs text-slate-400 max-w-xl mx-auto mt-2">
          Verify the authenticity, tamper-resistance, and achievement status of any HackIndia digital accreditation.
        </p>

        {/* Input Bar */}
        <div className="max-w-md mx-auto mt-5 flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g. ACH-2026-HI-8891W"
              className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-4 py-2.5 text-xs font-mono text-slate-100 uppercase tracking-wider focus:outline-none focus:border-[#00E676]"
            />
          </div>
          <button
            onClick={() => fetchVerification(searchId)}
            disabled={loading}
            className="px-5 py-2.5 bg-gradient-to-r from-[#FF6F00] to-[#00E676] text-black font-bold text-xs rounded-xl shadow-lg hover:opacity-95 disabled:opacity-50 transition flex items-center gap-1.5"
          >
            <Search className="w-4 h-4" />
            <span>Verify</span>
          </button>
        </div>
      </div>

      {/* Verification Status Card */}
      {result && result.certificate && (
        <div className="bg-[#0B1120] border border-emerald-500/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
          {/* Top Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-[#00E676]/60 flex items-center justify-center text-[#00E676] shadow-[0_0_15px_rgba(0,230,118,0.3)]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-100">
                    STATUS: <span className="text-[#00E676] font-mono">AUTHENTIC & VERIFIED</span>
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  ID: <span className="text-slate-200 font-bold">{result.certificate.verificationId}</span>
                </p>
              </div>
            </div>

            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg transition"
            >
              <Copy className="w-3.5 h-3.5 text-[#FF8F00]" />
              <span>{copied ? 'Link Copied!' : 'Copy Verification URL'}</span>
            </button>
          </div>

          {/* Cryptographic Ledger Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-4 text-xs border-b border-slate-800/80">
            <div>
              <span className="text-slate-500 uppercase text-[10px] font-mono">Recipient</span>
              <p className="font-semibold text-slate-200 mt-0.5">{result.certificate.recipientName}</p>
            </div>
            <div>
              <span className="text-slate-500 uppercase text-[10px] font-mono">Event</span>
              <p className="font-semibold text-slate-200 mt-0.5">{result.certificate.eventName}</p>
            </div>
            <div>
              <span className="text-slate-500 uppercase text-[10px] font-mono">Tier & Rank</span>
              <p className="font-semibold text-[#00E676] mt-0.5">{result.certificate.rank}</p>
            </div>
            <div>
              <span className="text-slate-500 uppercase text-[10px] font-mono">Issuance Date</span>
              <p className="font-semibold text-slate-200 mt-0.5">{result.certificate.issueDate}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400">
            <div>
              <span className="text-slate-500">SHA-256 Digest:</span>{' '}
              <span className="text-slate-300">{result.certificate.sha256Fingerprint || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}</span>
            </div>
            <div className="text-emerald-400">
              Authority: {result.verificationAuthority}
            </div>
          </div>

          {/* Live Animated Certificate Viewer */}
          <div className="mt-6 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#FF8F00]" />
                Live Animated Credential
              </span>
              {onSelectCertificate && (
                <button
                  onClick={() => onSelectCertificate(result.certificate)}
                  className="text-xs text-[#00E676] hover:underline flex items-center gap-1"
                >
                  <span>Open in Full Studio</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>
            <AnimatedCertificate certificate={result.certificate} is3DTilt={true} speed={1} />
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="bg-red-950/40 border border-red-800 rounded-2xl p-6 text-center text-xs">
          <AlertOctagon className="w-10 h-10 text-red-400 mx-auto mb-2" />
          <h3 className="text-base font-bold text-red-200">Verification Failed</h3>
          <p className="text-slate-300 mt-1">{error}</p>
          <p className="text-slate-500 text-[11px] font-mono mt-2">
            Tip: Try searching default ID: <span className="text-slate-300">ACH-2026-HI-8891W</span>
          </p>
        </div>
      )}

    </div>
  );
}
