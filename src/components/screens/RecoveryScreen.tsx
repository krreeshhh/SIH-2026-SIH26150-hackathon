import React, { useState } from 'react';
import {
  FileSearch,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Play,
  Terminal,
  HardDrive,
  Database
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { RecoveredFragment } from '../../types/forensics';

export const RecoveryScreen: React.FC = () => {
  const {
    recoveredFragments,
    selectedFragment,
    setSelectedFragment,
    isRecovering,
    recoveryProgress,
    startRecoveryScan,
    openHexViewer,
    setActiveTab,
    setSelectedChannelId
  } = useForensic();

  const [statusFilter, setStatusFilter] = useState<'all' | 'valid' | 'partial' | 'corrupt'>('all');

  const filteredFragments = recoveredFragments.filter((f) => {
    if (statusFilter === 'all') return true;
    return f.status === statusFilter;
  });

  const validCount = 218;
  const partialCount = 21;
  const corruptCount = 8;

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Module 03</span>
            <span>•</span>
            <span className="text-[#D97706]">Unallocated Space Stream Carver</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Deleted Evidence Recovery & ML Stream Validation
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={startRecoveryScan}
            disabled={isRecovering}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs shadow-xs transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRecovering ? 'animate-spin' : ''}`} />
            <span>{isRecovering ? `Carving Streams (${recoveryProgress}%)...` : 'Run Deep Cluster Carve'}</span>
          </button>
        </div>
      </div>

      {/* Recovery Engine KPI Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Storage Scanned</span>
          <div className="text-lg font-bold text-[#0F172A] font-mono">4.0 TB</div>
          <span className="text-[10px] text-[#16A34A] font-mono">100% Analyzed</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Recovered Streams</span>
          <div className="text-lg font-bold text-[#0071E3] font-mono">247 Clips</div>
          <span className="text-[10px] text-[#64748B] font-mono">NALU Slices Carved</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Valid Streams</span>
          <div className="text-lg font-bold text-[#16A34A] font-mono">{validCount} (88.3%)</div>
          <span className="text-[10px] text-[#16A34A] font-mono">Keyframes Intact</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">Partial / Corrupt</span>
          <div className="text-lg font-bold text-[#D97706] font-mono">{partialCount + corruptCount} Clips</div>
          <span className="text-[10px] text-[#DC2626] font-mono">{corruptCount} Overwritten</span>
        </div>

        <div className="mac-panel p-3.5 rounded-xl space-y-0.5 col-span-2 md:col-span-1">
          <span className="text-[10px] text-[#64748B] uppercase font-mono block">ML Confidence</span>
          <div className="text-lg font-bold text-[#7C3AED] font-mono">94.2%</div>
          <span className="text-[10px] text-[#7C3AED] font-mono">Neural Score</span>
        </div>
      </div>

      {/* Visual Storage Map (Heatmap of 4TB Clusters & Fragment Locations) */}
      <div className="mac-panel p-5 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              4TB Physical Storage Cluster Map
            </h2>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1 text-[#16A34A]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#16A34A]" /> Valid Stream
            </span>
            <span className="flex items-center gap-1 text-[#D97706]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" /> Partial Fragment
            </span>
            <span className="flex items-center gap-1 text-[#DC2626]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#DC2626]" /> Overwritten
            </span>
            <span className="flex items-center gap-1 text-[#64748B]">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#E2E8F0]" /> Allocated
            </span>
          </div>
        </div>

        {/* Minimalist cluster grid */}
        <div className="grid grid-cols-12 sm:grid-cols-24 md:grid-cols-48 gap-1 p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
          {Array.from({ length: 96 }).map((_, idx) => {
            let color = 'bg-[#E2E8F0]';
            let title = `Cluster ${idx * 40} GB: Allocated`;
            if (idx === 8 || idx === 12 || idx === 23 || idx === 34 || idx === 61 || idx === 72) {
              color = 'bg-[#16A34A] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Valid Recovered Video (HIKFAT Carve)`;
            } else if (idx === 18 || idx === 45 || idx === 81) {
              color = 'bg-[#D97706] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Partial Stream Fragment`;
            } else if (idx === 52 || idx === 89) {
              color = 'bg-[#DC2626] hover:opacity-80';
              title = `Cluster ${idx * 40} GB: Overwritten Block`;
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

      {/* Recovered Items Table with ML Validation & Fragment Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Columns: Recovered Fragments List */}
        <div className="lg:col-span-7 mac-panel p-5 rounded-xl space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0071E3]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Recovered Streams
              </h3>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-1 text-[11px] font-mono">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  statusFilter === 'all' ? 'bg-[#0071E3] text-white font-bold' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                All (247)
              </button>
              <button
                onClick={() => setStatusFilter('valid')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  statusFilter === 'valid' ? 'bg-[#DCFCE7] text-[#16A34A] font-bold border border-[#86EFAC]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Valid (218)
              </button>
              <button
                onClick={() => setStatusFilter('partial')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  statusFilter === 'partial' ? 'bg-[#FEF3C7] text-[#D97706] font-bold border border-[#FDE68A]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Partial (21)
              </button>
              <button
                onClick={() => setStatusFilter('corrupt')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  statusFilter === 'corrupt' ? 'bg-[#FEE2E2] text-[#DC2626] font-bold border border-[#FCA5A5]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Corrupt (8)
              </button>
            </div>
          </div>

          <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1">
            {filteredFragments.map((frag) => {
              const isSelected = selectedFragment?.id === frag.id;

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
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#0F172A]">{frag.id}</span>
                      <span className="text-xs font-mono text-[#0071E3]">[{frag.channelId}]</span>
                      <span className="text-xs text-[#334155] font-medium">{frag.channelName.replace(/^C\d+\s*/, '')}</span>
                    </div>

                    {frag.status === 'valid' ? (
                      <span className="flex items-center gap-1 px-1.5 py-0.2 rounded bg-[#DCFCE7] text-[#16A34A] text-[10px] font-mono font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        VALID ({frag.mlConfidence}%)
                      </span>
                    ) : frag.status === 'partial' ? (
                      <span className="flex items-center gap-1 px-1.5 py-0.2 rounded bg-[#FEF3C7] text-[#D97706] text-[10px] font-mono font-semibold">
                        <AlertTriangle className="w-3 h-3" />
                        PARTIAL ({frag.mlConfidence}%)
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-1.5 py-0.2 rounded bg-[#FEE2E2] text-[#DC2626] text-[10px] font-mono font-semibold">
                        <XCircle className="w-3 h-3" />
                        CORRUPT ({frag.mlConfidence}%)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#64748B] font-mono mt-1 pt-1 border-t border-black/5">
                    <span>LBA: 0x{frag.sectorStart.toString(16).toUpperCase()} - 0x{frag.sectorEnd.toString(16).toUpperCase()}</span>
                    <span>{frag.sizeMb} MB · {frag.keyframesDetected} Frames</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: Selected Fragment Inspector */}
        <div className="lg:col-span-5 mac-panel p-5 rounded-xl space-y-3.5 flex flex-col justify-between">
          {selectedFragment ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                  <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                    Fragment Telemetry
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#16A34A] font-semibold">{selectedFragment.id}</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between">
                  <span className="text-[#64748B]">Channel Origin</span>
                  <span className="font-bold text-[#0F172A] font-mono">{selectedFragment.channelName}</span>
                </div>

                <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between">
                  <span className="text-[#64748B]">Carved Header Magic</span>
                  <span className="font-mono text-[#0071E3]">{selectedFragment.carvedMagic}</span>
                </div>

                <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between">
                  <span className="text-[#64748B]">ML Score</span>
                  <span className="font-mono text-[#16A34A] font-bold">{selectedFragment.mlConfidence}% High Confidence</span>
                </div>

                <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between">
                  <span className="text-[#64748B]">Keyframes</span>
                  <span className="font-mono text-[#0F172A]">{selectedFragment.keyframesDetected} I-Frames (H.265)</span>
                </div>

                <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-1">Tags</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedFragment.tags.map((t, idx) => (
                      <span key={idx} className="px-1.5 py-0.2 rounded bg-white text-[#334155] text-[10px] font-mono border border-[#CBD5E1]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-[#64748B] text-xs">Select a fragment to inspect</div>
          )}

          <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
            <button
              onClick={() => {
                if (selectedFragment) {
                  openHexViewer(`Sector LBA 0x${selectedFragment.sectorStart.toString(16).toUpperCase()}`, selectedFragment.sectorStart);
                }
              }}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Carved NALU Hex</span>
            </button>

            <button
              onClick={() => {
                if (selectedFragment) {
                  setSelectedChannelId(selectedFragment.channelId);
                  setActiveTab('video');
                }
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Play Stream in 4K Matrix</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
