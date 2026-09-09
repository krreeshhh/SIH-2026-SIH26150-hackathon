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
  FileCheck,
  Layers,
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
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 02</span>
            <span>•</span>
            <span className="text-[#30D158]">Bit-Stream Physical Imaging</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Forensic Acquisition & Cryptographic Verification
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={startAcquisition}
            disabled={isAcquiring}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] hover:to-[#0071E3] text-white text-xs font-semibold shadow-mac-bevel transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isAcquiring ? `Acquiring (${acquisitionProgress}%)...` : 'Run Bitstream Acquisition'}</span>
          </button>
        </div>
      </div>

      {/* Primary Hardware Write-Blocker Status Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-[#12241A] via-[#101F17] to-[#12161F] border border-[#30D158]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#30D158]/20 border border-[#30D158]/40 flex items-center justify-center text-[#30D158] shadow-mac-green-glow">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white uppercase font-mono">
                ORIGINAL SOURCE PROTECTED · HARDWARE WRITE-BLOCKER
              </h2>
              <span className="px-2 py-0.5 rounded bg-[#30D158]/20 text-[#30D158] text-[10px] font-mono font-bold">
                PHYSICAL LATCH ENGAGED
              </span>
            </div>
            <p className="text-xs text-[#A2B0C0] mt-0.5">
              Read-only bridge active (Tableau T8u Hardware Bridge). Write commands are physically terminated at controller level. 0 bytes written to source disk.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-right">
            <span className="text-[#8E9AA8] block text-[10px]">INTEGRITY SEAL</span>
            <span className="text-[#30D158] font-bold">#SEAL-99021 INTACT</span>
          </div>
          <div className="h-8 w-[1px] bg-[#232C3D]" />
          <div className="text-right">
            <span className="text-[#8E9AA8] block text-[10px]">PRE/POST HASH</span>
            <span className="text-[#30D158] font-bold">100% BIT-MATCH</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Parameters & Process Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Acquisition Parameters */}
        <div className="lg:col-span-7 mac-panel p-6 rounded-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0A84FF]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Forensic Image Parameters (E01 Expert Witness)
              </h3>
            </div>
            <span className="text-xs font-mono text-[#64D2FF] bg-[#16202C] px-2 py-0.5 rounded border border-[#2D3C52]">
              E01 Compression: Fast Deflate
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Source Medium</span>
              <span className="text-xs font-bold text-white font-mono mt-1 block truncate">
                {caseDetails.evidenceId}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Physical Storage</span>
              <span className="text-xs font-bold text-white font-mono mt-1 block">
                {caseDetails.storageSizeGb / 1000} TB (4000 GB)
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Acquisition Mode</span>
              <span className="text-xs font-bold text-[#30D158] font-mono mt-1 block">
                READ-ONLY BITSTREAM
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Target Container</span>
              <span className="text-xs font-bold text-[#64D2FF] font-mono mt-1 block">
                {caseDetails.caseId}.E01
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Progress State</span>
              <span className="text-xs font-bold text-[#30D158] font-mono mt-1 block">
                {acquisitionProgress}% COMPLETE
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Integrity State</span>
              <span className="text-xs font-bold text-[#30D158] font-mono mt-1 block">
                VERIFIED (BIT-FOR-BIT)
              </span>
            </div>
          </div>

          {/* Progress Bar and Live Sector Counter */}
          <div className="p-4 rounded-xl bg-[#0F131C] border border-[#232C3D] space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#8E9AA8]">SECTOR IMAGING STREAM:</span>
              <span className="text-[#64D2FF] font-semibold">{acquisitionSpeedMb.toFixed(1)} MB/s · LBA 0x{currentSectorLba.toString(16).toUpperCase()}</span>
            </div>

            <div className="w-full h-3 rounded-full bg-[#18202C] overflow-hidden p-0.5 border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-[#0A84FF] via-[#64D2FF] to-[#30D158] rounded-full transition-all duration-300"
                style={{ width: `${acquisitionProgress}%` }}
              />
            </div>

            <div className="flex justify-between text-[11px] text-[#8E9AA8] font-mono">
              <span>Sectors: 976,762,584 / 976,762,584 (512e)</span>
              <span className="text-[#30D158]">Bad Sectors: 0 (Flawless Drive)</span>
            </div>
          </div>

          {/* Cryptographic Hashes Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-[#8E9AA8]">Cryptographic Bitstream Signatures</span>
              <button
                onClick={handleCopyHash}
                className="flex items-center gap-1 text-[11px] font-mono text-[#0A84FF] hover:text-[#64D2FF] transition-colors"
              >
                {copiedHash ? <Check className="w-3 h-3 text-[#30D158]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedHash ? 'SHA-256 Copied!' : 'Copy SHA-256'}</span>
              </button>
            </div>

            <div className="p-3 rounded-lg bg-[#0F131C] border border-[#232C3D] space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-1">
                <span className="text-[#8E9AA8]">SHA-256:</span>
                <span className="text-[#30D158] font-semibold break-all">{caseDetails.sha256Hash}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-1 pt-1 border-t border-white/5">
                <span className="text-[#8E9AA8]">MD5:</span>
                <span className="text-[#A2B0C0] break-all">{caseDetails.md5Hash}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Visual Acquisition Workflow Diagram */}
        <div className="lg:col-span-5 mac-panel p-6 rounded-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-[#232C3D] pb-3">
              <Activity className="w-4 h-4 text-[#30D158]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Acquisition Process Pipeline
              </h3>
            </div>

            {/* Workflow steps visual */}
            <div className="space-y-2.5 mt-4">
              {/* Step 1 */}
              <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">DVR Storage Medium</div>
                  <div className="text-[10px] text-[#8E9AA8] font-mono">WD Purple 4TB (WD-WCC4M0088192)</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#30D158]" />
              </div>

              <div className="flex justify-center text-[#8E9AA8]">
                <ArrowDown className="w-4 h-4" />
              </div>

              {/* Step 2 */}
              <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Sector-Level Acquisition</div>
                  <div className="text-[10px] text-[#8E9AA8] font-mono">Bit-by-bit physical streaming (4096B block)</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#30D158]" />
              </div>

              <div className="flex justify-center text-[#8E9AA8]">
                <ArrowDown className="w-4 h-4" />
              </div>

              {/* Step 3 */}
              <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Forensic Image (E01)</div>
                  <div className="text-[10px] text-[#8E9AA8] font-mono">Expert Witness Format with internal CRC32</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#30D158]" />
              </div>

              <div className="flex justify-center text-[#8E9AA8]">
                <ArrowDown className="w-4 h-4" />
              </div>

              {/* Step 4 */}
              <div className="p-3 rounded-lg bg-[#12241A] border border-[#30D158]/40 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#30D158]">SHA-256 Verification</div>
                  <div className="text-[10px] text-[#8E9AA8] font-mono">Pre & Post Hash Dual-Match Attested</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#232C3D] space-y-2">
            <button
              onClick={() => openHexViewer('E01 Header & Sector 0x00000000', 0)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#18202C] hover:bg-[#202B3B] text-[#64D2FF] font-mono text-xs border border-[#2D384C] transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Verify Bitstream Hex Block</span>
            </button>
            <button
              onClick={() => setActiveTab('recovery')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] hover:to-[#0071E3] text-white font-semibold text-xs shadow-mac-bevel transition-all"
            >
              <span>Proceed to Deleted Evidence Recovery (Stage 03)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
