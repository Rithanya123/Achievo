import React, { useState } from 'react';
import { Sparkles, Bot, Save, Wand2, Check, AlertCircle } from 'lucide-react';

export function SingleGenerator({ certificate, onUpdateCertificate, onSaveCertificate }) {
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiSuccess, setAiSuccess] = useState(false);
  const [aiSource, setAiSource] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    onUpdateCertificate({ ...certificate, [name]: value });
  };

  const handleTierChange = (tier) => {
    let rank = 'Hackathon Participant';
    let theme = 'cyber-neon';
    if (tier === 'winner') {
      rank = '1st Place – Grand Champions';
      theme = 'cyber-saffron';
    } else if (tier === 'runner_up') {
      rank = '2nd Place – Silver Laureate';
      theme = 'cyber-silver';
    } else if (tier === 'finalist') {
      rank = 'Top 10 Finalist Selection';
      theme = 'cyber-emerald';
    }

    onUpdateCertificate({
      ...certificate,
      tier,
      rank,
      theme
    });
  };

  const handleGenerateAiCitation = async () => {
    setLoadingAi(true);
    setAiSuccess(false);

    try {
      const response = await fetch('/api/ai/personalize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientName: certificate.recipientName,
          projectTitle: certificate.projectTitle,
          track: certificate.track,
          tier: certificate.tier,
          eventName: certificate.eventName
        })
      });

      const data = await response.json();
      if (data.success && data.citation) {
        onUpdateCertificate({
          ...certificate,
          citation: data.citation
        });
        setAiSource(data.source || 'openai-gpt');
        setAiSuccess(true);
        setTimeout(() => setAiSuccess(false), 4500);
      }
    } catch (err) {
      console.error('AI Personalization error:', err);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="bg-[#0B1120] border border-slate-800 rounded-2xl p-6 shadow-xl max-w-4xl mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-display font-bold text-slate-100">
              AI Certificate Personalizer & Studio
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#FF6F00]/20 text-[#FF8F00] text-[10px] font-bold font-mono border border-[#FF6F00]/30">
              Live Preview
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Craft customized, cinema-grade certificates powered by OpenAI and HackIndia brand aesthetics.
          </p>
        </div>

        <button
          onClick={onSaveCertificate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF6F00] to-[#00E676] text-black font-bold text-xs rounded-xl shadow-lg hover:opacity-95 transition"
        >
          <Save className="w-4 h-4" />
          <span>Save & Register</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Recipient Name */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Participant / Recipient Name *
          </label>
          <input
            type="text"
            name="recipientName"
            value={certificate.recipientName || ''}
            onChange={handleChange}
            placeholder="e.g. Aarav Sharma"
            className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#FF6F00]"
          />
        </div>

        {/* Recipient Email */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="recipientEmail"
            value={certificate.recipientEmail || ''}
            onChange={handleChange}
            placeholder="e.g. participant@domain.com"
            className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00E676]"
          />
        </div>

        {/* Achievement Tier Selection */}
        <div className="md:col-span-2">
          <label className="block text-slate-300 font-semibold mb-1.5">
            Achievement Tier *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'winner', label: '🏆 Winner', desc: '1st Place Grand Champion', border: 'hover:border-[#FFD700]' },
              { id: 'runner_up', label: '🥈 Runner-Up', desc: '2nd Place Silver Laureate', border: 'hover:border-slate-300' },
              { id: 'finalist', label: '🌟 Finalist', desc: 'Top 10 National Selection', border: 'hover:border-[#00E676]' },
              { id: 'participant', label: '🎖️ Participant', desc: 'Honorary Innovator', border: 'hover:border-emerald-500' }
            ].map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTierChange(t.id)}
                className={`p-3 rounded-xl border text-left transition ${
                  certificate.tier === t.id
                    ? 'bg-[#FF6F00]/15 border-[#FF6F00] text-white shadow-md'
                    : `bg-[#080C14] border-slate-800 text-slate-400 ${t.border}`
                }`}
              >
                <div className="font-bold text-xs text-slate-200">{t.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{t.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Rank Label */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Rank / Honor Title
          </label>
          <input
            type="text"
            name="rank"
            value={certificate.rank || ''}
            onChange={handleChange}
            placeholder="e.g. 1st Place – Grand Champions"
            className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#FF6F00]"
          />
        </div>

        {/* Hackathon Track */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Hackathon Track / Domain
          </label>
          <input
            type="text"
            name="track"
            value={certificate.track || ''}
            onChange={handleChange}
            placeholder="e.g. Autonomous AI & Web3 Security"
            className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00E676]"
          />
        </div>

        {/* Project Title */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Project / Solution Title
          </label>
          <input
            type="text"
            name="projectTitle"
            value={certificate.projectTitle || ''}
            onChange={handleChange}
            placeholder="e.g. SentinelAI – Real-Time Interceptor"
            className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#FF6F00]"
          />
        </div>

        {/* Event Name */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Event Name
          </label>
          <input
            type="text"
            name="eventName"
            value={certificate.eventName || ''}
            onChange={handleChange}
            placeholder="HackIndia National Innovation Grand Finale 2026"
            className="w-full bg-[#080C14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00E676]"
          />
        </div>

        {/* AI Citation Generator Box */}
        <div className="md:col-span-2 bg-[#080C14] p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
              <Bot className="w-4 h-4 text-[#00E676]" />
              <span>AI-Personalized Citation & Commendation</span>
            </div>

            <button
              type="button"
              onClick={handleGenerateAiCitation}
              disabled={loadingAi}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#FF6F00] via-[#FF8F00] to-[#00E676] text-black font-bold text-xs rounded-lg shadow hover:opacity-95 disabled:opacity-50 transition"
            >
              {loadingAi ? (
                <>
                  <Wand2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Generating with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Citation with AI</span>
                </>
              )}
            </button>
          </div>

          <textarea
            name="citation"
            rows={3}
            value={certificate.citation || ''}
            onChange={handleChange}
            placeholder="Click 'Generate Citation with AI' to compose an inspiring commendation..."
            className="w-full bg-[#0B1120] border border-slate-700 rounded-xl p-3 text-slate-200 text-xs focus:outline-none focus:border-[#FF6F00] leading-relaxed"
          />

          {aiSuccess && (
            <div className="flex items-center justify-between text-[11px] font-mono mt-2 p-2 rounded-lg bg-emerald-950/60 border border-emerald-600/50 text-[#00E676]">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#00E676]" />
                <span>Citation personalized successfully based on project and track!</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#00E676]/20 border border-[#00E676]/40 text-[10px] font-bold">
                {aiSource === 'openai-gpt' ? '🤖 Live OpenAI (gpt-4o-mini)' : '⚡ Smart Neural Engine'}
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
