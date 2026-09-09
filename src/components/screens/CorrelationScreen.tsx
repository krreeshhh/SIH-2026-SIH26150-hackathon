import React from 'react';
import {
  GitMerge,
  Clock,
  CheckCircle2,
  Camera,
  ArrowRight,
  ArrowDown,
  Sparkles,
  Play,
  Layers,
  MapPin,
  Car,
  User,
  ShieldAlert,
  Activity
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { CorrelationStep } from '../../types/forensics';
import { sound } from '../../utils/sound';

export const CorrelationScreen: React.FC = () => {
  const {
    correlationSteps,
    selectedCorrelationStep,
    setSelectedCorrelationStep,
    channels,
    setSelectedChannelId,
    setActiveTab
  } = useForensic();

  const handleSelectStep = (step: CorrelationStep) => {
    sound.playAiPing();
    setSelectedCorrelationStep(step);
    setSelectedChannelId(step.channelId);
  };

  const channelDriftSamples = [
    { cam: 'Camera C01 (Entrance)', raw: '10:30:05', drift: '-67s', normalized: '10:31:12 IST' },
    { cam: 'Camera C02 (Checkout)', raw: '10:32:47', drift: '+95s', normalized: '10:31:12 IST' },
    { cam: 'Camera C03 (Parking)', raw: '10:28:51', drift: '-141s', normalized: '10:31:12 IST' },
    { cam: 'Camera C04 (Corridor)', raw: '10:32:48', drift: '+43s', normalized: '10:32:05 IST' }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 04</span>
            <span>•</span>
            <span className="text-[#BF5AF2]">Cross-Camera Spatial Tracking</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Multi-Camera Correlation & Timestamp Normalization
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('fusion')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1C2330] hover:bg-[#252F40] text-white text-xs font-medium border border-[#334055] transition-all"
          >
            <Layers className="w-3.5 h-3.5 text-[#64D2FF]" />
            <span>Open Video + Log Fusion</span>
          </button>
        </div>
      </div>

      {/* Timestamp Normalization Hero Banner (Visual Clock Offset Normalizer) */}
      <div className="mac-panel-elevated p-6 rounded-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#232C3D] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#30D158]/20 border border-[#30D158]/40 flex items-center justify-center text-[#30D158]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                Automated Timestamp Normalization Engine
              </h2>
              <p className="text-xs text-[#A2B0C0] mt-0.5">
                Surveillance cameras often run asynchronous internal clocks. The normalization engine automatically computes clock drift offsets against forensic reference time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#30D158] bg-[#12241A] px-3 py-1.5 rounded-lg border border-[#30D158]/30">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-bold">ALL 16 CHANNELS SYNCHRONIZED</span>
          </div>
        </div>

        {/* 4 Camera Drift Sample Table */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {channelDriftSamples.map((s, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-[#141923] border border-[#232C3D] space-y-2">
              <div className="text-xs font-bold text-white truncate">{s.cam}</div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#8E9AA8]">DVR Raw:</span>
                <span className="text-[#FF9F0A]">{s.raw}</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#8E9AA8]">Offset:</span>
                <span className="text-[#64D2FF]">{s.drift}</span>
              </div>
              <div className="flex justify-between text-xs font-mono pt-1.5 border-t border-white/5">
                <span className="text-[#8E9AA8]">Normalized:</span>
                <span className="text-[#30D158] font-bold">{s.normalized}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Multi-Camera Correlation Flow (Interactive Event Progression) */}
      <div className="mac-panel p-6 rounded-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
          <div className="flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-[#BF5AF2]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Chronological Incident Trajectory (#SUSPECT-01)
            </h3>
          </div>
          <span className="text-xs font-mono text-[#8E9AA8]">
            Click any step to inspect cross-camera evidence
          </span>
        </div>

        {/* Horizontal Pipeline Steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {correlationSteps.map((step) => {
            const isSelected = selectedCorrelationStep?.stepNumber === step.stepNumber;

            return (
              <div
                key={step.stepNumber}
                onClick={() => handleSelectStep(step)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#1D172E] border-[#BF5AF2] shadow-mac-glow'
                    : 'bg-[#141923] border-[#232C3D] hover:border-[#384860]'
                }`}
              >
                {/* Step badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded bg-[#BF5AF2]/20 text-[#BF5AF2] text-[10px] font-mono font-bold">
                    STEP 0{step.stepNumber}
                  </span>
                  <span className="text-[11px] font-mono text-[#30D158] font-bold">
                    {step.confidence}% Match
                  </span>
                </div>

                <div className="text-xs font-mono text-[#64D2FF] font-semibold">{step.channelName}</div>
                <div className="text-sm font-bold text-white mt-1 leading-snug">{step.action}</div>
                <div className="text-[11px] text-[#30D158] font-mono mt-2">{step.timeNormalized}</div>
                <div className="text-[10px] text-[#8E9AA8] font-mono mt-0.5">Raw: {step.timeRaw}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Evidence Correlation Inspector */}
      {selectedCorrelationStep && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Incident Narrative & Spatial Zone */}
          <div className="lg:col-span-7 mac-panel p-6 rounded-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF453A]" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Spatial Incident Details: Step 0{selectedCorrelationStep.stepNumber}
                </h4>
              </div>
              <span className="text-xs font-mono text-[#64D2FF] bg-[#16202C] px-2 py-0.5 rounded">
                {selectedCorrelationStep.zone}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
                <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block mb-1">
                  Actor & Physical Description
                </span>
                <span className="text-sm font-semibold text-white">
                  {selectedCorrelationStep.actor}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
                <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block mb-1">
                  Investigative Forensic Finding
                </span>
                <p className="text-xs text-[#E2E8F0] leading-relaxed">
                  {selectedCorrelationStep.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
                  <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Normalized Timestamp</span>
                  <span className="text-xs font-bold text-[#30D158] font-mono mt-1 block">
                    {selectedCorrelationStep.timeNormalized}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
                  <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Delta Since Ingress</span>
                  <span className="text-xs font-bold text-[#64D2FF] font-mono mt-1 block">
                    +{selectedCorrelationStep.deltaSeconds} Seconds
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Video Snapshot Evidence Reference */}
          <div className="lg:col-span-5 mac-panel p-6 rounded-xl space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#232C3D] pb-3">
                <Camera className="w-4 h-4 text-[#0A84FF]" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Cryptographic Frame Snapshot
                </h4>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-[#090C12] border border-[#232C3D] space-y-3">
                <div className="h-32 rounded-lg bg-[#121620] border border-white/5 flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
                  <div className="absolute inset-0 cctv-scanlines pointer-events-none" />
                  <span className="text-xs font-mono font-bold text-[#30D158] z-10">
                    [EVIDENCE SNAPSHOT CROP: {selectedCorrelationStep.channelId}]
                  </span>
                  <span className="text-[10px] font-mono text-[#A2B0C0] mt-1 z-10">
                    {selectedCorrelationStep.timeNormalized}
                  </span>
                  <span className="text-[10px] font-mono text-[#64D2FF] mt-2 z-10">
                    Ref: {selectedCorrelationStep.evidenceRef}
                  </span>
                </div>

                <div className="flex justify-between text-[11px] font-mono text-[#8E9AA8]">
                  <span>Frame Hash:</span>
                  <span className="text-white">e8c9...31f2</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setSelectedChannelId(selectedCorrelationStep.channelId);
                  setActiveTab('video');
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] text-white font-semibold text-xs shadow-mac-bevel transition-all"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Jump to Live Camera Feed ({selectedCorrelationStep.channelId})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
