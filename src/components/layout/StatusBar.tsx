import React from 'react';
import { ShieldCheck, Activity, Database, Cpu, Terminal } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';

export const StatusBar: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    acquisitionSpeedMb,
    writeBlockerLocked,
    openHexViewer
  } = useForensic();

  const profile = VENDOR_PROFILES[selectedVendor];

  return (
    <footer className="h-6 border-t border-[#E2E8F0] bg-white px-3 flex items-center justify-between text-[11px] font-mono text-[#64748B] select-none z-30">
      {/* Left items */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[#16A34A]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="font-medium">WRITE-BLOCK: {writeBlockerLocked ? 'READ-ONLY (0 BYTES MOD)' : 'WARNING: UNPROTECTED'}</span>
        </div>

        <div className="h-3 w-[1px] bg-[#E2E8F0]" />

        <div className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-[#0071E3]" />
          <span>ENGINE: <span className="text-[#0F172A] font-medium">{profile.filesystemName}</span></span>
        </div>

        <div className="h-3 w-[1px] bg-[#E2E8F0] hidden lg:block" />

        <div className="hidden lg:flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>I/O: <span className="text-[#0F172A] font-medium">{acquisitionSpeedMb.toFixed(1)} MB/s</span></span>
        </div>
      </div>

      {/* Right items */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => openHexViewer('Raw Sector LBA 0x00002000 (Index Table)', 8192)}
          className="flex items-center gap-1 text-[#475569] hover:text-[#0071E3] transition-colors cursor-pointer"
        >
          <Terminal className="w-3 h-3" />
          <span>HEX INSPECTOR</span>
        </button>

        <div className="h-3 w-[1px] bg-[#E2E8F0]" />

        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>SHA-256: <span className="text-[#0F172A] font-mono">{caseDetails.sha256Hash.substring(0, 16)}...</span></span>
          <span className="text-[#16A34A] font-semibold">[MATCH]</span>
        </div>
      </div>
    </footer>
  );
};
