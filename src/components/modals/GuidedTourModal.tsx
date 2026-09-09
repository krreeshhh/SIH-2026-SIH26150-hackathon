import React, { useState } from 'react';
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Cpu,
  HardDriveDownload,
  FileSearch,
  Video,
  GitMerge,
  FileCheck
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
      title: 'Universal Multi-Vendor Surveillance Forensics',
      subtitle: 'One Unified Platform for Multi-Manufacturer Hardware',
      icon: Cpu,
      iconColor: 'text-[#0071E3] bg-[#EBF5FF]',
      targetTab: 'devices' as ScreenTab,
      body: 'Surveillance manufacturers (Hikvision, Dahua, CP Plus, Honeywell, Uniview) use proprietary filesystems (HIKFAT, DHFS, CPFS) that standard OS tools cannot parse. Our Adaptive Format Engine automatically probes vendor headers and mounts raw block allocation trees.'
    },
    {
      title: 'Read-Only Bitstream Acquisition (E01)',
      subtitle: 'Zero Source Modification & Bit-for-Bit Hash Verification',
      icon: HardDriveDownload,
      iconColor: 'text-[#16A34A] bg-[#DCFCE7]',
      targetTab: 'acquisition' as ScreenTab,
      body: 'Operating through an integrated hardware write-blocker bridge, the workstation streams raw sector data into Expert Witness Format (.E01) containers with automated pre and post SHA-256 validation.'
    },
    {
      title: 'Unallocated Stream Carving with ML Validation',
      subtitle: 'Recover Deleted & Overwritten CCTV Video Fragments',
      icon: FileSearch,
      iconColor: 'text-[#D97706] bg-[#FEF3C7]',
      targetTab: 'recovery' as ScreenTab,
      body: 'When suspects format or delete DVR recordings, our deep carver scans unallocated 4TB sectors to rebuild H.265/H.264 video slices. In this case, 247 deleted clips were recovered (94.2% ML confidence score).'
    },
    {
      title: '4K CCTV Matrix & Investigative AI Vision',
      subtitle: 'Object Tracking, Suspect Re-ID & Vehicle ANPR',
      icon: Video,
      iconColor: 'text-[#0071E3] bg-[#EBF5FF]',
      targetTab: 'video' as ScreenTab,
      body: 'Investigate 16 simultaneous camera feeds with digital PTZ zoom, infrared night-vision filters, and AI bounding boxes correlating suspects, facial vectors, and vehicle license plates (MH-02-CB-8841).'
    },
    {
      title: 'Multi-Camera Timeline & Drift Normalization',
      subtitle: 'Reconstructing the Ground-Truth Spatial Trajectory',
      icon: GitMerge,
      iconColor: 'text-[#7C3AED] bg-[#F5F3FF]',
      targetTab: 'correlation' as ScreenTab,
      body: 'DVR camera internal clocks often drift out of sync. Our normalization engine computes time offsets to synchronize disparate cameras into one continuous timeline from Entrance (C01) to Vault (C05) to Exit (C07).'
    },
    {
      title: 'Court Evidence Certification (Sec 63 BSA / Sec 65B)',
      subtitle: 'Automated Judicial Reporting & Cryptographic Ledger',
      icon: FileCheck,
      iconColor: 'text-[#16A34A] bg-[#DCFCE7]',
      targetTab: 'reports' as ScreenTab,
      body: 'Generates forensic examination reports alongside statutory Section 63 BSA (Bharatiya Sakshya Adhiniyam 2023) and Section 65B electronic evidence certificates anchored in a 5-block cryptographic ledger.'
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
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-xl border border-[#CBD5E1] shadow-xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="h-12 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <div>
              <h3 className="text-xs font-bold text-[#0F172A] font-mono uppercase tracking-wider">
                Product Tour · Step {currentStepIndex + 1} of {tourSteps.length}
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsTourModalOpen(false)}
            className="p-1 rounded hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${currentStep.iconColor} shrink-0`}>
              <Icon className="w-6 h-6" />
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold uppercase text-[#64748B] tracking-wider">
                {currentStep.subtitle}
              </span>
              <h2 className="text-base font-bold text-[#0F172A] tracking-tight">
                {currentStep.title}
              </h2>
            </div>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            {currentStep.body}
          </p>

          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <div className="text-[11px] font-mono text-[#64748B]">
              Screen: <strong className="text-[#0F172A]">{currentStep.targetTab.toUpperCase()}</strong>
            </div>
            <button
              onClick={handleJumpToScreen}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-white hover:bg-[#F1F5F9] text-[#0071E3] text-xs font-mono border border-[#CBD5E1] transition-colors shadow-xs"
            >
              <span>Go to Screen</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="h-13 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {tourSteps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStepIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  currentStepIndex === idx ? 'w-5 bg-[#0071E3]' : 'w-1.5 bg-[#CBD5E1]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {currentStepIndex > 0 && (
              <button
                onClick={handlePrev}
                className="flex items-center gap-1 px-2.5 py-1 rounded text-xs text-[#64748B] hover:text-[#0F172A] font-medium"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Previous</span>
              </button>
            )}

            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-4 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs shadow-xs transition-all"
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
