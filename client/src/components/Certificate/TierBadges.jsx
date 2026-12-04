import React from 'react';
import { Award, Trophy, Star, ShieldCheck, Flame, Sparkles } from 'lucide-react';

export function TierBadge({ tier = 'winner', rank = '1st Place' }) {
  const tierKey = (tier || 'participant').toLowerCase().replace(/\s+/g, '_');

  if (tierKey === 'winner') {
    return (
      <div className="relative flex items-center justify-center group">
        {/* Ambient Glow */}
        <div className="absolute -inset-2 bg-gradient-to-r from-[#FF6F00] via-[#FFD700] to-[#00E676] rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse"></div>

        {/* Outer Rotating Celestial Ring */}
        <div className="relative w-24 h-24 rounded-full border-2 border-dashed border-[#FFD700]/60 flex items-center justify-center animate-spin-slow">
          <div className="absolute top-0 w-2 h-2 bg-[#FF6F00] rounded-full shadow-[0_0_8px_#FF6F00]"></div>
          <div className="absolute bottom-0 w-2 h-2 bg-[#00E676] rounded-full shadow-[0_0_8px_#00E676]"></div>
          <div className="absolute left-0 w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_8px_#FFD700]"></div>
          <div className="absolute right-0 w-2 h-2 bg-[#FF8F00] rounded-full shadow-[0_0_8px_#FF8F00]"></div>
        </div>

        {/* Central Core Emblem */}
        <div className="absolute w-20 h-20 rounded-full bg-gradient-to-b from-[#1C1917] to-[#0C0A09] border-2 border-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.5)] flex flex-col items-center justify-center overflow-hidden">
          {/* Shimmer sweep */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <Trophy className="w-8 h-8 text-[#FFD700] filter drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]" />
          <span className="text-[9px] font-black tracking-widest text-[#FFE082] uppercase mt-0.5">
            GRAND WINNER
          </span>
          <div className="flex gap-0.5 mt-0.5">
            {[...Array(3)].map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 text-[#FFD700] fill-[#FFD700]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tierKey === 'runner_up') {
    return (
      <div className="relative flex items-center justify-center group">
        <div className="absolute -inset-2 bg-gradient-to-r from-slate-300 via-sky-400 to-[#00E676] rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative w-24 h-24 rounded-full border-2 border-slate-300/60 flex items-center justify-center animate-spin-slow">
          <div className="absolute top-1 w-2 h-2 bg-slate-200 rounded-full shadow-[0_0_8px_#FFF]"></div>
          <div className="absolute bottom-1 w-2 h-2 bg-[#00E676] rounded-full shadow-[0_0_8px_#00E676]"></div>
        </div>

        <div className="absolute w-20 h-20 rounded-full bg-gradient-to-b from-[#1E293B] to-[#0F172A] border-2 border-slate-300 shadow-[0_0_20px_rgba(226,232,240,0.4)] flex flex-col items-center justify-center">
          <Award className="w-8 h-8 text-slate-200 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
          <span className="text-[9px] font-black tracking-widest text-slate-300 uppercase mt-0.5">
            RUNNER UP
          </span>
          <div className="flex gap-0.5 mt-0.5">
            {[...Array(2)].map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 text-slate-300 fill-slate-300" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tierKey === 'finalist') {
    return (
      <div className="relative flex items-center justify-center group">
        <div className="absolute -inset-2 bg-gradient-to-r from-[#00E676] via-[#10B981] to-[#FF6F00] rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative w-24 h-24 rounded-full border-2 border-[#00E676]/60 flex items-center justify-center animate-spin-slow">
          <div className="absolute top-1 w-2 h-2 bg-[#00E676] rounded-full shadow-[0_0_8px_#00E676]"></div>
          <div className="absolute bottom-1 w-2 h-2 bg-[#FF6F00] rounded-full shadow-[0_0_8px_#FF6F00]"></div>
        </div>

        <div className="absolute w-20 h-20 rounded-full bg-gradient-to-b from-[#064E3B] to-[#022C22] border-2 border-[#00E676] shadow-[0_0_20px_rgba(0,230,118,0.4)] flex flex-col items-center justify-center">
          <Flame className="w-8 h-8 text-[#00E676] filter drop-shadow-[0_0_8px_#00E676]" />
          <span className="text-[9px] font-black tracking-widest text-[#A7F3D0] uppercase mt-0.5">
            FINALIST
          </span>
          <div className="flex gap-0.5 mt-0.5">
            <Sparkles className="w-3 h-3 text-[#00E676]" />
          </div>
        </div>
      </div>
    );
  }

  // Participant Default
  return (
    <div className="relative flex items-center justify-center group">
      <div className="absolute -inset-2 bg-gradient-to-r from-[#FF6F00]/50 to-[#00E676]/50 rounded-full blur-md opacity-50 group-hover:opacity-90 transition duration-500"></div>

      <div className="relative w-24 h-24 rounded-full border border-emerald-500/40 flex items-center justify-center">
        <div className="absolute top-2 w-1.5 h-1.5 bg-[#FF6F00] rounded-full"></div>
        <div className="absolute bottom-2 w-1.5 h-1.5 bg-[#00E676] rounded-full"></div>
      </div>

      <div className="absolute w-20 h-20 rounded-full bg-gradient-to-b from-[#131D31] to-[#0A0F1D] border border-emerald-500/70 shadow-[0_0_15px_rgba(0,230,118,0.25)] flex flex-col items-center justify-center">
        <ShieldCheck className="w-8 h-8 text-[#00E676]" />
        <span className="text-[8.5px] font-bold tracking-widest text-emerald-300 uppercase mt-0.5">
          PARTICIPANT
        </span>
        <span className="text-[7.5px] font-mono text-slate-400">INNOVATOR</span>
      </div>
    </div>
  );
}
