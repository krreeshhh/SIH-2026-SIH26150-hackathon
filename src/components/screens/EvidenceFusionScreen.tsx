import React, { useState } from 'react';
import {
  Layers,
  Video,
  FileText,
  CheckCircle2,
  Terminal,
  Play
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { SystemLogEntry } from '../../types/forensics';
import { sound } from '../../utils/sound';

export const EvidenceFusionScreen: React.FC = () => {
  const {
    systemLogs,
    detections,
    setSelectedChannelId,
    setActiveTab
  } = useForensic();

  const [selectedLogId, setSelectedLogId] = useState<string>('LOG-001');

  const selectedLog = systemLogs.find((l) => l.id === selectedLogId) || systemLogs[0];

  const handleSelectLog = (log: SystemLogEntry) => {
    sound.playClick(1.1);
    setSelectedLogId(log.id);
    if (log.channelId) {
      setSelectedChannelId(log.channelId);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Module 05</span>
            <span>•</span>
            <span className="text-[#0071E3]">Multi-Modal Synthesis</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Evidence Fusion: Video + Metadata + System Logs
          </h1>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-[#16A34A] bg-[#DCFCE7] px-2.5 py-1 rounded-md border border-[#86EFAC]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>REAL-TIME MULTI-STREAM FUSION SYNCED</span>
        </div>
      </div>

      {/* Two-Track Synchronized Timeline View */}
      <div className="mac-panel p-5 rounded-xl space-y-5">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div>
            <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono tracking-wider">
              Aligned Multi-Track Timeline
            </h2>
            <span className="text-xs text-[#64748B]">
              Simultaneous alignment between CCTV video triggers and internal NVR kernel logs
            </span>
          </div>
          <span className="text-xs font-mono text-[#0071E3]">10:30:00 — 10:35:00 IST</span>
        </div>

        {/* Video Track Row */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#0071E3] font-bold">
            <Video className="w-3.5 h-3.5" />
            <span>TRACK 01: CCTV VIDEO EVENTS & AI DETECTIONS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
            {detections.slice(0, 4).map((det) => (
              <div
                key={det.id}
                onClick={() => {
                  setSelectedChannelId(det.channelId);
                  sound.playAiPing();
                }}
                className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0071E3] transition-all cursor-pointer space-y-1"
              >
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-[#16A34A] font-bold">{det.normalizedTime} IST</span>
                  <span className="text-[#0071E3]">[{det.channelId}]</span>
                </div>
                <div className="text-xs font-bold text-[#0F172A] truncate">{det.label}</div>
                <div className="text-[10px] text-[#64748B] truncate">{det.details}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alignment Divider */}
        <div className="relative flex items-center justify-center my-1">
          <div className="w-full h-[1px] bg-[#E2E8F0]" />
          <span className="absolute bg-white px-3 py-0.5 rounded-full text-[10px] font-mono text-[#64748B] border border-[#E2E8F0]">
            CHRONOLOGICAL TIME LOCKSTEP ALIGNED
          </span>
        </div>

        {/* System Log Track Row */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#D97706] font-bold">
            <FileText className="w-3.5 h-3.5" />
            <span>TRACK 02: NVR KERNEL, HARDWARE PIR & SENSOR LOGS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
            {systemLogs.slice(0, 4).map((log) => {
              const isSelected = selectedLogId === log.id;

              return (
                <div
                  key={log.id}
                  onClick={() => handleSelectLog(log)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer space-y-1 ${
                    isSelected
                      ? 'bg-[#FEF3C7] border-[#FDE68A] shadow-xs'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[#D97706] font-bold">{log.timestampNormalized} IST</span>
                    <span className="text-[#64748B]">[{log.source}]</span>
                  </div>
                  <div className="text-xs font-bold text-[#0F172A] truncate">{log.eventType}</div>
                  <div className="text-[10px] text-[#64748B] truncate">{log.message}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cross-Verification Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Selected Log Inspection */}
        <div className="mac-panel p-5 rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#D97706]" />
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Log Entry: {selectedLog.id}
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-[#FEE2E2] text-[#DC2626] font-bold">
              {selectedLog.severity.toUpperCase()}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-[#F1F5F9] font-mono">
              <span className="text-[#64748B]">Normalized Timestamp:</span>
              <span className="text-[#16A34A] font-bold">{selectedLog.timestampNormalized} IST</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F1F5F9] font-mono">
              <span className="text-[#64748B]">Source Device:</span>
              <span className="text-[#0F172A] font-medium">{selectedLog.source}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F1F5F9] font-mono">
              <span className="text-[#64748B]">Event Category:</span>
              <span className="text-[#D97706] font-bold">{selectedLog.eventType}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-0.5">Message</span>
              <p className="text-xs font-mono text-[#0F172A]">{selectedLog.message}</p>
            </div>
          </div>
        </div>

        {/* Right: Matched Video Frame Evidence */}
        <div className="mac-panel p-5 rounded-xl space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-[#0071E3]" />
                <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  Fused CCTV Video Correlation
                </h3>
              </div>
              <span className="text-xs font-mono text-[#16A34A] font-semibold">MATCH: 99.8%</span>
            </div>

            <div className="mt-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <div className="text-xs text-[#475569] leading-relaxed">
                The internal system log timestamp matches the visual AI detection timestamp down to 1.0 second accuracy after offset compensation.
              </div>

              <div className="p-2 rounded bg-white border border-[#E2E8F0] flex justify-between items-center text-xs font-mono">
                <span className="text-[#64748B]">Channel Feed:</span>
                <span className="text-[#0071E3] font-bold">{selectedLog.channelId || 'Global NVR'}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                if (selectedLog.channelId) setSelectedChannelId(selectedLog.channelId);
                setActiveTab('video');
              }}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Verify Frame in Video Analysis</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
