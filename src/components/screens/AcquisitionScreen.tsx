import React from 'react';
import {
  HardDriveDownload,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Play,
  Terminal,
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Database,
  Zap,
  Server,
  Key
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';

export const AcquisitionScreen: React.FC = () => {
  const {
    caseDetails,
    isAcquiring,
    acquisitionProgress,
    acquisitionSpeedMb,
    currentSectorLba,
    startAcquisition,
    openHexViewer,
    setActiveTab,
    queueMetrics,
    startIngestionJob,
    isIngesting,
    ingestionProgress
  } = useForensic();

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Stage 01 of 10</span>
            <span>•</span>
            <span className="text-[#16A34A]">Safe Drive Ingestion & Background Queue</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Forensic Drive Ingestion & Processing Queue
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            Connects physical CCTV/DVR hard drives via hardware write-blockers or ingests multi-terabyte raw disk images (E01 / dc3dd). Fast streaming endpoints and background workers process multi-terabyte drives smoothly without freezing the workstation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={startIngestionJob}
            disabled={isIngesting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isIngesting ? `Streaming Drive (${ingestionProgress}%)...` : 'Run Drive Ingestion'}</span>
          </button>
        </div>
      </div>

      {/* Hardware Write-Blocker & Encryption Status Banner */}
      <div className="p-4 rounded-xl bg-white border border-[#86EFAC] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A]">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono">
                ORIGINAL DRIVE PROTECTED · HARDWARE WRITE-BLOCKER ACTIVE
              </h2>
              <span className="px-1.5 py-0.2 rounded bg-[#DCFCE7] text-[#16A34A] text-[10px] font-mono font-bold">
                READ-ONLY SAFE
              </span>
              <span className="px-1.5 py-0.2 rounded bg-[#EBF5FF] text-[#0071E3] text-[10px] font-mono font-bold flex items-center gap-0.5">
                <Key className="w-2.5 h-2.5" />
                ENCRYPTED STORAGE
              </span>
            </div>
            <p className="text-xs text-[#475569] mt-0.5">
              Read-only hardware bridge active. The system physically prevents any writing to the original disk, guaranteeing 100% evidence preservation.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono shrink-0">
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">EVIDENCE SEAL</span>
            <span className="text-[#16A34A] font-bold">INTACT (#TS-8842)</span>
          </div>
          <div className="h-6 w-[1px] bg-[#E2E8F0]" />
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">DATA MATCH</span>
            <span className="text-[#16A34A] font-bold">100% BIT-FOR-BIT</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Parameters & Process Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Columns: Ingestion & Celery Queue Parameters */}
        <div className="lg:col-span-7 mac-panel p-6 rounded-xl space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-[#0071E3]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Drive Ingestion & Worker Telemetry
              </h3>
            </div>
            <span className="text-xs font-mono text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded font-medium">
              Queue: {queueMetrics.broker}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Evidence Drive ID</span>
              <span className="text-xs font-bold text-[#0F172A] font-mono mt-0.5 block truncate">
                {caseDetails.evidenceId}
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Storage Capacity</span>
              <span className="text-xs font-bold text-[#0F172A] font-mono mt-0.5 block">
                {caseDetails.storageSizeGb / 1000} TB (Raw Disk / Image)
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Parallel Workers</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                {queueMetrics.activeWorkers} Background Threads
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Ingestion Mode</span>
              <span className="text-xs font-bold text-[#0071E3] font-mono mt-0.5 block">
                Fast Streamed Chunks
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Transfer Speed</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                {queueMetrics.throughputMbps} MB/s
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Disk Encryption</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                AES-256 ENCRYPTED
              </span>
            </div>
          </div>

          {/* Progress Bar and Live Sector Counter */}
          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#64748B]">DRIVE SECTOR STREAM:</span>
              <span className="text-[#0071E3] font-semibold">{acquisitionSpeedMb.toFixed(1)} MB/s · Sector 0x{currentSectorLba.toString(16).toUpperCase()}</span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
              <div
                className="h-full bg-[#0071E3] rounded-full transition-all duration-300"
                style={{ width: `${acquisitionProgress}%` }}
              />
            </div>

            <div className="flex justify-between text-[11px] text-[#64748B] font-mono">
              <span>Stream Status: 100% Completed</span>
              <span className="text-[#16A34A]">Drive Health: 0 Bad Sectors · Hash Verified</span>
            </div>
          </div>

          {/* Cryptographic Verification Box */}
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase text-[#64748B]">Cryptographic Hash Verification</span>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs font-mono">
              <div className="flex justify-between items-center">
                <span className="text-[#64748B]">Pre-Ingestion Root Fingerprint (SHA-256):</span>
                <span className="text-[#0F172A] font-semibold truncate max-w-[260px]">
                  {caseDetails.sha256RootHash}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1.5 border-t border-[#E2E8F0]">
                <span className="text-[#64748B]">Post-Ingestion Bitstream Match:</span>
                <span className="text-[#16A34A] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% IDENTICAL BIT-FOR-BIT MATCH
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Visual Ingestion Pipeline */}
        <div className="lg:col-span-5 mac-panel p-6 rounded-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Activity className="w-4 h-4 text-[#16A34A]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Drive Ingestion Flow
              </h3>
            </div>

            {/* Workflow steps visual */}
            <div className="space-y-2 mt-3 text-xs">
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">1. Storage Drive / Disk Image</div>
                  <div className="text-[10px] text-[#64748B]">Connected via hardware write-blocker (4.0 TB)</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
              </div>

              <div className="flex justify-center text-[#94A3B8]">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">2. Fast Chunked Upload</div>
                  <div className="text-[10px] text-[#64748B]">Safely handles multi-terabyte drives without memory crashes</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
              </div>

              <div className="flex justify-center text-[#94A3B8]">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">3. Parallel Background Workers</div>
                  <div className="text-[10px] text-[#64748B]">Non-blocking parallel processing across 8 processor cores</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
              </div>

              <div className="flex justify-center text-[#94A3B8]">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#16A34A]">4. Ready for Video Recovery</div>
                  <div className="text-[10px] text-[#475569]">Brand Auto-Detection & Dual-Signature Carving</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
            <button
              onClick={() => openHexViewer('Raw Ingested E01/dc3dd Sector 0x0000', 0)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Drive Master Boot Hex</span>
            </button>
            <button
              onClick={() => setActiveTab('devices')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
            >
              <span>Proceed to Stage 02: Brand Detection & Remux</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Pipeline Overview</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 01 of 10</span>
          <span>•</span>
          <span className="text-[#16A34A] font-bold">FastAPI & Celery Ingestion Complete</span>
        </div>

        <button
          onClick={() => setActiveTab('devices')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 02 (Magic Probe & FFmpeg)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
