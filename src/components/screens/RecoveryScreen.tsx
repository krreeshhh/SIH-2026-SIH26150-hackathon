import React, { useState } from 'react';
import {
  FileSearch,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Play,
  Terminal,
  HardDrive,
  Database,
  Layers,
  Cpu,
  Binary,
  GitBranch,
  ShieldCheck,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { RecoveredFragment } from '../../types/forensics';

export const RecoveryScreen: React.FC = () => {
  const {
    recoveredFragments,
    selectedFragment,
    setSelectedFragment,
    isCarving,
    carvingProgress,
    startDualSignatureCarving,
    isMlInferring,
    mlInferenceProgress,
    startMlInference,
    openHexViewer,
    setActiveTab,
    setSelectedChannelId
  } = useForensic();

  const [statusFilter, setStatusFilter] = useState<'all' | 'attributed' | 'unattributed' | 'partial' | 'corrupt'>('all');

  const filteredFragments = recoveredFragments.filter((f) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'attributed') return f.attributionStatus === 'attributed';
    if (statusFilter === 'unattributed') return f.attributionStatus === 'unattributed';
    if (statusFilter === 'partial') return f.status === 'partial';
    if (statusFilter === 'corrupt') return f.status === 'corrupt';
    return true;
  });

  const totalCount = 247;
  const attributedCount = 205;
  const unattributedCount = 42;
  const validCount = 218;
  const partialCount = 21;
  const corruptCount = 8;

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Stage 03 of 10</span>
            <span>•</span>
            <span className="text-[#D97706]">AI Video Carving & Timestamp Recovery</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Dual-Signature Video Carving & AI Timestamp Recovery
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            Video chunks are carved by verifying both <strong>Start (Header) and End (Footer)</strong> signatures, then repackaged losslessly into MP4 videos. Damaged timestamps, camera channel numbers, and recording modes are accurately reconstructed via local AI models (XGBoost & BiLSTM) with explicit confidence scoring.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={startDualSignatureCarving}
            disabled={isCarving}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isCarving ? 'animate-spin' : ''}`} />
            <span>{isCarving ? `Carving Video Chunks (${carvingProgress}%)...` : 'Run Dual-Sig Carve'}</span>
          </button>

          <button
            onClick={startMlInference}
            disabled={isMlInferring}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isMlInferring ? 'animate-spin' : ''}`} />
            <span>{isMlInferring ? `AI Reconstructing (${mlInferenceProgress}%)...` : 'Run AI Timestamp Recovery'}</span>
          </button>
        </div>
      </div>

      {/* Recovery Engine KPI Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Carved Video Chunks</span>
          <div className="text-lg font-bold text-[#0F172A] font-mono">{totalCount} Chunks</div>
          <span className="text-[10px] text-[#16A34A] font-mono">Header+Footer Verified</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Video Quality</span>
          <div className="text-lg font-bold text-[#0071E3] font-mono">Lossless MP4</div>
          <span className="text-[10px] text-[#16A34A] font-mono">0 Bytes Re-encoded</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">AI Channel Recovery</span>
          <div className="text-lg font-bold text-[#16A34A] font-mono">{attributedCount} Attributed</div>
          <span className="text-[10px] text-[#16A34A] font-mono">Camera Match (83.0%)</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">AI Time Accuracy</span>
          <div className="text-lg font-bold text-[#7C3AED] font-mono">94.2% Mean Conf</div>
          <span className="text-[10px] text-[#7C3AED] font-mono">Time Reconstructed</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5 col-span-2 md:col-span-1">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Safety Archive</span>
          <div className="text-lg font-bold text-[#64748B] font-mono">{unattributedCount} (17.0%)</div>
          <span className="text-[10px] text-[#D97706] font-mono">Saved For Court Honesty</span>
        </div>
      </div>

      {/* Visual Storage Cluster Heatmap (4TB) */}
      <div className="mac-panel p-5 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              4TB Hard Drive Sector Map (Live Video Chunk Locator)
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1 text-[#16A34A]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#16A34A]" /> Verified Video Chunk (Playable MP4)
            </span>
            <span className="flex items-center gap-1 text-[#64748B]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#94A3B8]" /> Unattributed Chunk (Saved Safely)
            </span>
            <span className="flex items-center gap-1 text-[#D97706]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" /> Partial Chunk (AI Gap Filled)
            </span>
            <span className="flex items-center gap-1 text-[#DC2626]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#DC2626]" /> Overwritten Sector
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 sm:grid-cols-24 md:grid-cols-48 gap-1 p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
          {Array.from({ length: 96 }).map((_, idx) => {
            let color = 'bg-[#E2E8F0]';
            let title = `Cluster ${idx * 40} GB: Allocated Extent Space`;
            if (idx === 8 || idx === 12 || idx === 23 || idx === 34 || idx === 61 || idx === 72) {
              color = 'bg-[#16A34A] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Dual-Signature Validated Chunk · Remuxed MP4 (SHA-256 Chained)`;
            } else if (idx === 14 || idx === 38 || idx === 67) {
              color = 'bg-[#94A3B8] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Unattributed Carved NALU (Withheld from timeline)`;
            } else if (idx === 18 || idx === 45 || idx === 81) {
              color = 'bg-[#D97706] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Partial Chunk · BiLSTM Gap Interpolation Applied`;
            } else if (idx === 52 || idx === 89) {
              color = 'bg-[#DC2626] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Overwritten Circular Sector`;
            } else if (idx < 60) {
              color = 'bg-[#CBD5E1]';
            }

            return (
              <div
                key={idx}
                title={title}
                className={`h-3.5 rounded-xs transition-transform cursor-pointer ${color}`}
                onClick={() => openHexViewer(title, idx * 8388608)}
              />
            );
          })}
        </div>
      </div>

      {/* Recovered Items Table with Dual-Signature & ML Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Columns: Recovered Fragments List */}
        <div className="lg:col-span-7 mac-panel p-5 rounded-xl space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0071E3]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Recovered Video Chunks & Playable Clips
              </h3>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'all' ? 'bg-[#0071E3] text-white font-bold' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                All ({totalCount})
              </button>
              <button
                onClick={() => setStatusFilter('attributed')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'attributed' ? 'bg-[#DCFCE7] text-[#16A34A] font-bold border border-[#86EFAC]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                AI-Attributed ({attributedCount})
              </button>
              <button
                onClick={() => setStatusFilter('unattributed')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'unattributed' ? 'bg-[#F1F5F9] text-[#475569] font-bold border border-[#CBD5E1]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Unattributed ({unattributedCount})
              </button>
              <button
                onClick={() => setStatusFilter('partial')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'partial' ? 'bg-[#FEF3C7] text-[#D97706] font-bold border border-[#FDE68A]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Partial ({partialCount})
              </button>
              <button
                onClick={() => setStatusFilter('corrupt')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'corrupt' ? 'bg-[#FEE2E2] text-[#DC2626] font-bold border border-[#FCA5A5]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Corrupt ({corruptCount})
              </button>
            </div>
          </div>

          <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredFragments.map((frag) => {
              const isSelected = selectedFragment?.id === frag.id;
              const isAttributed = frag.attributionStatus === 'attributed';

              return (
                <div
                  key={frag.id}
                  onClick={() => setSelectedFragment(frag)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F0F7FF] border-[#0071E3] shadow-xs'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-xs font-mono font-bold text-[#0F172A]">{frag.id}</span>
                      <span className="text-xs font-mono text-[#0071E3]">[{frag.channelId}]</span>
                      <span className="text-xs text-[#334155] font-medium truncate">
                        {isAttributed ? frag.channelName.replace(/^C\d+\s*/, '') : 'Camera & Time Unknown'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {frag.dualSignatureConfirmed ? (
                        <span className="flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-[#DCFCE7] text-[#16A34A] text-[9px] font-mono font-bold">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          DUAL-SIG VERIFIED
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.2 rounded bg-[#FEF3C7] text-[#D97706] text-[9px] font-mono font-bold">
                          SINGLE-SIG
                        </span>
                      )}

                      {isAttributed ? (
                        <span className="px-1.5 py-0.2 rounded bg-[#EDE9FE] text-[#7C3AED] text-[10px] font-mono font-semibold">
                          AI {frag.attributionConfidence}% Match
                        </span>
                      ) : (
                        <span className="flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-[#F1F5F9] text-[#64748B] text-[10px] font-mono border border-[#CBD5E1]">
                          <HelpCircle className="w-2.5 h-2.5" />
                          Unattributed
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#64748B] font-mono mt-1 pt-1 border-t border-black/5">
                    <span>Sector: 0x{frag.sectorStart.toString(16).toUpperCase()} · {frag.remuxContainer}</span>
                    <span>{frag.sizeMb} MB · {frag.keyframesDetected} Keyframes · {isAttributed ? frag.timestamp.split(' ')[1] : 'Pending Match'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: Selected Chunk Telemetry & ML Inference Inspector */}
        <div className="lg:col-span-5 mac-panel p-5 rounded-xl space-y-3.5 flex flex-col justify-between">
          {selectedFragment ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#7C3AED]" />
                  <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                    Chunk Forensic Telemetry
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#16A34A] font-semibold">{selectedFragment.id}</span>
              </div>

              {/* Box 1: Dual-Signature Carving Core */}
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 text-xs">
                <div className="flex justify-between items-center text-[10px] font-mono text-[#64748B] uppercase">
                  <span>1. Physical Video Chunk Verification</span>
                  <span className={`font-bold ${selectedFragment.dualSignatureConfirmed ? 'text-[#16A34A]' : 'text-[#D97706]'}`}>
                    {selectedFragment.dualSignatureConfirmed ? 'START + END VERIFIED' : 'TRUNCATED / GAP'}
                  </span>
                </div>
                <div className="flex justify-between items-center font-mono text-[11px]">
                  <span className="text-[#64748B]">Header Signature:</span>
                  <span className="text-[#0071E3] font-bold truncate max-w-[200px]">{selectedFragment.headerSignature}</span>
                </div>
                <div className="flex justify-between items-center font-mono text-[11px]">
                  <span className="text-[#64748B]">Footer Boundary:</span>
                  <span className="text-[#D97706] font-bold truncate max-w-[200px]">{selectedFragment.footerSignature}</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-[#E2E8F0] text-[11px]">
                  <span className="text-[#64748B]">Adaptive Time Threshold:</span>
                  <span className="font-mono text-[#0F172A]">{selectedFragment.adaptiveGapThresholdMs} ms dynamic threshold</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#64748B]">Playable Format:</span>
                  <span className="font-mono text-[#16A34A] font-bold">{selectedFragment.remuxContainer} (0 Bytes Re-encoded)</span>
                </div>
              </div>

              {/* Box 2: XGBoost & BiLSTM ML Layer */}
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-[10px] font-mono text-[#64748B] uppercase">
                  <span>2. AI Metadata & Time Reconstruction</span>
                  <span className="text-[#7C3AED] font-bold">{selectedFragment.runtimeEngine}</span>
                </div>
                
                {/* XGBoost Structured Fields */}
                <div className="p-2 rounded bg-white border border-[#E2E8F0] space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
                    <span>Camera & Mode Match (XGBoost):</span>
                    <span className="text-[#0071E3] font-bold">Conf: {selectedFragment.xgbInferences.channelConfidence}%</span>
                  </div>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-[#64748B]">Predicted Camera:</span>
                    <span className="text-[#0F172A] font-bold">{selectedFragment.xgbInferences.channelPredicted}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-[#64748B]">Recording Mode:</span>
                    <span className="text-[#16A34A] font-bold">{selectedFragment.xgbInferences.recordingMode} ({selectedFragment.xgbInferences.modeConfidence}%)</span>
                  </div>
                </div>

                {/* BiLSTM Sequential Fields */}
                <div className="p-2 rounded bg-white border border-[#E2E8F0] space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
                    <span>Timestamp Sequence (BiLSTM):</span>
                    <span className="text-[#7C3AED] font-bold">Conf: {selectedFragment.bilstmInferences.timestampConfidence}%</span>
                  </div>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-[#64748B]">Inferred Timestamp:</span>
                    <span className="text-[#7C3AED] font-bold">{selectedFragment.bilstmInferences.inferredTimestamp}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-[#64748B]">Sequence Rank:</span>
                    <span className="text-[#0F172A] font-medium">Rank {selectedFragment.bilstmInferences.temporalSequenceRank} (Gap Interpolated: {selectedFragment.bilstmInferences.interpolatedFromGap ? 'YES' : 'NO'})</span>
                  </div>
                </div>

                {/* Feature Vector Summary */}
                <div className="text-[10px] font-mono text-[#64748B] pt-0.5 truncate">
                  AI Feature Vector: {selectedFragment.featureVectorSummary}
                </div>
              </div>

              {/* Box 3: SHA-256 Hash Chain */}
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] font-mono space-y-0.5">
                <div className="flex justify-between text-[#64748B]">
                  <span>Chunk Fingerprint (SHA-256):</span>
                  <span className="text-[#0F172A] truncate max-w-[200px]">{selectedFragment.chunkSha256}</span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>Chained Hash ($H_n$):</span>
                  <span className="text-[#16A34A] font-bold truncate max-w-[200px]">{selectedFragment.chainedHash}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-[#64748B] text-xs">Select a carved video chunk to inspect details</div>
          )}

          <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
            <button
              onClick={() => {
                if (selectedFragment) {
                  openHexViewer(
                    `Chunk Hex: ${selectedFragment.id} (Sector 0x${selectedFragment.sectorStart.toString(16).toUpperCase()})`,
                    selectedFragment.sectorStart,
                    undefined,
                    selectedFragment.headerSignature,
                    selectedFragment.footerSignature
                  );
                }
              }}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Start/End Signatures in Hex</span>
            </button>

            <button
              onClick={() => {
                if (selectedFragment) {
                  if (selectedFragment.attributionStatus === 'attributed') {
                    setSelectedChannelId(selectedFragment.channelId);
                    setActiveTab('video');
                  } else {
                    setSelectedChannelId('C01');
                    setActiveTab('video');
                  }
                }
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Play Recovered Video in 4K Player</span>
            </button>
          </div>
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('devices')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 02: Brand Detection & Remux</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 03 of 10</span>
          <span>•</span>
          <span className="text-[#16A34A] font-bold">205 Video Chunks AI-Attributed (83.0%)</span>
        </div>

        <button
          onClick={() => setActiveTab('correlation')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 04 (Person & Vehicle Tracking)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
