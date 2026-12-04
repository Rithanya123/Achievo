import React from 'react';
import { Award, ShieldCheck, Sparkles, Layers, FileSpreadsheet, Search } from 'lucide-react';

export function Navbar({ activeTab, setActiveTab, onOpenVerificationSearch }) {
  const navItems = [
    { id: 'certificate', label: 'Animated Certificate', icon: Sparkles },
    { id: 'generator', label: 'AI Generator', icon: Award },
    { id: 'bulk', label: 'Bulk CSV Batch', icon: FileSpreadsheet },
    { id: 'verify', label: 'Public Verification', icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#080C14]/85 border-b border-slate-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('certificate')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6F00] via-[#FF8F00] to-[#00E676] p-0.5 shadow-[0_0_15px_rgba(255,111,0,0.5)] group-hover:shadow-[0_0_22px_rgba(0,230,118,0.6)] transition-all">
            <div className="w-full h-full bg-[#080C14] rounded-[10px] flex items-center justify-center font-display font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] to-[#00E676]">
              A
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-lg tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF6F00] group-hover:to-[#00E676] transition-all">
                Achievo
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FF6F00]/20 text-[#FF8F00] border border-[#FF6F00]/40 font-bold">
                AGENT
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-400">
              Turn Achievements Into Experiences
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#0F172A]/80 p-1 rounded-xl border border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FF6F00] to-[#00E676] text-black shadow-lg font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-[#00E676]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setActiveTab('verify');
              if (onOpenVerificationSearch) onOpenVerificationSearch();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800/80 hover:bg-slate-700/80 text-emerald-400 border border-emerald-500/30 rounded-xl transition shadow-sm"
          >
            <Search className="w-3.5 h-3.5 text-[#00E676]" />
            <span className="hidden sm:inline">Verify ID</span>
          </button>

          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
            <span>HackIndia 2026 Ready</span>
          </div>
        </div>

      </div>

      {/* Mobile Nav */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-800/80 py-2 px-2 bg-[#0B1120]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-lg ${
                isActive ? 'text-[#FF8F00]' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
