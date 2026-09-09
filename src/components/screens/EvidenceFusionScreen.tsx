import React, { useState } from 'react';
import {
  Layers,
  Video,
  FileText,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  Terminal,
  ShieldAlert,
  Play
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { SystemLogEntry, AiDetectionEvent } from '../../types/forensics';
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
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 05</span>
            <span>•</span>
            <span className="text-[#64D2FF]">Multi-Modal Forensic Synthesis</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Evidence Fusion: Video + Metadata + System Logs
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#30D158] bg-[#12241A] px-3 py-1.5 rounded-lg border border-[#30D158]/30">
          <CheckCircle2 className="w-4 h-4" />
          <span>REAL-TIME MULTI-STREAM FUSION SYNCED</span>
        </div>
      </div>

      {/* Two-Track Synchronized Timeline View: VIDEO TRACK vs NVR SYSTEM LOG TRACK */}
      <div className="mac-panel-elevated p-6 rounded-xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
          <div>
            <h2 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              Aligned Synchronized Multi-Track Timeline
            </h2>
            <span className="text-xs text-[#8E9AA8]">
              Simultaneous playback alignment between CCTV visual frame triggers and internal NVR kernel logs
            </span>
          </div>
          <span className="text-xs font-mono text-[#64D2FF]">Time Window: 10:30:00 — 10:35:00 IST</span>
        </div>

        {/* Video Track Row */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#64D2FF] font-bold">
            <Video className="w-4 h-4" />
            <span>TRACK 01: CCTV VIDEO EVENTS & AI DETECTIONS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {detections.slice(0, 4).map((det) => (
              <div
                key={det.id}
                onClick={() => {
                  setSelectedChannelId(det.channelId);
                  sound.playAiPing();
                }}
                className="p-3.5 rounded-lg bg-[#141E2C] border border-[#233852] hover:border-[#0A84FF] transition-all cursor-pointer space-y-1.5"
              >
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-[#30D158] font-bold">{det.normalizedTime} IST</span>
                  <span className="text-[#64D2FF]">[{det.channelId}]</span>
                </div>
                <div className="text-xs font-bold text-white truncate">{det.label}</div>
                <div className="text-[10px] text-[#A2B0C0] truncate">{det.details}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alignment Divider */}
        <div className="relative flex items-center justify-center my-2">
          <div className="w-full h-[1px] bg-[#232C3D]" />
          <span className="absolute bg-[#121620] px-3 py-0.5 rounded-full text-[10px] font-mono text-[#8E9AA8] border border-[#232C3D]">
            CHRONOLOGICAL TIME LOCKSTEP ALIGNED
          </span>
        </div>

        {/* System Log Track Row */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF9F0A] font-bold">
            <FileText className="w-4 h-4" />
            <span>TRACK 02: NVR KERNEL, HARDWARE PIR & SENSOR LOGS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {systemLogs.slice(0, 4).map((log) => {
              const isSelected = selectedLogId === log.id;

              return (
                <div
                  key={log.id}
                  onClick={() => handleSelectLog(log)}
                  className={`p-3.5 rounded-lg border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-[#2A2012] border-[#FF9F0A] shadow-mac-glow'
                      : 'bg-[#18181F] border-[#2E2838] hover:border-[#FF9F0A]/50'
                  }`}
                >
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-[#FF9F0A] font-bold">{log.timestampNormalized} IST</span>
                    <span className="text-[#A2B0C0]">[{log.source}]</span>
                  </div>
                  <div className="text-xs font-bold text-white truncate">{log.eventType}</div>
                  <div className="text-[10px] text-[#A2B0C0] truncate">{log.message}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cross-Verification Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Selected Log Inspection */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#FF9F0A]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                System Log Entry: {selectedLog.id}
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#2A1515] text-[#FF453A] border border-[#FF453A]/40 font-bold">
              {selectedLog.severity.toUpperCase()}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-white/5 font-mono">
              <span className="text-[#8E9AA8]">Normalized Timestamp:</span>
              <span className="text-[#30D158] font-bold">{selectedLog.timestampNormalized} IST</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5 font-mono">
              <span className="text-[#8E9AA8]">Source Device / Subsystem:</span>
              <span className="text-white font-semibold">{selectedLog.source}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5 font-mono">
              <span className="text-[#8E9AA8]">Event Category:</span>
              <span className="text-[#FF9F0A] font-bold">{selectedLog.eventType}</span>
            </div>
            <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D]">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block mb-1">Log Message Text</span>
              <p className="text-xs font-mono text-white leading-relaxed">{selectedLog.message}</p>
            </div>
          </div>
        </div>

        {/* Right: Matched Video Frame Evidence */}
        <div className="mac-panel p-6 rounded-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-[#0A84FF]" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Fused CCTV Video Correlation
                </h3>
              </div>
              <span className="text-xs font-mono text-[#30D158]">FUSION MATCH: 99.8%</span>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-[#0F131C] border border-[#232C3D] space-y-3">
              <div className="text-xs text-[#E2E8F0] leading-relaxed">
                The internal system log timestamp mathematically matches the visual AI detection timestamp down to 1.0 second accuracy after offset compensation. This provides indisputable forensic corroboration.
              </div>

              <div className="p-3 rounded-lg bg-[#141E2C] border border-[#233852] flex justify-between items-center text-xs font-mono">
                <span className="text-[#8E9AA8]">Channel Feed:</span>
                <span className="text-[#64D2FF] font-bold">{selectedLog.channelId || 'Global NVR'}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                if (selectedLog.channelId) setSelectedChannelId(selectedLog.channelId);
                setActiveTab('video');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] text-white font-semibold text-xs shadow-mac-bevel transition-all"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Verify Frame in Video Analysis Workspace</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
