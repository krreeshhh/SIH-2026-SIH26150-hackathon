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
    setIsExportModalOpen,
    isAcquisitionVerified
  } = useForensic();

  return (
    <header className="h-14 border-b border-[#232C3D] bg-[#0E1219]/90 backdrop-blur-xl px-4 flex items-center justify-between z-30 select-none">
      {/* Left: Window Controls & Product Title */}
      <div className="flex items-center gap-4">
        {/* macOS Traffic Lights */}
        <div className="flex items-center gap-2 pr-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50 shadow-sm" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50 shadow-sm" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50 shadow-sm" />
        </div>

        <div className="h-4 w-[1px] bg-[#2A3444]" />

        {/* Product Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0A84FF] to-[#004BB3] flex items-center justify-center shadow-mac-glow text-white">
            <Cpu className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-wider text-white uppercase">
              DVR / NVR FORENSIC ANALYZER
            </span>
            <span className="text-[10px] text-[#8E9AA8] font-mono tracking-tight">
              PRO FORENSIC WORKSTATION · MULTI-VENDOR
            </span>
          </div>
        </div>

        {/* Case Badge */}
        <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161C26] border border-[#2A3547] text-xs font-mono">
          <span className="text-[#8E9AA8]">CASE:</span>
          <span className="text-[#64D2FF] font-semibold">{caseDetails.caseId}</span>
          <span className="text-[#8E9AA8]">•</span>
          <span className="text-[#E2E8F0] truncate max-w-[160px]">{caseDetails.caseName}</span>
        </div>

        {/* Forensic Mode Status */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#12241A] border border-[#30D158]/30 text-[11px] font-mono text-[#30D158]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-pulse" />
          <span className="font-semibold tracking-wider">FORENSIC MODE · {isAcquisitionVerified ? 'VERIFIED' : 'ACTIVE'}</span>
        </div>
      </div>

      {/* Right Controls & Actions */}
      <div className="flex items-center gap-2.5">
        {/* Hardware Write Blocker Switch */}
        <button
          onClick={toggleWriteBlocker}
          title={writeBlockerLocked ? 'Hardware Write-Blocker ENGAGED (Read-Only Enforced)' : 'Hardware Write-Blocker DISENGAGED (Caution)'}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
            writeBlockerLocked
              ? 'bg-[#12241A] text-[#30D158] border border-[#30D158]/40 shadow-sm'
              : 'bg-[#2A1515] text-[#FF453A] border border-[#FF453A]/40 animate-pulse'
          }`}
        >
          {writeBlockerLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
          <span className="font-semibold">{writeBlockerLocked ? 'WRITE-BLOCK: ON' : 'WRITE-BLOCK: OFF'}</span>
        </button>

        {/* Audio Haptics Toggle */}
        <button
          onClick={toggleSound}
          title={soundEnabled ? 'Mute Haptic Feedback' : 'Unmute Haptic Audio'}
          className="p-1.5 rounded-md hover:bg-[#1C2330] text-[#8E9AA8] hover:text-white border border-transparent hover:border-[#2D384C] transition-colors"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-[#0A84FF]" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Hackathon Guided Tour Button */}
        <button
          onClick={() => setIsTourModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-gradient-to-r from-[#BF5AF2]/20 to-[#0A84FF]/20 hover:from-[#BF5AF2]/30 hover:to-[#0A84FF]/30 text-[#BF5AF2] hover:text-white border border-[#BF5AF2]/40 text-xs font-medium transition-all shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Demo Tour</span>
        </button>

        {/* Quick Report Link */}
        <button
          onClick={() => setActiveTab('reports')}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#18202C] hover:bg-[#202B3B] text-[#A2B0C0] hover:text-white border border-[#2D384C] text-xs font-medium transition-colors"
        >
          <FileText className="w-3.5 h-3.5 text-[#0A84FF]" />
          <span>Sec 63 Cert</span>
        </button>

        {/* Export Case Package */}
        <button
          onClick={() => setIsExportModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-gradient-to-b from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] hover:to-[#0071E3] text-white border border-[#389BFF] text-xs font-semibold shadow-mac-bevel transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Export Evidence</span>
        </button>
      </div>
    </header>
  );
};
