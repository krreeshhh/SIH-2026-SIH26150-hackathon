import React from 'react';
import {
  GitMerge,
  Clock,
  CheckCircle2,
  Camera,
  Play,
  Layers,
  MapPin
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { CorrelationStep } from '../../types/forensics';
import { sound } from '../../utils/sound';

export const CorrelationScreen: React.FC = () => {
  const {
    correlationSteps,
    selectedCorrelationStep,
    setSelectedCorrelationStep,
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
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Module 04</span>
            <span>•</span>
            <span className="text-[#7C3AED]">Cross-Camera Spatial Tracking</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Multi-Camera Correlation & Timestamp Normalization
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('fusion')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-medium border border-[#CBD5E1] transition-all shadow-xs"
          >
            <Layers className="w-3.5 h-3.5 text-[#0071E3]" />
            <span>Open Video + Log Fusion</span>
          </button>
        </div>
      </div>

      {/* Timestamp Normalization Hero Banner */}
      <div className="mac-panel p-5 rounded-xl space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A]">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono tracking-wider">
                Automated Timestamp Normalization Engine
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Surveillance camera clock drift offset compensation against forensic reference time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-[#16A34A] bg-[#DCFCE7] px-2.5 py-1 rounded-md border border-[#86EFAC]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="font-bold">ALL 16 CHANNELS SYNCHRONIZED</span>
          </div>
        </div>

        {/* 4 Camera Drift Sample Table */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {channelDriftSamples.map((s, idx) => (
            <div key={idx} className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <div className="text-xs font-bold text-[#0F172A] truncate">{s.cam}</div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#64748B]">DVR Clock:</span>
                <span className="text-[#D97706]">{s.raw}</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#64748B]">Offset:</span>
                <span className="text-[#0071E3] font-medium">{s.drift}</span>
              </div>
              <div className="flex justify-between text-xs font-mono pt-1 border-t border-[#E2E8F0]">
                <span className="text-[#64748B]">Normalized:</span>
                <span className="text-[#16A34A] font-bold">{s.normalized}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Multi-Camera Correlation Flow */}
      <div className="mac-panel p-5 rounded-xl space-y-3">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-[#7C3AED]" />
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              Chronological Incident Trajectory (#SUSPECT-01)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">
            Click any step to inspect cross-camera evidence
          </span>
        </div>

        {/* Horizontal Pipeline Steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
          {correlationSteps.map((step) => {
            const isSelected = selectedCorrelationStep?.stepNumber === step.stepNumber;

            return (
              <div
                key={step.stepNumber}
                onClick={() => handleSelectStep(step)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#F5F3FF] border-[#7C3AED] shadow-xs'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="px-1.5 py-0.2 rounded bg-[#EDE9FE] text-[#7C3AED] text-[10px] font-mono font-bold">
                    STEP 0{step.stepNumber}
                  </span>
                  <span className="text-[10px] font-mono text-[#16A34A] font-bold">
                    {step.confidence}%
                  </span>
                </div>

                <div className="text-xs font-mono text-[#0071E3] font-semibold">{step.channelName}</div>
                <div className="text-xs font-bold text-[#0F172A] mt-0.5 leading-snug">{step.action}</div>
                <div className="text-[10px] text-[#16A34A] font-mono mt-1.5">{step.timeNormalized}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Evidence Correlation Inspector */}
      {selectedCorrelationStep && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left 7 Cols: Incident Narrative */}
          <div className="lg:col-span-7 mac-panel p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#DC2626]" />
                <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  Spatial Details: Step 0{selectedCorrelationStep.stepNumber}
                </h4>
              </div>
              <span className="text-xs font-mono text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded">
                {selectedCorrelationStep.zone}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-0.5">
                  Actor & Physical Description
                </span>
                <span className="text-xs font-semibold text-[#0F172A]">
                  {selectedCorrelationStep.actor}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-0.5">
                  Investigative Forensic Finding
                </span>
                <p className="text-xs text-[#334155] leading-relaxed">
                  {selectedCorrelationStep.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">Normalized Timestamp</span>
                  <span className="text-xs font-bold text-[#16A34A] font-mono mt-0.5 block">
                    {selectedCorrelationStep.timeNormalized}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">Delta Since Ingress</span>
                  <span className="text-xs font-bold text-[#0071E3] font-mono mt-0.5 block">
                    +{selectedCorrelationStep.deltaSeconds} Seconds
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Video Snapshot Reference */}
          <div className="lg:col-span-5 mac-panel p-5 rounded-xl space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
                <Camera className="w-4 h-4 text-[#0071E3]" />
                <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  Cryptographic Frame Snapshot
                </h4>
              </div>

              <div className="mt-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <div className="h-28 rounded-md bg-[#0F172A] flex flex-col items-center justify-center text-center p-3 relative overflow-hidden">
                  <span className="text-xs font-mono font-bold text-[#4ADE80]">
                    [SNAPSHOT: {selectedCorrelationStep.channelId}]
                  </span>
                  <span className="text-[10px] font-mono text-[#94A3B8] mt-0.5">
                    {selectedCorrelationStep.timeNormalized}
                  </span>
                  <span className="text-[10px] font-mono text-[#60A5FA] mt-1">
                    Ref: {selectedCorrelationStep.evidenceRef}
                  </span>
                </div>

                <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
                  <span>Frame Status:</span>
                  <span className="text-[#16A34A] font-semibold">Integrity Verified</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setSelectedChannelId(selectedCorrelationStep.channelId);
                  setActiveTab('video');
                }}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Jump to Camera Feed ({selectedCorrelationStep.channelId})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
