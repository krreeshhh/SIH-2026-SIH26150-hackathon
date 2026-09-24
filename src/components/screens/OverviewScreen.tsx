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
  GitMerge,
  Binary,
  Layers,
  Database,
  RefreshCw,
  Zap,
  Activity,
  ShieldAlert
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
    openHexViewer,
    queueMetrics,
    currentStage,
    runFullPipelineSimulation
  } = useForensic();

  const vendorProfile = VENDOR_PROFILES[selectedVendor];

  const pipelineStages = [
    { num: '01', key: 'acquisition', title: '1. Ingestion & Queue', desc: 'Fast, safe read-only upload of raw DVR disk images', status: 'verified' },
    { num: '02', key: 'devices', title: '2. Brand & Remux', desc: 'Auto-detects brand & converts raw CCTV to MP4 losslessly', status: 'verified' },
    { num: '03', key: 'recovery', title: '3. AI Time Recovery', desc: 'Reconstructs missing timestamps & camera IDs via AI', status: 'verified' },
    { num: '04', key: 'correlation', title: '4. Suspect Tracking', desc: 'Matches suspects across cameras & corrects time drifts', status: 'active' },
    { num: '05', key: 'fusion', title: '5. Tamper Detection', desc: 'Flags suspicious frame cuts and aligns system logs', status: 'verified' },
    { num: '06', key: 'video', title: '6. 4K Video Player', desc: 'Synchronized multi-camera playback & review matrix', status: 'active' },
    { num: '07', key: 'evidence', title: '7. Evidence Storage', desc: 'Secure storage & searchable case database', status: 'verified' },
    { num: '08', key: 'custody', title: '8. Hash Custody Chain', desc: 'Tamper-proof digital fingerprint chain (SHA-256)', status: 'verified' },
    { num: '09', key: 'reports', title: '9. Legal Certificate', desc: 'Official court evidence certificate (BSA Sec 63(4))', status: 'ready' },
    { num: '10', key: 'settings', title: '10. Offline Security', desc: '100% air-gapped offline workstation deployment', status: 'verified' }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Top Banner / Case Header */}
      <div className="mac-panel p-6 rounded-xl border border-[#E2E8F0] shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#EBF5FF] text-[#0071E3] text-xs font-mono font-semibold">
                CASE {caseDetails.caseId}
              </span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#DCFCE7] text-[#16A34A] text-xs font-mono font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                AUTOMATIC CARVING & AI VERIFIED
              </span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569] text-xs font-mono">
                <Lock className="w-3 h-3 text-[#16A34A]" />
                ENCRYPTED & 100% OFFLINE
              </span>
              <span className="hidden sm:inline text-xs text-[#64748B] font-mono">
                {caseDetails.dateCreated}
              </span>
            </div>

            <h1 className="text-xl lg:text-2xl font-bold tracking-tight text-[#0F172A]">
              {caseDetails.caseName}
            </h1>

            <p className="text-xs text-[#475569] max-w-3xl leading-relaxed">
              Complete CCTV Forensics & Recovery: Automatically detects CCTV hard drive brands (<strong>Dahua, Hikvision, CP Plus, Honeywell</strong>), extracts intact video clips directly from raw disk sectors, recovers missing timestamps using <strong>AI models</strong>, tracks suspects across multiple camera angles, and creates <strong>court-ready legal evidence certificates</strong>.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap lg:flex-col gap-2 min-w-[200px]">
            <button
              onClick={runFullPipelineSimulation}
              className="flex-1 flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0071E3] text-white font-semibold text-xs hover:bg-[#0066CC] transition-all shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Simulate Full E2E Pipeline</span>
            </button>

            <button
              onClick={() => setIsTourModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-[#7C3AED] text-white font-semibold text-xs hover:bg-[#6D28D9] transition-all shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Guided Workflow Tour</span>
            </button>
          </div>
        </div>

        {/* 10-STAGE END-TO-END PIPELINE STEPPER */}
        <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
          <div className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span>10-Stage Step-by-Step Processing Pipeline</span>
            <span className="text-[#16A34A] font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#16A34A]" />
              Background Processing Active: {queueMetrics.activeWorkers} Parallel Workers ({queueMetrics.throughputMbps} MB/s)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-10 gap-2">
            {pipelineStages.map((stage) => {
              const isDone = stage.status === 'verified';
              const isActive = stage.status === 'active';

              return (
                <button
                  key={stage.num}
                  onClick={() => setActiveTab(stage.key as any)}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F0F7FF] border-[#0071E3] shadow-xs'
                      : isDone
                      ? 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-bold text-[#64748B]">
                      {stage.num}
                    </span>
                    {isDone ? (
                      <CheckCircle2 className="w-3 h-3 text-[#16A34A]" />
                    ) : isActive ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] animate-pulse" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
                    )}
                  </div>

                  <div className="text-[11px] font-bold text-[#0F172A] truncate">
                    {stage.title}
                  </div>
                  <div className="text-[9px] text-[#64748B] mt-0.5 truncate" title={stage.desc}>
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
        {/* Card 1: Multi-Vendor Carving Core */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>VIDEO RECOVERY</span>
            <FileSearch className="w-3.5 h-3.5 text-[#0071E3]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#0F172A]">Complete Video Carving</div>
            <div className="text-xs text-[#16A34A] font-mono">247 Video Clips Recovered</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Video Conversion</span>
            <span className="text-[#16A34A] font-medium">0 Quality Loss (No Re-encoding)</span>
          </div>
        </div>

        {/* Card 2: ML Metadata Inference */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>AI TIME RECOVERY</span>
            <Cpu className="w-3.5 h-3.5 text-[#7C3AED]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#0F172A]">AI Timestamp Inference</div>
            <div className="text-xs text-[#7C3AED] font-mono">205 Identified · 42 Unattributed</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">AI Confidence</span>
            <span className="text-[#0F172A] font-medium">94.2% Average Confidence</span>
          </div>
        </div>

        {/* Card 3: AI Vision & Tamper Check */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>SUSPECT TRACKING</span>
            <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#0F172A]">Cross-Camera AI Tracking</div>
            <div className="text-xs text-[#DC2626] font-mono">3 Tamper Anomalies Flagged</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Suspect Path</span>
            <span className="text-[#0071E3] font-medium">#SUSPECT-01 Tracked</span>
          </div>
        </div>

        {/* Card 4: SHA-256 Hash Chaining & Sec 63(4) BSA */}
        <div className="mac-panel p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>COURT INTEGRITY</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
          </div>
          <div>
            <div className="text-base font-bold text-[#16A34A]">Tamper-Proof Hash Chain</div>
            <div className="text-xs text-[#64748B]">Section 63(4) BSA Compliant</div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] flex justify-between text-xs">
            <span className="text-[#64748B]">Source Hard Drive</span>
            <span className="text-[#16A34A] flex items-center gap-1 font-medium">
              <Lock className="w-3 h-3" /> 100% Read-Only Protected
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Cols: 16-Channel Status Grid with Demux Indicators */}
        <div className="lg:col-span-2 mac-panel p-5 rounded-xl space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Demuxed Surveillance Streams ({channels.length} Channels · Dahua DHAV)
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('video')}
              className="text-xs font-medium text-[#0071E3] hover:text-[#0066CC] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Open 4K Matrix</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {channels.map((ch) => {
              const isFlagged = ch.status === 'flagged';
              const hasAnomaly = (ch.isolationForestAnomalyScore || 0) > 0.5;

              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveTab('video')}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    hasAnomaly
                      ? 'bg-[#FEF2F2] border-[#FCA5A5] hover:border-[#EF4444]'
                      : isFlagged
                      ? 'bg-[#FFFBEB] border-[#FCD34D] hover:border-[#F59E0B]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-mono font-bold text-[#0F172A]">{ch.id}</span>
                      {ch.demuxSourceStream && (
                        <span className="text-[9px] font-mono text-[#64748B] bg-black/5 px-1 rounded">
                          Demux
                        </span>
                      )}
                    </div>
                    {hasAnomaly ? (
                      <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" title="Isolation Forest Anomaly" />
                    ) : isFlagged ? (
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    )}
                  </div>
                  <div className="text-xs font-medium text-[#334155] truncate">{ch.name.replace(/^C\d+\s*/, '')}</div>
                  <div className="flex items-center justify-between text-[10px] text-[#64748B] font-mono mt-1 pt-1 border-t border-black/5">
                    <span>{ch.resolution.split(' ')[0]}</span>
                    <span className={hasAnomaly ? 'text-[#DC2626] font-semibold' : ''}>{ch.eventsCount} Evt</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Adaptive Engine & Diagnostic Controls */}
        <div className="mac-panel p-5 rounded-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#16A34A]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Active Extraction Profile
              </h2>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Vendor Detected</span>
                <span className="text-[#0071E3] font-semibold font-mono">{vendorProfile.name.split(' ')[0]} ({vendorProfile.magicBytesHex.split(' ')[0]})</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Carving Method</span>
                <span className="text-[#16A34A] font-semibold">Dual-Signature (H+F)</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Demux Engine</span>
                <span className="text-[#0F172A] font-medium">32-Channel Interleaved</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Remux Container</span>
                <span className="text-[#16A34A] font-medium">MP4 (No Re-encoding)</span>
              </div>
              <div className="p-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#64748B]">Hash Chain Engine</span>
                <span className="text-[#0F172A] font-medium">SHA-256 Append-Only</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
            <button
              onClick={() => openHexViewer('Dahua DHAV Master Header Sector (0x0000)', 0, undefined, '0x44 0x48 0x41 0x56 0xFD (DHAV Header Sync)', '0x64 0x68 0x61 0x76 0xFF (DHAV Tail Checksum)')}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect DHAV Chunk Hex</span>
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#16A34A] font-medium text-xs border border-[#86EFAC] transition-colors cursor-pointer"
            >
              <span>Preview BSA Sec 63(4) Certificate</span>
            </button>
          </div>
        </div>
      </div>

      {/* End-to-End Pipeline Navigation Footer */}
      <div className="mac-panel p-4 rounded-xl border border-[#0071E3]/20 bg-[#F0F7FF] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0071E3] flex items-center justify-center text-white shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#0F172A] uppercase font-mono">
              Ready to Execute End-to-End Forensic Workflow
            </div>
            <div className="text-[11px] text-[#475569]">
              Begin with multi-terabyte chunked ingestion and parallel Celery worker processing.
            </div>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('acquisition')}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer shrink-0"
        >
          <span>Begin Pipeline (Stage 01: Ingestion & Job Queue)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
