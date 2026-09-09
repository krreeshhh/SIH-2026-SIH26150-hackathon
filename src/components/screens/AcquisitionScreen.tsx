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
  Database,
  Copy,
  Check
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';

export const AcquisitionScreen: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    isAcquiring,
    acquisitionProgress,
    acquisitionSpeedMb,
    currentSectorLba,
    isAcquisitionVerified,
    startAcquisition,
    writeBlockerLocked,
    openHexViewer,
    setActiveTab
  } = useForensic();

  const [copiedHash, setCopiedHash] = React.useState<boolean>(false);
  const profile = VENDOR_PROFILES[selectedVendor];

  const handleCopyHash = () => {
    navigator.clipboard.writeText(caseDetails.sha256Hash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Module 02</span>
            <span>•</span>
            <span className="text-[#16A34A]">Bit-Stream Physical Imaging</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Forensic Acquisition & Cryptographic Verification
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={startAcquisition}
            disabled={isAcquiring}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isAcquiring ? `Acquiring (${acquisitionProgress}%)...` : 'Run Bitstream Acquisition'}</span>
          </button>
        </div>
      </div>

      {/* Hardware Write-Blocker Status Banner */}
      <div className="p-4 rounded-xl bg-white border border-[#86EFAC] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A]">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono">
                ORIGINAL SOURCE PROTECTED · HARDWARE WRITE-BLOCKER
              </h2>
              <span className="px-1.5 py-0.2 rounded bg-[#DCFCE7] text-[#16A34A] text-[10px] font-mono font-bold">
                READ-ONLY ACTIVE
              </span>
            </div>
            <p className="text-xs text-[#475569] mt-0.5">
              Read-only bridge active (Tableau T8u Hardware Bridge). Write commands physically terminated at controller level. 0 bytes written to source disk.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono shrink-0">
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">INTEGRITY SEAL</span>
            <span className="text-[#16A34A] font-bold">#SEAL-99021 INTACT</span>
          </div>
          <div className="h-6 w-[1px] bg-[#E2E8F0]" />
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">PRE/POST HASH</span>
            <span className="text-[#16A34A] font-bold">100% BIT-MATCH</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Parameters & Process Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Columns: Acquisition Parameters */}
        <div className="lg:col-span-7 mac-panel p-6 rounded-xl space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0071E3]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Forensic Image Parameters (E01 Expert Witness)
              </h3>
            </div>
            <span className="text-xs font-mono text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded font-medium">
              E01 Compression: Fast Deflate
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Source Medium</span>
              <span className="text-xs font-bold text-[#0F172A] font-mono mt-0.5 block truncate">
                {caseDetails.evidenceId}
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Physical Storage</span>
              <span className="text-xs font-bold text-[#0F172A] font-mono mt-0.5 block">
                {caseDetails.storageSizeGb / 1000} TB (4000 GB)
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Acquisition Mode</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                READ-ONLY BITSTREAM
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Target Container</span>
              <span className="text-xs font-bold text-[#0071E3] font-mono mt-0.5 block">
                {caseDetails.caseId}.E01
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Progress State</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                {acquisitionProgress}% COMPLETE
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block">Integrity State</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                VERIFIED (BIT-FOR-BIT)
              </span>
            </div>
          </div>

          {/* Progress Bar and Live Sector Counter */}
          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#64748B]">SECTOR IMAGING STREAM:</span>
              <span className="text-[#0071E3] font-semibold">{acquisitionSpeedMb.toFixed(1)} MB/s · LBA 0x{currentSectorLba.toString(16).toUpperCase()}</span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
              <div
                className="h-full bg-[#0071E3] rounded-full transition-all duration-300"
                style={{ width: `${acquisitionProgress}%` }}
              />
            </div>

            <div className="flex justify-between text-[11px] text-[#64748B] font-mono">
              <span>Sectors: 976,762,584 / 976,762,584 (512e)</span>
              <span className="text-[#16A34A]">Bad Sectors: 0</span>
            </div>
          </div>

          {/* Cryptographic Hashes Box */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-[#64748B]">Cryptographic Bitstream Signatures</span>
              <button
                onClick={handleCopyHash}
                className="flex items-center gap-1 text-[11px] font-mono text-[#0071E3] hover:text-[#0066CC] transition-colors"
              >
                {copiedHash ? <Check className="w-3 h-3 text-[#16A34A]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedHash ? 'SHA-256 Copied!' : 'Copy SHA-256'}</span>
              </button>
            </div>

            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-1">
                <span className="text-[#64748B]">SHA-256:</span>
                <span className="text-[#16A34A] font-semibold break-all">{caseDetails.sha256Hash}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-1 pt-1 border-t border-[#E2E8F0]">
                <span className="text-[#64748B]">MD5:</span>
                <span className="text-[#475569] break-all">{caseDetails.md5Hash}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Visual Acquisition Workflow Diagram */}
        <div className="lg:col-span-5 mac-panel p-6 rounded-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Activity className="w-4 h-4 text-[#16A34A]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Acquisition Process Pipeline
              </h3>
            </div>

            {/* Workflow steps visual */}
            <div className="space-y-2 mt-3">
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">DVR Storage Medium</div>
                  <div className="text-[10px] text-[#64748B] font-mono">WD Purple 4TB (WD-WCC4M0088192)</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
              </div>

              <div className="flex justify-center text-[#94A3B8]">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Sector-Level Acquisition</div>
                  <div className="text-[10px] text-[#64748B] font-mono">Bit-by-bit physical streaming (4096B block)</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
              </div>

              <div className="flex justify-center text-[#94A3B8]">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Forensic Image (E01)</div>
                  <div className="text-[10px] text-[#64748B] font-mono">Expert Witness Format with CRC32</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
              </div>

              <div className="flex justify-center text-[#94A3B8]">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#16A34A]">SHA-256 Verification</div>
                  <div className="text-[10px] text-[#475569] font-mono">Dual-Match Attested</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
            <button
              onClick={() => openHexViewer('E01 Header & Sector 0x00000000', 0)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Verify Bitstream Hex Block</span>
            </button>
            <button
              onClick={() => setActiveTab('recovery')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs"
            >
              <span>Proceed to Deleted Recovery (Stage 03)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
