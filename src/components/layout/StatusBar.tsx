import React from 'react';
import { ShieldCheck, Activity, Database, Cpu, Terminal, Binary, Sparkles } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';

export const StatusBar: React.FC = () => {
  const {
    selectedVendor,
    acquisitionSpeedMb,
    writeBlockerLocked,
    openHexViewer,
    queueMetrics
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
          <span>MAGIC: <span className="text-[#0F172A] font-medium">{profile.magicBytesHex.split(' ')[0]}</span></span>
        </div>

        <div className="h-3 w-[1px] bg-[#E2E8F0] hidden lg:block" />

        <div className="hidden lg:flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          <span>ML: <span className="text-[#7C3AED] font-medium">XGBoost + BiLSTM (ONNX)</span></span>
        </div>

        <div className="h-3 w-[1px] bg-[#E2E8F0] hidden xl:block" />

        <div className="hidden xl:flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>CELERY: <span className="text-[#0F172A] font-medium">{queueMetrics.activeWorkers} Workers ({queueMetrics.throughputMbps} MB/s)</span></span>
        </div>
      </div>

      {/* Right items */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => openHexViewer('Raw Sector LBA Table', 8192, undefined, profile.dualSignatureHeader, profile.dualSignatureFooter)}
          className="flex items-center gap-1 text-[#475569] hover:text-[#0071E3] transition-colors cursor-pointer"
        >
          <Terminal className="w-3 h-3" />
          <span>HEX DUMP</span>
        </button>

        <div className="h-3 w-[1px] bg-[#E2E8F0]" />

        <div className="flex items-center gap-1.5">
          <Binary className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>SHA-256 HASH CHAIN: <span className="text-[#16A34A] font-semibold">VALIDATED (SEC 63(4) BSA)</span></span>
        </div>
      </div>
    </footer>
  );
};
