import React, { useState } from 'react';
import {
  GitMerge,
  Clock,
  CheckCircle2,
  Camera,
  Play,
  Layers,
  MapPin,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  FileSearch,
  Sparkles,
  Binary,
  Radio,
  Search,
  ArrowLeft,
  ArrowRight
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
    recoveredFragments,
    setActiveTab,
    openHexViewer,
    isFaissSearching,
    runFaissVectorReId
  } = useForensic();

  const [showUnattributedDrawer, setShowUnattributedDrawer] = useState<boolean>(false);

  const handleSelectStep = (step: CorrelationStep) => {
    sound.playAiPing();
    setSelectedCorrelationStep(step);
    setSelectedChannelId(step.channelId);
  };

  const channelDriftSamples = [
    { cam: 'Camera C01 (Entrance)', raw: '10:30:05', drift: '-67s', normalized: '10:31:12 IST', faissReId: '99.4% Cosine Sim' },
    { cam: 'Camera C04 (Corridor)', raw: '10:32:48', drift: '+43s', normalized: '10:32:05 IST', faissReId: '98.9% Cosine Sim' },
    { cam: 'Camera C05 (Vault Safe)', raw: '10:32:45', drift: 'BiLSTM', normalized: '10:32:45 IST', faissReId: '97.2% Cosine Sim' },
    { cam: 'Camera C07 (Getaway)', raw: '10:33:29', drift: '+12s', normalized: '10:33:17 IST', faissReId: '99.1% Cosine Sim' }
  ];

  const unattributedFragments = recoveredFragments.filter(
    (f) => f.attributionStatus === 'unattributed'
  );

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Stage 04 of 10</span>
            <span>•</span>
            <span className="text-[#7C3AED]">Multi-Camera Tracking & AI Re-ID</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Multi-Camera Suspect Tracking & AI Re-Identification
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            AI detects suspects and vehicles across all camera feeds. Fast vector similarity search matches the same person across multiple camera angles and timestamps, while sequential AI normalizes internal camera clock drifts into an accurate timeline.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={runFaissVectorReId}
            disabled={isFaissSearching}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <Search className={`w-3.5 h-3.5 ${isFaissSearching ? 'animate-spin' : ''}`} />
            <span>{isFaissSearching ? 'Searching Cameras...' : 'Run Cross-Camera Suspect Search'}</span>
          </button>
        </div>
      </div>

      {/* FAISS Re-ID & Timestamp Normalization Hero Banner */}
      <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono tracking-wider">
                AI Suspect Matching Across Multiple Cameras
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Tracking suspect feature signatures across 16 camera angles with sub-second time alignment.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-[#16A34A] bg-[#DCFCE7] px-2.5 py-1 rounded-md border border-[#86EFAC]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="font-bold">SUSPECT MATCH: 98.9% CONFIDENCE</span>
          </div>
        </div>

        {/* 4 Camera Drift & Vector Similarity Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {channelDriftSamples.map((s, idx) => (
            <div key={idx} className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 text-xs">
              <div className="font-bold text-[#0F172A] truncate">{s.cam}</div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[#64748B]">Raw Camera Clock:</span>
                <span className="text-[#D97706]">{s.raw}</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[#64748B]">AI Suspect Match:</span>
                <span className="text-[#7C3AED] font-semibold">{s.faissReId}</span>
              </div>
              <div className="flex justify-between font-mono text-[11px] pt-1 border-t border-[#E2E8F0]">
                <span className="text-[#64748B]">Real Standard Time:</span>
                <span className="text-[#16A34A] font-bold">{s.normalized}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Multi-Camera Correlation Flow */}
      <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-[#7C3AED]" />
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              Chronological Incident Trajectory (#SUSPECT-01 Tracked)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">
            Only verified attributed clips are placed on the active court timeline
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
                  <span className="text-[10px] font-mono text-[#16A34A] font-bold" title="Vector Match">
                    AI Match: {step.faissCosineSimilarity}%
                  </span>
                </div>

                <div className="text-xs font-mono text-[#0071E3] font-semibold">{step.channelName}</div>
                <div className="text-xs font-bold text-[#0F172A] mt-0.5 leading-snug">{step.action}</div>
                <div className="text-[10px] text-[#16A34A] font-mono mt-1.5">{step.timeNormalized}</div>
              </div>
            );
          })}
        </div>

        {/* Unattributed Clips Honest Disclosure Drawer */}
        <div className="pt-2 border-t border-[#E2E8F0]">
          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#64748B]" />
                <span className="text-xs font-mono font-semibold text-[#0F172A]">
                  42 clips recovered cleanly via carving but kept in safety archive (metadata unattributed).
                </span>
              </div>

              <button
                onClick={() => {
                  sound.playClick(1.0);
                  setShowUnattributedDrawer(!showUnattributedDrawer);
                }}
                className="flex items-center gap-1 text-[11px] font-mono text-[#0071E3] hover:underline self-start sm:self-auto cursor-pointer"
              >
                <span>{showUnattributedDrawer ? 'Hide Safety Archive' : 'Inspect Safety Archive (Courtroom Transparency)'}</span>
                {showUnattributedDrawer ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showUnattributedDrawer && (
              <div className="pt-2 border-t border-[#E2E8F0] space-y-2 text-xs">
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  These video chunks were extracted cleanly from raw sectors via dual-signature carving, but lack verified timestamp or camera headers. Rather than guessing timeline positions, they are preserved in an independent archive to prevent speculative evidence in court.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {unattributedFragments.map((uFrag) => (
                    <div
                      key={uFrag.id}
                      className="p-2 rounded bg-white border border-[#E2E8F0] flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-[#0F172A]">{uFrag.id}</span>
                          <span className="text-[10px] font-mono text-[#64748B] bg-[#F1F5F9] px-1 rounded">
                            {uFrag.sizeMb} MB
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-[#64748B] mt-0.5">
                          Sector: 0x{uFrag.sectorStart.toString(16).toUpperCase()} · {uFrag.keyframesDetected} Keyframes
                        </div>
                      </div>

                      <button
                        onClick={() => openHexViewer(`Unattributed: ${uFrag.id}`, uFrag.sectorStart)}
                        className="px-2 py-1 rounded bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0071E3] text-[10px] font-mono border border-[#CBD5E1] cursor-pointer"
                      >
                        Inspect Hex
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Evidence Correlation Inspector */}
      {selectedCorrelationStep && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left 7 Cols: Incident Narrative & ML Confidence */}
          <div className="lg:col-span-7 mac-panel p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#DC2626]" />
                <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  Suspect Tracking: Step 0{selectedCorrelationStep.stepNumber}
                </h4>
              </div>
              <span className="text-xs font-mono text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded font-medium">
                {selectedCorrelationStep.zone}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-0.5">
                  Tracked Actor & AI Re-ID Match
                </span>
                <span className="text-xs font-semibold text-[#0F172A]">
                  {selectedCorrelationStep.actor}
                </span>
              </div>

              {/* Multi-Model Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">AI Vector Match</span>
                  <span className="text-xs font-mono font-bold text-[#7C3AED] mt-0.5 block">
                    {selectedCorrelationStep.faissCosineSimilarity}% Match
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">Time Confidence</span>
                  <span className="text-xs font-mono font-bold text-[#16A34A] mt-0.5 block">
                    {selectedCorrelationStep.bilstmConfidence}% Sequence
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">Object Detection</span>
                  <span className="text-xs font-mono font-bold text-[#0071E3] mt-0.5 block">
                    {selectedCorrelationStep.confidence}% Confidence
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-0.5">
                  Forensic Finding & Activity Summary
                </span>
                <p className="text-xs text-[#334155] leading-relaxed">
                  {selectedCorrelationStep.description}
                </p>
                <div className="mt-1.5 pt-1.5 border-t border-[#E2E8F0] text-[11px] text-[#64748B] font-mono flex items-center justify-between">
                  <span>Evidence Ref: {selectedCorrelationStep.evidenceRef}</span>
                  <span className="text-[#16A34A]">Dual-Signature & Hash Chained</span>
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
                  Suspect Keyframe Snapshot
                </h4>
              </div>

              <div className="mt-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <div className="h-28 rounded-md bg-[#0F172A] flex flex-col items-center justify-center text-center p-3 relative overflow-hidden">
                  <span className="text-xs font-mono font-bold text-[#4ADE80]">
                    [AI DETECTION + TRACKING: {selectedCorrelationStep.channelId}]
                  </span>
                  <span className="text-[10px] font-mono text-[#94A3B8] mt-0.5">
                    {selectedCorrelationStep.timeNormalized}
                  </span>
                  <span className="text-[10px] font-mono text-[#60A5FA] mt-1">
                    Ref: {selectedCorrelationStep.evidenceRef} · Lossless MP4
                  </span>
                </div>

                <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
                  <span>Frame Hash Status:</span>
                  <span className="text-[#16A34A] font-semibold">SHA-256 Chained Match</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setSelectedChannelId(selectedCorrelationStep.channelId);
                  setActiveTab('video');
                }}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Jump to Camera Feed ({selectedCorrelationStep.channelId})</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('recovery')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 03: AI Timestamp Recovery</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 04 of 10</span>
          <span>•</span>
          <span className="text-[#7C3AED] font-bold">Suspect Tracking Match 98.9% Confidence</span>
        </div>

        <button
          onClick={() => setActiveTab('fusion')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 05 (Tamper & Log Alignment)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
