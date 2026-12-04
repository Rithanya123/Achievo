import React from 'react';
import { Shield, Lock } from 'lucide-react';

export function SecurityGuilloche({ verificationId, sha256Fingerprint }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-5 overflow-hidden">
      {/* Precision Corner Safety Brackets */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#FF6F00]/50 rounded-tl-lg flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-[#FF6F00] rounded-full shadow-[0_0_6px_#FF6F00] -translate-x-1.5 -translate-y-1.5"></div>
      </div>
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#00E676]/50 rounded-tr-lg flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full shadow-[0_0_6px_#00E676] translate-x-1.5 -translate-y-1.5"></div>
      </div>
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#00E676]/50 rounded-bl-lg flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full shadow-[0_0_6px_#00E676] -translate-x-1.5 translate-y-1.5"></div>
      </div>
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#FF6F00]/50 rounded-br-lg flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-[#FF6F00] rounded-full shadow-[0_0_6px_#FF6F00] translate-x-1.5 translate-y-1.5"></div>
      </div>

      {/* Micro-printed Security Rosette Watermark */}
      <div className="absolute right-12 bottom-12 w-44 h-44 rounded-full border border-dashed border-[#FF6F00]/20 flex items-center justify-center opacity-30 select-none">
        <div className="w-36 h-36 rounded-full border border-[#00E676]/25 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full border border-[#FFD700]/25 flex items-center justify-center">
            <Shield className="w-12 h-12 text-[#FF6F00]/30" />
          </div>
        </div>
      </div>

      {/* Security Microtext Ribbon at Bottom Edge */}
      <div className="absolute bottom-1 inset-x-8 flex justify-between items-center text-[7.5px] font-mono tracking-widest text-slate-500/70 uppercase select-none">
        <div className="flex items-center gap-1">
          <Lock className="w-2.5 h-2.5 text-[#00E676]" />
          <span>HACKINDIA SECURE CRYPTOGRAPHIC ATTESTATION • IMMUTABLE RECORD</span>
        </div>
        <div className="hidden sm:block">
          <span>SHA-256: {sha256Fingerprint ? sha256Fingerprint.slice(0, 16) + '...' : 'VERIFIED'}</span>
        </div>
        <div>
          <span>ID: {verificationId || 'ACH-2026-HI'}</span>
        </div>
      </div>
    </div>
  );
}
