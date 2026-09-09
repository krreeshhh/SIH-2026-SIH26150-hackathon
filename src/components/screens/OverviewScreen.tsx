import React from 'react';
import {
  ShieldCheck,
  Cpu,
  HardDriveDownload,
  FileSearch,
  Video,
  GitMerge,
  Layers,
  FileCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Activity,
  HardDrive,
  Camera,
  Play,
  Terminal,
  Sparkles
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';

export const OverviewScreen: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    channels,
    recoveredFragments,
    detections,
    writeBlockerLocked,
    setActiveTab,
    setIsTourModalOpen,
    openHexViewer
  } = useForensic();

  const vendorProfile = VENDOR_PROFILES[selectedVendor];

  const pipelineStages = [
    { num: '01', key: 'devices', title: 'Identify', desc: 'Vendor signature & filesystem', status: 'verified' },
    { num: '02', key: 'acquisition', title: 'Acquire', desc: 'Read-only bitstream E01', status: 'verified' },
    { num: '03', key: 'recovery', title: 'Recover', desc: '247 deleted video streams', status: 'verified' },
    { num: '04', key: 'video', title: 'Analyze', desc: '16 cams & AI correlation', status: 'active' },
    { num: '05', key: 'reports', title: 'Report', desc: 'Sec 63 BSA forensic cert', status: 'ready' }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Top Banner / Case Header */}
      <div className="mac-panel-elevated p-6 rounded-xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#0A84FF]/10 via-[#30D158]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0A84FF]/20 text-[#64D2FF] text-xs font-mono font-semibold border border-[#0A84FF]/40">
                CASE {caseDetails.caseId}
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#12241A] text-[#30D158] text-xs font-mono font-semibold border border-[#30D158]/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                EVIDENCE ACQUIRED & SEALED
              </span>
              <span className="hidden sm:inline text-xs text-[#8E9AA8] font-mono">
                {caseDetails.dateCreated}
              </span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-white">
              {caseDetails.caseName}
            </h1>

            <p className="text-sm text-[#A2B0C0] max-w-3xl leading-relaxed">
              Multi-vendor forensic analysis initialized for seized <strong className="text-white">{vendorProfile.name}</strong> recording appliance. Read-only hardware acquisition complete with verified SHA-256 bitstream match and automated timestamp normalization.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap lg:flex-col gap-2.5 min-w-[200px]">
            <button
              onClick={() => setIsTourModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#BF5AF2] to-[#0A84FF] text-white font-semibold text-xs shadow-mac-bevel hover:opacity-95 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Interactive Pitch Tour</span>
            </button>

            <button
              onClick={() => setActiveTab('video')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C2330] hover:bg-[#242D3C] text-white font-medium text-xs border border-[#334055] transition-all"
            >
              <Play className="w-3.5 h-3.5 text-[#0A84FF]" />
              <span>Launch 4K CCTV Matrix</span>
            </button>
          </div>
        </div>

        {/* 5-STAGE PIPELINE PROGRESS INDICATOR */}
        <div className="mt-8 pt-6 border-t border-[#232C3D]">
          <div className="text-xs font-mono uppercase tracking-wider text-[#8E9AA8] mb-3 flex items-center justify-between">
            <span>Forensic Investigation Pipeline</span>
            <span className="text-[#30D158] font-semibold">Integrity Verified (0 Modifications)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {pipelineStages.map((stage) => {
              const isDone = stage.status === 'verified';
              const isActive = stage.status === 'active';

              return (
                <button
                  key={stage.num}
                  onClick={() => setActiveTab(stage.key as any)}
                  className={`p-3.5 rounded-lg border text-left transition-all group relative ${
                    isActive
                      ? 'bg-[#182333] border-[#0A84FF] shadow-mac-glow'
                      : isDone
                      ? 'bg-[#121921] border-[#223629] hover:border-[#30D158]/50'
                      : 'bg-[#12161F] border-[#232C3D] hover:border-[#3A4960]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono font-bold text-[#8E9AA8]">
                      {stage.num}
                    </span>
                    {isDone ? (
                      <span className="flex items-center gap-1 text-[10px] font-mono font-semibold text-[#30D158]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        DONE
                      </span>
                    ) : isActive ? (
                      <span className="px-1.5 py-0.5 rounded bg-[#0A84FF]/20 text-[#64D2FF] text-[10px] font-mono font-bold animate-pulse">
                        ACTIVE
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-[#8E9AA8]">READY</span>
                    )}
                  </div>

                  <div className="text-sm font-semibold text-white group-hover:text-[#64D2FF] transition-colors">
                    {stage.title}
                  </div>
                  <div className="text-[11px] text-[#8E9AA8] mt-0.5 truncate">
                    {stage.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Primary 4-Card Overview Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Connected Device */}
        <div className="mac-panel p-4 rounded-xl space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8E9AA8] font-mono">
            <span>TARGET HARDWARE</span>
            <Cpu className="w-4 h-4 text-[#64D2FF]" />
          </div>
          <div>
            <div className="text-lg font-bold text-white">{vendorProfile.name.split(' ')[0]}</div>
            <div className="text-xs font-mono text-[#A2B0C0] mt-0.5">{caseDetails.model}</div>
          </div>
          <div className="pt-2 border-t border-[#232C3D] flex justify-between text-xs">
            <span className="text-[#8E9AA8]">Firmware</span>
            <span className="font-mono text-[#64D2FF]">{caseDetails.firmware}</span>
          </div>
        </div>

        {/* Card 2: Acquisition Hash Status */}
        <div className="mac-panel p-4 rounded-xl space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8E9AA8] font-mono">
            <span>BITSTREAM IMAGE (E01)</span>
            <ShieldCheck className="w-4 h-4 text-[#30D158]" />
          </div>
          <div>
            <div className="text-lg font-bold text-[#30D158] flex items-center gap-1.5">
              <span>VERIFIED MATCH</span>
            </div>
            <div className="text-xs font-mono text-[#8E9AA8] mt-0.5 truncate" title={caseDetails.sha256Hash}>
              SHA: {caseDetails.sha256Hash.substring(0, 16)}...
            </div>
          </div>
          <div className="pt-2 border-t border-[#232C3D] flex justify-between text-xs">
            <span className="text-[#8E9AA8]">Write Blocker</span>
            <span className="font-mono text-[#30D158] flex items-center gap-1">
              <Lock className="w-3 h-3" /> 0 Bytes Written
            </span>
          </div>
        </div>

        {/* Card 3: Deleted Recovery Engine */}
        <div className="mac-panel p-4 rounded-xl space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8E9AA8] font-mono">
            <span>DELETED RECOVERY</span>
            <FileSearch className="w-4 h-4 text-[#FF9F0A]" />
          </div>
          <div>
            <div className="text-lg font-bold text-white">247 Stream Clips</div>
            <div className="text-xs text-[#30D158] mt-0.5 font-mono">218 Valid Streams (94.2% Conf.)</div>
          </div>
          <div className="pt-2 border-t border-[#232C3D] flex justify-between text-xs">
            <span className="text-[#8E9AA8]">Storage Scanned</span>
            <span className="font-mono text-white">4000 GB (100%)</span>
          </div>
        </div>

        {/* Card 4: Multi-Camera AI Correlation */}
        <div className="mac-panel p-4 rounded-xl space-y-3">
          <div className="flex items-center justify-between text-xs text-[#8E9AA8] font-mono">
            <span>AI CORRELATION</span>
            <GitMerge className="w-4 h-4 text-[#BF5AF2]" />
          </div>
          <div>
            <div className="text-lg font-bold text-white">16 CCTV Channels</div>
            <div className="text-xs text-[#BF5AF2] mt-0.5 font-mono">5-Point Trajectory Correlated</div>
          </div>
          <div className="pt-2 border-t border-[#232C3D] flex justify-between text-xs">
            <span className="text-[#8E9AA8]">Suspect ID</span>
            <span className="font-mono text-[#64D2FF]">#SUSPECT-01 Identified</span>
          </div>
        </div>
      </div>

      {/* Two Column Section: Channel Matrix + Adaptive Format Engine Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: 16-Channel Status Grid */}
        <div className="lg:col-span-2 mac-panel p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#0A84FF]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Surveillance Channels Matrix (16 Cameras)
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('video')}
              className="text-xs font-semibold text-[#0A84FF] hover:text-[#64D2FF] flex items-center gap-1 transition-colors"
            >
              <span>Open CCTV Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {channels.map((ch) => {
              const isFlagged = ch.status === 'flagged';

              return (
                <button
                  key={ch.id}
                  onClick={() => {
                    setActiveTab('video');
                  }}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    isFlagged
                      ? 'bg-[#221818] border-[#FF453A]/40 hover:border-[#FF453A]'
                      : 'bg-[#141923] border-[#242E3F] hover:border-[#384860]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold text-[#E2E8F0]">{ch.id}</span>
                    {isFlagged ? (
                      <span className="w-2 h-2 rounded-full bg-[#FF453A] animate-ping" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#30D158]" />
                    )}
                  </div>
                  <div className="text-xs font-medium text-white truncate">{ch.name.replace(/^C\d+\s*/, '')}</div>
                  <div className="flex items-center justify-between text-[10px] text-[#8E9AA8] font-mono mt-2 pt-1 border-t border-white/5">
                    <span>{ch.resolution.split(' ')[0]}</span>
                    <span className={isFlagged ? 'text-[#FF9F0A] font-bold' : ''}>{ch.eventsCount} Evt</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Adaptive Engine & Quick Hex Action */}
        <div className="mac-panel p-5 rounded-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#30D158]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Adaptive Format Engine
              </h2>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between items-center">
                <span className="text-[#8E9AA8]">Vendor Sig</span>
                <span className="text-[#30D158] font-mono font-semibold">MATCHED (99.8%)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between items-center">
                <span className="text-[#8E9AA8]">Filesystem</span>
                <span className="text-[#64D2FF] font-mono font-semibold">{vendorProfile.filesystemName}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between items-center">
                <span className="text-[#8E9AA8]">Stream Wrapper</span>
                <span className="text-white font-mono">{vendorProfile.videoFormat}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D] flex justify-between items-center">
                <span className="text-[#8E9AA8]">Cluster Extent</span>
                <span className="text-white font-mono">{vendorProfile.clusterSize}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#232C3D] space-y-2">
            <button
              onClick={() => openHexViewer('Master Boot Record / HIKFAT Header LBA 0x0', 0)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#1A212D] hover:bg-[#222C3D] text-[#64D2FF] font-mono text-xs border border-[#2D3A50] transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>View Boot Sector Hex</span>
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#12241A] hover:bg-[#1A3324] text-[#30D158] font-medium text-xs border border-[#30D158]/30 transition-colors"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>Preview Sec 63 Forensic Cert</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
