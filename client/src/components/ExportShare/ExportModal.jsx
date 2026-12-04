import React, { useState } from 'react';
import { X, Image, FileText, Video, Sparkles, Download, CheckCircle2 } from 'lucide-react';
import { exportToPNG, exportToPDF, exportAnimatedWebM } from '../../utils/exportUtils';

export function ExportModal({ certificate, isOpen, onClose }) {
  const [downloading, setDownloading] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const fileName = `Achievo_${(certificate.recipientName || 'Certificate').replace(/\s+/g, '_')}_${certificate.verificationId}`;

  const handleDownloadPNG = async () => {
    setDownloading(true);
    setProgressMsg('Rendering Ultra-HD 4K PNG...');
    try {
      await exportToPNG('achievo-certificate-container', fileName);
      setSuccessMsg('Ultra-HD PNG downloaded successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert('PNG generation failed: ' + err.message);
    } finally {
      setDownloading(false);
      setProgressMsg('');
    }
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    setProgressMsg('Compiling Print-Ready Vector PDF...');
    try {
      await exportToPDF('achievo-certificate-container', fileName);
      setSuccessMsg('Print-Ready PDF saved!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert('PDF generation failed: ' + err.message);
    } finally {
      setDownloading(false);
      setProgressMsg('');
    }
  };

  const handleDownloadWebM = async () => {
    setDownloading(true);
    setProgressMsg('Recording 3.5s cinematic looping animation...');
    setProgressPct(5);
    try {
      await exportAnimatedWebM('achievo-certificate-container', fileName, (pct, msg) => {
        setProgressPct(pct);
        setProgressMsg(msg);
      });
      setSuccessMsg('Animated Looping Video (< 3MB) downloaded successfully!');
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert('Animated video generation failed: ' + err.message);
    } finally {
      setDownloading(false);
      setProgressMsg('');
      setProgressPct(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0B1120] border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-1">
          <Download className="w-5 h-5 text-[#FF6F00]" />
          <h3 className="text-base font-display font-bold text-slate-100">
            Export Certificate Package
          </h3>
        </div>
        <p className="text-xs text-slate-400 mb-5">
          All formats are optimized to remain under 3 MB while retaining pristine visual clarity.
        </p>

        {/* Export Options */}
        <div className="space-y-3">
          
          {/* Animated Video Option */}
          <button
            onClick={handleDownloadWebM}
            disabled={downloading}
            className="w-full flex items-center justify-between p-3.5 bg-gradient-to-r from-[#FF6F00]/20 via-[#00E676]/15 to-transparent hover:from-[#FF6F00]/30 border border-[#00E676]/40 rounded-xl transition text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00E676]/20 border border-[#00E676]/50 flex items-center justify-center text-[#00E676]">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 font-bold text-xs text-slate-100">
                  <span>Cinematic Animated Video (.webm)</span>
                  <span className="px-1.5 py-0.2 bg-[#00E676] text-black text-[9px] font-black rounded">
                    &lt; 3 MB
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Smooth 3.5s loop with light sweep, glowing borders, and particle shine
                </div>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-[#FFD700] group-hover:scale-110 transition" />
          </button>

          {/* Ultra-HD PNG */}
          <button
            onClick={handleDownloadPNG}
            disabled={downloading}
            className="w-full flex items-center justify-between p-3.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-[#FF8F00]">
                <Image className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs text-slate-100">
                  Ultra-HD Image (.png)
                </div>
                <div className="text-[11px] text-slate-400">
                  2.5x high-resolution snapshot suitable for portfolio & web display
                </div>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400" />
          </button>

          {/* Print-Ready PDF */}
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="w-full flex items-center justify-between p-3.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs text-slate-100">
                  Print-Ready Vector Document (.pdf)
                </div>
                <div className="text-[11px] text-slate-400">
                  Landscape A4 layout with scannable QR verification link
                </div>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400" />
          </button>

        </div>

        {/* Progress Bar */}
        {downloading && (
          <div className="mt-5 p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs">
            <div className="flex justify-between font-mono text-slate-300 mb-1.5">
              <span>{progressMsg}</span>
              <span>{progressPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF6F00] to-[#00E676] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Success Message */}
        {successMsg && (
          <div className="mt-4 flex items-center gap-2 p-3 bg-emerald-950/60 border border-emerald-600 text-emerald-300 rounded-xl text-xs">
            <CheckCircle2 className="w-4 h-4 text-[#00E676]" />
            <span>{successMsg}</span>
          </div>
        )}

      </div>
    </div>
  );
}
