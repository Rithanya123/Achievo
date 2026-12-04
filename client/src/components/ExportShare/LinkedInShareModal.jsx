import React, { useState } from 'react';
import { X, Share2, Copy, Check, ExternalLink, Linkedin } from 'lucide-react';

export function LinkedInShareModal({ certificate, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const verifyUrl = `${window.location.origin}/verify/${certificate.verificationId}`;

  const postText = `🚀 Honored and thrilled to share that our team won ${certificate.rank || 'an award'} at ${certificate.eventName || 'HackIndia 2026'}!

💡 Project: ${certificate.projectTitle}
🎯 Track: ${certificate.track}
🏆 Citation: "${certificate.citation}"

Proud to hold this cryptographic, verified digital accreditation.
🔍 Authenticate Credential: ${verifyUrl}

#HackIndia #AI #Innovation #Web3 #Hackathon #Achievo #EngineeringExcellence #TechIndia`;

  const handleCopy = () => {
    navigator.clipboard.writeText(postText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleLinkedInDirectShare = () => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verifyUrl)}`;
    window.open(linkedInUrl, '_blank', 'width=600,height=600');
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
          <Linkedin className="w-5 h-5 text-[#0A66C2]" />
          <h3 className="text-base font-display font-bold text-slate-100">
            Share Achievement on LinkedIn
          </h3>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          Celebrate your HackIndia milestone with an engaging, pre-formatted announcement post and verified badge link.
        </p>

        {/* Post Preview Box */}
        <div className="bg-[#080C14] border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 font-sans leading-relaxed mb-4 max-h-56 overflow-y-auto whitespace-pre-wrap">
          {postText}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 rounded-xl transition"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#00E676]" />
                <span className="text-[#00E676]">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#FF8F00]" />
                <span>Copy Post & Hashtags</span>
              </>
            )}
          </button>

          <button
            onClick={handleLinkedInDirectShare}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-xs font-bold text-white rounded-xl shadow-lg transition"
          >
            <Linkedin className="w-4 h-4" />
            <span>Share on LinkedIn</span>
            <ExternalLink className="w-3 h-3 opacity-75" />
          </button>
        </div>

      </div>
    </div>
  );
}
