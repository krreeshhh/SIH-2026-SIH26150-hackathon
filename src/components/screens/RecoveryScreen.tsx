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
  Filter,
  HardDrive,
  Database,
  ArrowRight,
  Layers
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
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 03</span>
            <span>•</span>
            <span className="text-[#FF9F0A]">Unallocated Space Stream Carver</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Deleted Evidence Recovery & ML Stream Validation
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={startRecoveryScan}
            disabled={isRecovering}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#FF9F0A] to-[#D97706] hover:from-[#FBBF24] hover:to-[#D97706] text-black font-semibold text-xs shadow-mac-bevel transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRecovering ? 'animate-spin' : ''}`} />
            <span>{isRecovering ? `Carving Streams (${recoveryProgress}%)...` : 'Run Deep Cluster Carve'}</span>
          </button>
        </div>
      </div>

      {/* Recovery Engine KPI Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {/* Scanned */}
        <div className="mac-panel p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Storage Scanned</span>
          <div className="text-xl font-bold text-white font-mono">4.0 TB</div>
          <span className="text-[11px] text-[#30D158] font-mono">100% Sectors Analyzed</span>
        </div>

        {/* Recovered Items */}
        <div className="mac-panel p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Recovered Streams</span>
          <div className="text-xl font-bold text-[#64D2FF] font-mono">247 Clips</div>
          <span className="text-[11px] text-[#8E9AA8] font-mono">NALU Slices Carved</span>
        </div>

        {/* Valid Streams */}
        <div className="mac-panel p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Valid Streams</span>
          <div className="text-xl font-bold text-[#30D158] font-mono">{validCount} (88.3%)</div>
          <span className="text-[11px] text-[#30D158] font-mono">Keyframes Intact</span>
        </div>

        {/* Partial / Corrupt */}
        <div className="mac-panel p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Partial / Corrupt</span>
          <div className="text-xl font-bold text-[#FF9F0A] font-mono">{partialCount + corruptCount} Clips</div>
          <span className="text-[11px] text-[#FF453A] font-mono">{corruptCount} Overwritten</span>
        </div>

        {/* Recovery Confidence */}
        <div className="mac-panel p-4 rounded-xl space-y-1 col-span-2 md:col-span-1">
          <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">ML Confidence</span>
          <div className="text-xl font-bold text-[#BF5AF2] font-mono">94.2%</div>
          <span className="text-[11px] text-[#BF5AF2] font-mono">Neural Demux Score</span>
        </div>
      </div>

      {/* Visual Storage Map (Heatmap of 4TB Clusters & Fragment Locations) */}
      <div className="mac-panel p-5 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-[#64D2FF]" />
            <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              4TB Physical Storage Cluster Map (Surveillance Ring Buffer)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1 text-[#30D158]">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#30D158]" /> Valid Stream
            </span>
            <span className="flex items-center gap-1 text-[#FF9F0A]">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#FF9F0A]" /> Partial Fragment
            </span>
            <span className="flex items-center gap-1 text-[#FF453A]">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#FF453A]" /> Corrupt / Overwritten
            </span>
            <span className="flex items-center gap-1 text-[#8E9AA8]">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#1E2736]" /> Free / Unallocated
            </span>
          </div>
        </div>

        {/* Dense cluster visual grid */}
        <div className="grid grid-cols-12 sm:grid-cols-24 md:grid-cols-48 gap-1 p-2 rounded-lg bg-[#0D1117] border border-[#232C3D]">
          {Array.from({ length: 96 }).map((_, idx) => {
            let color = 'bg-[#18212D]';
            let title = `Cluster ${idx * 40} GB: Allocated`;
            if (idx === 8 || idx === 12 || idx === 23 || idx === 34 || idx === 61 || idx === 72) {
              color = 'bg-[#30D158] hover:scale-125 shadow-sm shadow-[#30D158]/50';
              title = `Cluster ${idx * 40} GB: Valid Recovered Video (HIKFAT Carve)`;
            } else if (idx === 18 || idx === 45 || idx === 81) {
              color = 'bg-[#FF9F0A] hover:scale-125 shadow-sm shadow-[#FF9F0A]/50';
              title = `Cluster ${idx * 40} GB: Partial Stream Fragment`;
            } else if (idx === 52 || idx === 89) {
              color = 'bg-[#FF453A] hover:scale-125 shadow-sm shadow-[#FF453A]/50';
              title = `Cluster ${idx * 40} GB: Overwritten / Corrupt Block`;
            } else if (idx < 60) {
              color = 'bg-[#1E2A3A]';
            }

            return (
              <div
                key={idx}
                title={title}
                className={`h-4 rounded-sm transition-transform cursor-pointer ${color}`}
                onClick={() => openHexViewer(title, idx * 8388608)}
              />
            );
          })}
        </div>
      </div>

      {/* Recovered Items Table with ML Validation & Fragment Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Recovered Fragments List */}
        <div className="lg:col-span-7 mac-panel p-5 rounded-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0A84FF]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Recovered Streams & ML Validation Index
              </h3>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-1 text-[11px] font-mono">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-2 py-1 rounded transition-colors ${
                  statusFilter === 'all' ? 'bg-[#0A84FF] text-white font-bold' : 'text-[#8E9AA8] hover:text-white'
                }`}
              >
                All (247)
              </button>
              <button
                onClick={() => setStatusFilter('valid')}
                className={`px-2 py-1 rounded transition-colors ${
                  statusFilter === 'valid' ? 'bg-[#12241A] text-[#30D158] border border-[#30D158]/40' : 'text-[#8E9AA8] hover:text-white'
                }`}
              >
                Valid (218)
              </button>
              <button
                onClick={() => setStatusFilter('partial')}
                className={`px-2 py-1 rounded transition-colors ${
                  statusFilter === 'partial' ? 'bg-[#2A2012] text-[#FF9F0A] border border-[#FF9F0A]/40' : 'text-[#8E9AA8] hover:text-white'
                }`}
              >
                Partial (21)
              </button>
              <button
                onClick={() => setStatusFilter('corrupt')}
                className={`px-2 py-1 rounded transition-colors ${
                  statusFilter === 'corrupt' ? 'bg-[#2A1515] text-[#FF453A] border border-[#FF453A]/40' : 'text-[#8E9AA8] hover:text-white'
                }`}
              >
                Corrupt (8)
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {filteredFragments.map((frag) => {
              const isSelected = selectedFragment?.id === frag.id;

              return (
                <div
                  key={frag.id}
                  onClick={() => setSelectedFragment(frag)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#182333] border-[#0A84FF] shadow-mac-glow'
                      : 'bg-[#141923] border-[#232C3D] hover:border-[#384860]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-white">{frag.id}</span>
                      <span className="text-xs font-mono text-[#64D2FF]">[{frag.channelId}]</span>
                      <span className="text-xs text-[#E2E8F0] font-medium">{frag.channelName.replace(/^C\d+\s*/, '')}</span>
                    </div>

                    {frag.status === 'valid' ? (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#12241A] text-[#30D158] border border-[#30D158]/30 text-[10px] font-mono font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        VALID ({frag.mlConfidence}%)
                      </span>
                    ) : frag.status === 'partial' ? (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#2A2012] text-[#FF9F0A] border border-[#FF9F0A]/30 text-[10px] font-mono font-semibold">
                        <AlertTriangle className="w-3 h-3" />
                        PARTIAL ({frag.mlConfidence}%)
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#2A1515] text-[#FF453A] border border-[#FF453A]/30 text-[10px] font-mono font-semibold">
                        <XCircle className="w-3 h-3" />
                        CORRUPT ({frag.mlConfidence}%)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#8E9AA8] font-mono mt-2 pt-1.5 border-t border-white/5">
                    <span>LBA: 0x{frag.sectorStart.toString(16).toUpperCase()} - 0x{frag.sectorEnd.toString(16).toUpperCase()}</span>
                    <span>{frag.sizeMb} MB · {frag.keyframesDetected} Keyframes</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: Selected Fragment Inspector */}
        <div className="lg:col-span-5 mac-panel p-5 rounded-xl space-y-4 flex flex-col justify-between">
          {selectedFragment ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#BF5AF2]" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Fragment Forensic Telemetry
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#30D158]">{selectedFragment.id}</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between">
                  <span className="text-[#8E9AA8]">Channel Origin</span>
                  <span className="font-bold text-white font-mono">{selectedFragment.channelName}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between">
                  <span className="text-[#8E9AA8]">Carved Header Magic</span>
                  <span className="font-mono text-[#64D2FF]">{selectedFragment.carvedMagic}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between">
                  <span className="text-[#8E9AA8]">ML Reconstruction Score</span>
                  <span className="font-mono text-[#30D158] font-bold">{selectedFragment.mlConfidence}% High Confidence</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between">
                  <span className="text-[#8E9AA8]">Recovered Keyframes</span>
                  <span className="font-mono text-white">{selectedFragment.keyframesDetected} I-Frames (H.265 IDR)</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D]">
                  <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block mb-1">Tags & Evidence Notes</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedFragment.tags.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#1F2937] text-white text-[10px] font-mono border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-[#8E9AA8] text-xs">Select a fragment to inspect</div>
          )}

          <div className="pt-3 border-t border-[#232C3D] space-y-2">
            <button
              onClick={() => {
                if (selectedFragment) {
                  openHexViewer(`Sector LBA 0x${selectedFragment.sectorStart.toString(16).toUpperCase()}`, selectedFragment.sectorStart);
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#18202C] hover:bg-[#202B3B] text-[#64D2FF] font-mono text-xs border border-[#2D384C] transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Carved NALU Hex Sectors</span>
            </button>

            <button
              onClick={() => {
                if (selectedFragment) {
                  setSelectedChannelId(selectedFragment.channelId);
                  setActiveTab('video');
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] hover:to-[#0071E3] text-white font-semibold text-xs shadow-mac-bevel transition-all"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Play Recovered Stream in 4K CCTV Matrix</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
