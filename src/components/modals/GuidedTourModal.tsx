import React, { useState } from 'react';
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  HardDriveDownload,
  FileSearch,
  Video,
  GitMerge,
  FileCheck,
  ShieldCheck,
  Play
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { ScreenTab } from '../../types/forensics';
import { sound } from '../../utils/sound';

export const GuidedTourModal: React.FC = () => {
  const { isTourModalOpen, setIsTourModalOpen, setActiveTab } = useForensic();
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  if (!isTourModalOpen) return null;

  const tourSteps = [
    {
      title: 'The Core Innovation: Universal Multi-Vendor Forensics',
      subtitle: 'One Unified Platform for CCTV/DVR/NVR Evidence',
      icon: Cpu,
      iconColor: 'text-[#0A84FF]',
      targetTab: 'devices' as ScreenTab,
      body: 'Surveillance manufacturers (Hikvision, Dahua, CP Plus, Honeywell, Uniview) use proprietary filesystems (HIKFAT, DHFS, CPFS) that regular OS and data recovery tools cannot read. Our Adaptive Format Engine automatically probes vendor header magics, mounts raw block allocation trees, and decodes proprietary surveillance wrappers in real-time.'
    },
    {
      title: 'Read-Only Forensic Acquisition (E01 Standard)',
      subtitle: 'Zero Source Modification & Bit-for-Bit Hash Verification',
      icon: HardDriveDownload,
      iconColor: 'text-[#30D158]',
      targetTab: 'acquisition' as ScreenTab,
      body: 'Operating through an integrated hardware write-blocker bridge (Tableau T8u), the workstation streams raw sector data into Expert Witness Format (.E01) containers. Pre and post-acquisition SHA-256 hashes are verified automatically to guarantee absolute legal immutability.'
    },
    {
      title: 'Unallocated Space Stream Carving with ML Validation',
      subtitle: 'Recover Deleted, Overwritten & Unindexed CCTV Footage',
      icon: FileSearch,
      iconColor: 'text-[#FF9F0A]',
      targetTab: 'recovery' as ScreenTab,
      body: 'When suspects format or delete DVR recordings, our deep carver scans unallocated 4TB sectors to rebuild H.265/H.264 NALU video slices. In Case DVR-2026-042, 247 deleted stream clips were recovered, with ML neural validation classifying 218 valid video streams (94.2% confidence).'
    },
    {
      title: '4K CCTV Matrix & Investigative AI Vision HUD',
      subtitle: 'Tactical Playback, Object Tracking & Vehicle ANPR',
      icon: Video,
      iconColor: 'text-[#64D2FF]',
      targetTab: 'video' as ScreenTab,
      body: 'Investigate 16 simultaneous camera feeds with digital PTZ zoom, infrared night-vision enhancements, and AI bounding boxes. The system correlates suspects, facial vectors, and vehicle license plates (MH-02-CB-8841) across footage.'
    },
    {
      title: 'Multi-Camera Timeline & Clock Drift Normalization',
      subtitle: 'Reconstructing the Spatial Crime Trajectory',
      icon: GitMerge,
      iconColor: 'text-[#BF5AF2]',
      targetTab: 'correlation' as ScreenTab,
      body: 'DVR camera internal clocks often drift out of sync. Our normalization engine computes exact time offsets to align disparate cameras into one continuous ground-truth timeline, tracing the suspect from Entrance (C01) to Vault (C05) to Getaway Vehicle (C07).'
    },
    {
      title: 'Court Evidence Certification (Sec 63 BSA / Sec 65B)',
      subtitle: 'Automated Judicial Reporting & Cryptographic Custody',
      icon: FileCheck,
      iconColor: 'text-[#30D158]',
      targetTab: 'reports' as ScreenTab,
      body: 'Generates comprehensive forensic examination reports alongside Section 63 BSA (Bharatiya Sakshya Adhiniyam 2023) and Section 65B electronic certificates. Every step is anchored in a 5-block cryptographic hash ledger compliant with NIST CFTT standards.'
    }
  ];

  const currentStep = tourSteps[currentStepIndex];
  const Icon = currentStep.icon;

  const handleNext = () => {
    sound.playClick(1.1);
    if (currentStepIndex < tourSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      setIsTourModalOpen(false);
    }
  };

  const handlePrev = () => {
    sound.playClick(0.9);
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleJumpToScreen = () => {
    sound.playClick(1.2);
    setActiveTab(currentStep.targetTab);
    setIsTourModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="mac-panel-elevated w-full max-w-2xl rounded-2xl border border-[#2D3A50] shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="h-14 border-b border-[#232C3D] bg-[#121620] px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#BF5AF2]" />
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                Hackathon Jury Walkthrough · Product Tour
              </h3>
              <span className="text-[10px] text-[#8E9AA8]">
                Step {currentStepIndex + 1} of {tourSteps.length}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsTourModalOpen(false)}
            className="p-1.5 rounded-md hover:bg-white/10 text-[#8E9AA8] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-[#18202E] border border-white/10 flex items-center justify-center ${currentStep.iconColor} shadow-mac-bevel shrink-0`}>
              <Icon className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase text-[#8E9AA8] tracking-wider">
                {currentStep.subtitle}
              </span>
              <h2 className="text-lg font-bold text-white tracking-tight">
                {currentStep.title}
              </h2>
            </div>
          </div>

          <p className="text-sm text-[#A2B0C0] leading-relaxed">
            {currentStep.body}
          </p>

          <div className="p-4 rounded-xl bg-[#0C1017] border border-[#232C3D] flex items-center justify-between">
            <div className="text-xs font-mono text-[#8E9AA8]">
              Target Module: <strong className="text-white">{currentStep.targetTab.toUpperCase()}</strong>
            </div>
            <button
              onClick={handleJumpToScreen}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C2330] hover:bg-[#252F40] text-[#64D2FF] text-xs font-mono border border-[#334055] transition-colors"
            >
              <span>Jump Directly into Screen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="h-16 border-t border-[#232C3D] bg-[#121620] px-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {tourSteps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStepIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  currentStepIndex === idx ? 'w-6 bg-[#0A84FF]' : 'w-2 bg-[#2D3A50] hover:bg-[#405270]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            {currentStepIndex > 0 && (
              <button
                onClick={handlePrev}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs text-[#8E9AA8] hover:text-white font-medium transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
            )}

            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] text-white font-semibold text-xs shadow-mac-bevel transition-all"
            >
              <span>{currentStepIndex === tourSteps.length - 1 ? 'Finish Tour' : 'Next Step'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
