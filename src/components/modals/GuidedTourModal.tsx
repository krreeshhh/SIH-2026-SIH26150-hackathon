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
  FileCheck,
  Binary,
  ShieldAlert,
  Server,
  Settings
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
      title: '1. Drive Ingestion & Job Queue',
      subtitle: 'Read-Only Upload · Write-Blocker Protection · Background Queue',
      icon: HardDriveDownload,
      iconColor: 'text-[#16A34A] bg-[#DCFCE7]',
      targetTab: 'acquisition' as ScreenTab,
      body: 'Uploads raw DVR hard drive images (E01 / dc3dd) safely without altering a single byte on the physical drive, powered by background processing queues.'
    },
    {
      title: '2. Brand Detection & Lossless Remux',
      subtitle: 'Auto Header Detection · Lossless MP4 Stream Copy · 32 Channels',
      icon: Cpu,
      iconColor: 'text-[#0071E3] bg-[#EBF5FF]',
      targetTab: 'devices' as ScreenTab,
      body: 'Scans the drive for DVR brand signatures (Dahua, Hikvision, CP Plus, Honeywell) and converts proprietary video streams directly into standard playable MP4 files with 0% quality loss.'
    },
    {
      title: '3. AI Timestamp Recovery & Carving',
      subtitle: 'Header + Footer Verification · AI Timestamp Rebuilding',
      icon: FileSearch,
      iconColor: 'text-[#7C3AED] bg-[#F5F3FF]',
      targetTab: 'recovery' as ScreenTab,
      body: 'Recovers deleted and fragmented video chunks by checking both beginning and end signatures, using machine learning to accurately rebuild missing dates and times.'
    },
    {
      title: '4. Person & Vehicle Cross-Camera Tracking',
      subtitle: 'AI Person & Vehicle Detection · Clock Drift Correction',
      icon: GitMerge,
      iconColor: 'text-[#7C3AED] bg-[#F5F3FF]',
      targetTab: 'correlation' as ScreenTab,
      body: 'Tracks suspects and vehicles across multiple camera angles, automatically correcting out-of-sync camera clocks so investigators see a unified timeline of events.'
    },
    {
      title: '5. Tamper Detection & System Log Fusion',
      subtitle: 'Flag Deleted Video · Match Video Gaps with DVR Power Logs',
      icon: ShieldAlert,
      iconColor: 'text-[#DC2626] bg-[#FEF2F2]',
      targetTab: 'fusion' as ScreenTab,
      body: 'Highlights sudden cuts and missing time spans in video, instantly cross-checking internal DVR system logs to prove if a camera was turned off, disconnected, or manually wiped.'
    },
    {
      title: '6. Multi-Camera Synchronized Player',
      subtitle: '4K Multi-Angle Playback · AI Bounding Boxes · Night-Vision',
      icon: Video,
      iconColor: 'text-[#0071E3] bg-[#EBF5FF]',
      targetTab: 'video' as ScreenTab,
      body: 'Plays all camera angles in exact real-time sync with AI detection boxes, sub-second scrubbing, frame-by-frame controls, and infrared night-vision enhancements.'
    },
    {
      title: '7. Case Evidence Storage & Catalog',
      subtitle: 'Secure Video Vault (S3) · Searchable Metadata Database',
      icon: Server,
      iconColor: 'text-[#0071E3] bg-[#EBF5FF]',
      targetTab: 'evidence' as ScreenTab,
      body: 'Stores all recovered clips in a secure video vault, indexing every suspect detection, timestamp, and camera channel into a searchable database.'
    },
    {
      title: '8. Tamper-Proof SHA-256 Hash Chain',
      subtitle: 'Digital Fingerprint Chain · Mathematical Proof of Authenticity',
      icon: Binary,
      iconColor: 'text-[#16A34A] bg-[#DCFCE7]',
      targetTab: 'custody' as ScreenTab,
      body: 'Creates an unbroken mathematical chain of digital fingerprints (SHA-256) for every video chunk from physical extraction to court presentation, proving zero tampering.'
    },
    {
      title: '9. Courtroom Legal Certificate',
      subtitle: 'Section 63(4) Bharatiya Sakshya Adhiniyam (BSA, 2023)',
      icon: FileCheck,
      iconColor: 'text-[#16A34A] bg-[#DCFCE7]',
      targetTab: 'reports' as ScreenTab,
      body: 'Generates ready-to-print statutory electronic evidence certificates compliant with Section 63(4) BSA (2023), complete with hash verification tables and technical audit logs.'
    },
    {
      title: '10. Offline Air-Gapped Security',
      subtitle: '100% Offline · Encrypted Storage · Hardware Write-Blocker',
      icon: Settings,
      iconColor: 'text-[#64748B] bg-[#F1F5F9]',
      targetTab: 'settings' as ScreenTab,
      body: 'Operates in a completely isolated offline environment with encrypted disk storage and hardware write-blocker verification to prevent any unauthorized network access.'
    }
  ];

  const currentStep = tourSteps[currentStepIndex];
  const Icon = currentStep.icon;

  const handleNext = () => {
    sound.playClick(1.1);
    if (currentStepIndex < tourSteps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      setActiveTab(tourSteps[nextIdx].targetTab);
    } else {
      setIsTourModalOpen(false);
    }
  };

  const handlePrev = () => {
    sound.playClick(0.9);
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      setActiveTab(tourSteps[prevIdx].targetTab);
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
                Full Workflow Tour · Step {currentStepIndex + 1} of {tourSteps.length}
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsTourModalOpen(false)}
            className="p-1 rounded hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] cursor-pointer"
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
              Jump to module: <strong className="text-[#0F172A]">{currentStep.targetTab.toUpperCase()}</strong>
            </div>
            <button
              onClick={handleJumpToScreen}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-white hover:bg-[#F1F5F9] text-[#0071E3] text-xs font-mono border border-[#CBD5E1] transition-colors shadow-xs cursor-pointer"
            >
              <span>Inspect Screen</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="h-13 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {tourSteps.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentStepIndex(idx);
                  setActiveTab(s.targetTab);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentStepIndex === idx ? 'w-5 bg-[#0071E3]' : 'w-1.5 bg-[#CBD5E1]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {currentStepIndex > 0 && (
              <button
                onClick={handlePrev}
                className="flex items-center gap-1 px-2.5 py-1 rounded text-xs text-[#64748B] hover:text-[#0F172A] font-medium cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Previous</span>
              </button>
            )}

            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-4 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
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
