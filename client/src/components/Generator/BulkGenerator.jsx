import React, { useState } from 'react';
import { Upload, Download, FileSpreadsheet, CheckCircle2, AlertTriangle, Play, Sparkles } from 'lucide-react';
import { parseCSV, downloadSampleCSVFile } from '../../utils/csvParser';

export function BulkGenerator({ onBulkComplete }) {
  const [csvData, setCsvData] = useState([]);
  const [fileName, setFileName] = useState('');
  const [processing, setProcessing] = useState(false);
  const [completedResults, setCompletedResults] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setErrorMsg('');

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target.result;
        const parsed = parseCSV(text);
        if (parsed.length === 0) {
          setErrorMsg('No valid rows found in CSV. Please follow the sample template.');
          return;
        }
        setCsvData(parsed);
      } catch (err) {
        setErrorMsg('Failed to parse CSV file: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  const handleRunBulk = async () => {
    if (csvData.length === 0) return;
    setProcessing(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/certificates/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: csvData,
          defaultEvent: 'HackIndia National Grand Finale 2026',
          defaultIssuer: 'HackIndia Executive Jury & Antigravity Labs'
        })
      });

      const data = await response.json();
      if (data.success) {
        setCompletedResults(data.certificates);
        if (onBulkComplete) onBulkComplete(data.certificates);
      } else {
        setErrorMsg(data.error || 'Failed to generate bulk certificates.');
      }
    } catch (err) {
      setErrorMsg('Network or server error during bulk generation: ' + err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="bg-[#0B1120] border border-slate-800 rounded-2xl p-6 shadow-xl max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-4 mb-6">
        <div>
          <h2 className="text-lg font-display font-bold text-slate-100 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-[#00E676]" />
            Bulk Certificate Generation Engine
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Upload participant spreadsheets to generate hundreds of cryptographic, animated certificates with unique QR codes.
          </p>
        </div>

        <button
          onClick={downloadSampleCSVFile}
          className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 rounded-xl transition"
        >
          <Download className="w-4 h-4 text-[#FF8F00]" />
          <span>Download Sample CSV</span>
        </button>
      </div>

      {/* Upload Zone */}
      <div className="relative border-2 border-dashed border-slate-700 hover:border-[#FF6F00] transition rounded-2xl p-8 text-center bg-[#080C14]/50 mb-6">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center justify-center">
          <Upload className="w-10 h-10 text-[#00E676] mb-3 animate-bounce" />
          <p className="text-sm font-semibold text-slate-200">
            {fileName ? `Loaded: ${fileName}` : 'Drop your participant CSV here, or click to browse'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Expected headers: <span className="font-mono text-slate-300">name, email, tier, rank, project, track</span>
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 p-3 bg-red-950/60 border border-red-800 text-red-200 rounded-xl text-xs mb-4">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Preview Table */}
      {csvData.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-bold text-slate-200">
              CSV Preview: <span className="text-[#00E676]">{csvData.length} Recipients Detected</span>
            </div>

            <button
              onClick={handleRunBulk}
              disabled={processing}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF6F00] to-[#00E676] text-black font-bold text-xs rounded-xl shadow-lg hover:opacity-95 disabled:opacity-50 transition"
            >
              {processing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Minting Cryptographic Records...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" />
                  <span>Batch Generate All ({csvData.length})</span>
                </>
              )}
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#080C14] text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">Recipient Name</th>
                  <th className="py-2.5 px-3">Tier</th>
                  <th className="py-2.5 px-3">Rank Title</th>
                  <th className="py-2.5 px-3">Project</th>
                  <th className="py-2.5 px-3">Track</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-[#0B1120]">
                {csvData.slice(0, 10).map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="py-2 px-3 font-mono text-slate-500">{idx + 1}</td>
                    <td className="py-2 px-3 font-semibold text-slate-100">{row.name}</td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                        row.tier === 'winner' ? 'bg-[#FF6F00]/20 text-[#FF8F00] border border-[#FF6F00]/40' :
                        row.tier === 'runner_up' ? 'bg-slate-700/60 text-slate-200' :
                        row.tier === 'finalist' ? 'bg-[#00E676]/20 text-[#00E676] border border-[#00E676]/40' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {row.tier || 'participant'}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-slate-300">{row.rank || '-'}</td>
                    <td className="py-2 px-3 font-mono text-slate-300">{row.project || '-'}</td>
                    <td className="py-2 px-3 text-slate-400">{row.track || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {csvData.length > 10 && (
            <p className="text-[11px] font-mono text-slate-500 mt-2 text-right">
              Showing first 10 of {csvData.length} records...
            </p>
          )}
        </div>
      )}

      {/* Completed Success Summary */}
      {completedResults && (
        <div className="mt-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-600/50 text-xs">
          <div className="flex items-center gap-2 text-[#00E676] font-bold text-sm mb-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Successfully Generated & Registered {completedResults.length} Certificates!</span>
          </div>
          <p className="text-slate-300">
            All records have been cryptographically stamped with unique IDs and QR verification endpoints. You can now view or verify any of them in the platform.
          </p>
        </div>
      )}
    </div>
  );
}
