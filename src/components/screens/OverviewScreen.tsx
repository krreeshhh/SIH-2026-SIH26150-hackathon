import React from 'react';
import {
  ShieldCheck,
  Cpu,
  FileSearch,
  CheckCircle2,
  Lock,
  ArrowRight,
  Camera,
  Play,
  Terminal,
  Sparkles,
  GitMerge
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';

export const OverviewScreen: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    channels,
    setActiveTab,
    setIsTourModalOpen,
    openHexViewer
  } = useForensic();

  const vendorProfile = VENDOR_PROFILES[selectedVendor];

  const pipelineStages = [
    { num: '01', key: 'devices', title: 'Identify', desc: 'Vendor signature & structure', status: 'verified' },
    { num: '02', key: 'acquisition', title: 'Acquire', desc: 'Read-only E01 bitstream', status: 'verified' },
    { num: '03', key: 'recovery', title: 'Recover', desc: '247 stream fragments', status: 'verified' },
    { num: '04', key: 'video', title: 'Analyze', desc: '16 cams & AI tracking', status: 'active' },
    { num: '05', key: 'reports', title: 'Report', desc: 'Sec 63 BSA legal cert', status: 'ready' }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Top Banner / Case Header */}
      <div className="mac-panel p-6 rounded-xl border border-[#E2E8F0]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#EBF5FF] text-[#0071E3] text-xs font-mono font-semibold">
                CASE {caseDetails.caseId}
              </span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#DCFCE7] text-[#16A34A] text-xs font-mono font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                ACQUIRED & VERIFIED
              </span>
              <span className="hidden sm:inline text-xs text-[#64748B] font-mono">
                {caseDetails.dateCreated}
              </span>
            </div>

            <h1 className="text-xl lg:text-2xl font-bold tracking-tight text-[#0F172A]">
              {caseDetails.caseName}
            </h1>

            <p className="text-xs text-[#475569] max-w-2xl leading-relaxed">
              Multi-vendor forensic analysis initialized for seized <strong className="text-[#0F172A]">{vendorProfile.name}</strong> recording appliance. Read-only hardware acquisition complete with verified SHA-256 bitstream match and automated timestamp normalization.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap lg:flex-col gap-2 min-w-[180px]">
            <button
              onClick={() => setIsTourModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-[#7C3AED] text-white font-semibold text-xs hover:bg-[#6D28D9] transition-all shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Tour</span>
            </button>

            <button
              onClick={() => setActiveTab('video')}
              className="flex-1 flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-medium text-xs border border-[#CBD5E1] transition-all shadow-xs"
            >
              <Play className="w-3 h-3 text-[#0071E3]" />
              <span>Launch 4K Matrix</span>
            </button>
          </div>
        </div>

        {/* 5-STAGE PIPELINE PROGRESS INDICATOR */}
        <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
          <div className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2.5 flex items-center justify-between">
            <span>Investigation Pipeline</span>
            <span className="text-[#16A34A] font-semibold">Integrity Verified (0 Modifications)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {pipelineStages.map((stage) => {
              const isDone = stage.status === 'verified';
              const isActive = stage.status === 'active';

              return (
                <button
                  key={stage.num}
                  onClick={() => setActiveTab(stage.key as any)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    isActive
                      ? 'bg-[#F0F7FF] border-[#0071E3] shadow-xs'
                      : isDone
                      ? 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold text-[#64748B]">
                      {stage.num}
                    </span>
                    {isDone ? (
                      <span className="flex items-center gap-1 text-[10px] font-mono font-semibold text-[#16A34A]">
                        <CheckCircle2 className="w-3 h-3" />
                        DONE
                      </span>
                    ) : isActive ? (
                      <span className="px-1.5 py-0.2 rounded bg-[#EBF5FF] text-[#0071E3] text-[10px] font-mono font-bold">
                        ACTIVE
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-[#94A3B8]">READY</span>
                    )}
                  </div>

                  <div className="text-xs font-semibold text-[#0F172A]">
                    {stage.title}
                  </div>
                  <div className="text-[10px] text-[#64748B] mt-0.5 truncate">
                    {stage.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Primary 4-Card Overview Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Card 1 */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>HARDWARE</span>
            <Cpu className="w-3.5 h-3.5 text-[#0071E3]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#0F172A]">{vendorProfile.name.split(' ')[0]}</div>
            <div className="text-xs font-mono text-[#475569]">{caseDetails.model}</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Firmware</span>
            <span className="font-mono text-[#0F172A]">{caseDetails.firmware}</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>BITSTREAM (E01)</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#16A34A]">VERIFIED MATCH</div>
            <div className="text-xs font-mono text-[#64748B] truncate" title={caseDetails.sha256Hash}>
              {caseDetails.sha256Hash.substring(0, 16)}...
            </div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Write Blocker</span>
            <span className="font-mono text-[#16A34A] flex items-center gap-1 font-medium">
              <Lock className="w-3 h-3" /> 0 Bytes Written
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>DELETED RECOVERY</span>
            <FileSearch className="w-3.5 h-3.5 text-[#D97706]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#0F172A]">247 Stream Clips</div>
            <div className="text-xs text-[#16A34A] font-mono">218 Valid (94.2% Conf.)</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Storage Scanned</span>
            <span className="font-mono text-[#0F172A]">4000 GB (100%)</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>AI CORRELATION</span>
            <GitMerge className="w-3.5 h-3.5 text-[#7C3AED]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#0F172A]">16 Channels</div>
            <div className="text-xs text-[#7C3AED] font-mono">5-Point Path Correlated</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Suspect ID</span>
            <span className="font-mono text-[#0071E3] font-medium">#SUSPECT-01</span>
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Cols: 16-Channel Status Grid */}
        <div className="lg:col-span-2 mac-panel p-5 rounded-xl space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Surveillance Channels (16 Cameras)
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('video')}
              className="text-xs font-medium text-[#0071E3] hover:text-[#0066CC] flex items-center gap-1 transition-colors"
            >
              <span>Open Matrix</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {channels.map((ch) => {
              const isFlagged = ch.status === 'flagged';

              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveTab('video')}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    isFlagged
                      ? 'bg-[#FEF2F2] border-[#FCA5A5] hover:border-[#EF4444]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs font-mono font-bold text-[#0F172A]">{ch.id}</span>
                    {isFlagged ? (
                      <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    )}
                  </div>
                  <div className="text-xs font-medium text-[#334155] truncate">{ch.name.replace(/^C\d+\s*/, '')}</div>
                  <div className="flex items-center justify-between text-[10px] text-[#64748B] font-mono mt-1 pt-1 border-t border-black/5">
                    <span>{ch.resolution.split(' ')[0]}</span>
                    <span className={isFlagged ? 'text-[#DC2626] font-semibold' : ''}>{ch.eventsCount} Evt</span>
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
              <Cpu className="w-4 h-4 text-[#16A34A]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Adaptive Engine
              </h2>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Vendor Sig</span>
                <span className="text-[#16A34A] font-mono font-semibold">MATCHED (99.8%)</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Filesystem</span>
                <span className="text-[#0F172A] font-mono font-medium">{vendorProfile.filesystemName}</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Stream Wrapper</span>
                <span className="text-[#0F172A] font-mono truncate max-w-[140px]">{vendorProfile.videoFormat}</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Cluster Extent</span>
                <span className="text-[#0F172A] font-mono">{vendorProfile.clusterSize}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
            <button
              onClick={() => openHexViewer('Master Boot Record / HIKFAT Header LBA 0x0', 0)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Boot Sector Hex</span>
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#16A34A] font-medium text-xs border border-[#86EFAC] transition-colors"
            >
              <span>Preview Sec 63 Cert</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
