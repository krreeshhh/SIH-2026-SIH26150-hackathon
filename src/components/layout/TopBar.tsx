import React from 'react';
import {
  ShieldCheck,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
  FileText,
  Download,
  Sparkles,
  Cpu,
  Clock
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';

export const TopBar: React.FC = () => {
  const {
    caseDetails,
    writeBlockerLocked,
    toggleWriteBlocker,
    soundEnabled,
    toggleSound,
    setActiveTab,
    setIsTourModalOpen,
    setIsFeatureMaturityModalOpen,
    setIsExportModalOpen
  } = useForensic();

  return (
    <header className="h-13 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-xl px-4 flex items-center justify-between z-30 select-none">
      {/* Left: Window Controls & Product Title */}
      <div className="flex items-center gap-3.5">
        {/* macOS Traffic Lights */}
        <div className="flex items-center gap-1.5 pr-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/40 shadow-xs" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/40 shadow-xs" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/40 shadow-xs" />
        </div>

        <div className="h-4 w-[1px] bg-[#E2E8F0]" />

        {/* Product Brand */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#0071E3] flex items-center justify-center text-white shadow-xs">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold tracking-tight text-[#0F172A]">
              Forensic Carving Core & ML Platform
            </span>
            <span className="text-[10px] text-[#64748B] font-mono tracking-tight -mt-0.5">
              Multi-Vendor Surveillance Workstation
            </span>
          </div>
        </div>

        {/* Case Badge */}
        <div className="hidden md:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] text-xs font-mono">
          <span className="text-[#64748B]">CASE:</span>
          <span className="text-[#0F172A] font-semibold">{caseDetails.caseId}</span>
          <span className="text-[#94A3B8]">•</span>
          <span className="text-[#475569] truncate max-w-[150px]">{caseDetails.caseName}</span>
        </div>

        {/* Forensic Mode Status */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#DCFCE7] border border-[#86EFAC] text-[11px] font-mono text-[#16A34A]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
          <span className="font-medium">READ-ONLY DUAL-SIG VERIFIED</span>
        </div>
      </div>

      {/* Right Controls & Actions */}
      <div className="flex items-center gap-2">
        {/* Hardware Write Blocker Switch */}
        <button
          onClick={toggleWriteBlocker}
          title={writeBlockerLocked ? 'Hardware Write-Blocker ENGAGED (Read-Only)' : 'Hardware Write-Blocker DISENGAGED (Warning)'}
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
            writeBlockerLocked
              ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]'
              : 'bg-[#FEE2E2] text-[#DC2626] border border-[#FCA5A5]'
          }`}
        >
          {writeBlockerLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
          <span className="font-semibold">{writeBlockerLocked ? 'WRITE-BLOCK: ON' : 'WRITE-BLOCK: OFF'}</span>
        </button>

        {/* Audio Haptics Toggle */}
        <button
          onClick={toggleSound}
          title={soundEnabled ? 'Mute Haptic Feedback' : 'Unmute Haptic Audio'}
          className="p-1.5 rounded-md hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] border border-transparent hover:border-[#E2E8F0] transition-colors cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#0071E3]" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        {/* Feature Maturity Button */}
        <button
          onClick={() => setIsFeatureMaturityModalOpen(true)}
          className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC] text-xs font-medium transition-all cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Architecture</span>
        </button>

        {/* Hackathon Guided Tour Button */}
        <button
          onClick={() => setIsTourModalOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#7C3AED] border border-[#DDD6FE] text-xs font-medium transition-all cursor-pointer"
        >
          <Sparkles className="w-3 h-3" />
          <span>Workflow Tour</span>
        </button>

        {/* Quick Report Link */}
        <button
          onClick={() => setActiveTab('reports')}
          className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-[#F8FAFC] text-[#334155] hover:text-[#0F172A] border border-[#CBD5E1] text-xs font-medium transition-colors cursor-pointer"
        >
          <FileText className="w-3 h-3 text-[#0071E3]" />
          <span>BSA Sec 63(4)</span>
        </button>

        {/* Export Case Package */}
        <button
          onClick={() => setIsExportModalOpen(true)}
          className="flex items-center gap-1 px-3 py-1 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <Download className="w-3 h-3" />
          <span className="hidden md:inline">Export Package</span>
        </button>
      </div>
    </header>
  );
};
