import React from 'react';
import { Shield, Sparkles, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#080C14] py-8 text-center text-xs text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-[#FF6F00] to-[#00E676] flex items-center justify-center font-bold text-black text-xs">
            A
          </div>
          <span className="font-display font-bold text-slate-200">
            Achievo – The Certificate Agent
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-[#FF8F00] font-mono text-[11px]">HackIndia Official Palette</span>
        </div>

        <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px]">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-[#00E676]" />
            Cryptographic Tamper-Proof
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
            AI-Personalized Citations
          </span>
        </div>

        <div className="text-slate-500 text-[11px]">
          Built with pride for HackIndia 2026 Grand Finale
        </div>

      </div>
    </footer>
  );
}
