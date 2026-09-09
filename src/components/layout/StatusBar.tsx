import React from 'react';
import { ShieldCheck, Activity, Database, HardDrive, Cpu, Terminal } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';

export const StatusBar: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    acquisitionSpeedMb,
    isAcquisitionVerified,
    writeBlockerLocked,
    openHexViewer
  } = useForensic();

  const profile = VENDOR_PROFILES[selectedVendor];

  return (
    <footer className="h-7 border-t border-[#232C3D] bg-[#0A0D13] px-3 flex items-center justify-between text-[11px] font-mono text-[#8E9AA8] select-none z-30">
      {/* Left items */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[#30D158]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="font-semibold tracking-wider">HARDWARE WRITE-BLOCKER: {writeBlockerLocked ? 'READ-ONLY (0 BYTES MOD)' : 'WARNING: UNPROTECTED'}</span>
        </div>

        <div className="h-3 w-[1px] bg-[#232C3D]" />

        <div className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-[#0A84FF]" />
          <span>ENGINE: <span className="text-[#E2E8F0]">{profile.filesystemName}</span></span>
        </div>

        <div className="h-3 w-[1px] bg-[#232C3D] hidden lg:block" />

        <div className="hidden lg:flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-[#64D2FF]" />
          <span>I/O BUS: <span className="text-[#64D2FF] font-semibold">{acquisitionSpeedMb.toFixed(1)} MB/s</span></span>
        </div>
      </div>

      {/* Right items */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => openHexViewer('Raw Sector LBA 0x00002000 (Index Table)', 8192)}
          className="flex items-center gap-1.5 hover:text-[#0A84FF] transition-colors cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>HEX INSPECTOR</span>
        </button>

        <div className="h-3 w-[1px] bg-[#232C3D]" />

        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#30D158]" />
          <span>SHA-256: <span className="text-[#E2E8F0] font-mono">{caseDetails.sha256Hash.substring(0, 16)}...</span></span>
          <span className="text-[#30D158] font-semibold">[MATCH]</span>
        </div>
      </div>
    </footer>
  );
};
