import React from 'react';
import { RotateCcw, Volume2, VolumeX, Eye, Maximize2, Zap, Sliders, Sparkles } from 'lucide-react';
import { sfx } from '../../utils/soundEffects';

export function CertificateControls({
  onReplay,
  is3DTilt,
  setIs3DTilt,
  isLightSweep,
  setIsLightSweep,
  isMuted,
  setIsMuted,
  speed,
  setSpeed,
  currentTier,
  onTierChange,
  onFullscreen
}) {
  const handleMuteToggle = () => {
    const muted = sfx.toggleMute();
    setIsMuted(muted);
  };

  const handleReplayClick = () => {
    sfx.playFanfare();
    if (onReplay) onReplay();
  };

  const handleSweepPulse = () => {
    sfx.playLightSweep();
    setIsLightSweep(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 bg-[#0B1120]/80 backdrop-blur-md border border-slate-800/80 p-3.5 rounded-2xl shadow-xl">
      {/* Tier Preset Switchers */}
      <div className="flex items-center gap-1.5 bg-[#080C14] p-1 rounded-xl border border-slate-800">
        <span className="text-[11px] font-semibold text-slate-400 px-2 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-[#FF6F00]" /> Tier:
        </span>
        {[
          { id: 'winner', label: '🏆 Winner', color: 'hover:text-[#FFD700]' },
          { id: 'runner_up', label: '🥈 Runner-Up', color: 'hover:text-slate-200' },
          { id: 'finalist', label: '🌟 Finalist', color: 'hover:text-[#00E676]' },
          { id: 'participant', label: '🎖️ Participant', color: 'hover:text-emerald-400' }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => onTierChange(t.id)}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              currentTier === t.id
                ? 'bg-gradient-to-r from-[#FF6F00] to-[#00E676] text-black font-bold shadow-md'
                : `text-slate-300 hover:bg-slate-800/80 ${t.color}`
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Cinematic Controls */}
      <div className="flex items-center gap-2">
        {/* Replay Sequence */}
        <button
          onClick={handleReplayClick}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/70 hover:bg-slate-700/80 text-xs font-medium text-slate-200 rounded-lg border border-slate-700 transition"
          title="Replay cinematic entrance reveal"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#00E676]" />
          <span>Replay Reveal</span>
        </button>

        {/* 3D Tilt Toggle */}
        <button
          onClick={() => setIs3DTilt(!is3DTilt)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition ${
            is3DTilt
              ? 'bg-[#FF6F00]/20 border-[#FF6F00] text-[#FF8F00]'
              : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
          title="Toggle 3D Gyro/Tilt effect on hover"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>3D Tilt: {is3DTilt ? 'ON' : 'OFF'}</span>
        </button>

        {/* Light Sweep Pulse */}
        <button
          onClick={handleSweepPulse}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition ${
            isLightSweep
              ? 'bg-[#00E676]/20 border-[#00E676] text-[#00E676]'
              : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
          title="Cinematic left-to-right light sweep"
        >
          <Zap className="w-3.5 h-3.5 text-[#FF6F00]" />
          <span>Light Sweep</span>
        </button>

        {/* Speed Selector */}
        <select
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="bg-slate-800/90 text-xs text-slate-200 border border-slate-700 rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00E676]"
          title="Animation speed"
        >
          <option value={0.75}>0.75x Slow-mo</option>
          <option value={1}>1.0x Normal</option>
          <option value={1.5}>1.5x Swift</option>
        </select>

        {/* Audio Mute/Unmute */}
        <button
          onClick={handleMuteToggle}
          className="p-1.5 bg-slate-800/70 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition"
          title={isMuted ? 'Unmute cinematic audio' : 'Mute audio'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#00E676]" />}
        </button>

        {/* Fullscreen */}
        {onFullscreen && (
          <button
            onClick={onFullscreen}
            className="p-1.5 bg-slate-800/70 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition"
            title="Fullscreen presentation mode"
          >
            <Maximize2 className="w-4 h-4 text-[#FF8F00]" />
          </button>
        )}
      </div>
    </div>
  );
}
