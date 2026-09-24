import React, { useState } from 'react';
import {
  Layers,
  Video,
  FileText,
  CheckCircle2,
  Terminal,
  Play,
  ShieldAlert,
  AlertTriangle,
  RefreshCw,
  Activity,
  Zap,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { SystemLogEntry, TamperAnomalyEvent } from '../../types/forensics';
import { sound } from '../../utils/sound';

export const EvidenceFusionScreen: React.FC = () => {
  const {
    systemLogs,
    detections,
    tamperEvents,
    selectedTamperEvent,
    setSelectedTamperEvent,
    isScanningTamper,
    runIsolationForestScan,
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
            <span>Stage 05 of 10</span>
            <span>•</span>
            <span className="text-[#DC2626]">AI Tamper Detection & System Log Alignment</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Tamper Detection & System Log Alignment
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            AI scans for evidence tampering — such as missing seconds, bitrate jumps, or altered timestamps. It cross-checks video events against the DVR's internal system, alarm, and sensor logs to expose any manipulation with mathematical certainty.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={runIsolationForestScan}
            disabled={isScanningTamper}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanningTamper ? 'animate-spin' : ''}`} />
            <span>{isScanningTamper ? 'Scanning for Tampering...' : 'Run AI Tamper Scan'}</span>
          </button>
        </div>
      </div>

      {/* Isolation Forest Flagged Anomalies Grid */}
      <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#DC2626]" />
            <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono tracking-wider">
              Flagged Tamper Anomalies ({tamperEvents.length} Suspicious Events)
            </h2>
          </div>
          <span className="text-xs font-mono text-[#DC2626] bg-[#FEF2F2] px-2 py-0.5 rounded font-semibold border border-[#FCA5A5]">
            Anomaly Engine Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {tamperEvents.map((tEvt) => {
            const isSelected = selectedTamperEvent?.id === tEvt.id;

            return (
              <div
                key={tEvt.id}
                onClick={() => {
                  sound.playClick(1.1);
                  setSelectedTamperEvent(tEvt);
                  setSelectedChannelId(tEvt.channelId);
                }}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-[#FEF2F2] border-[#DC2626] shadow-xs'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#FCA5A5]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#0F172A]">{tEvt.id}</span>
                  <span className="px-1.5 py-0.2 rounded bg-[#FEE2E2] text-[#DC2626] text-[10px] font-mono font-bold">
                    ANOMALY SCORE: {tEvt.anomalyScore.toFixed(2)}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-bold text-[#0F172A]">{tEvt.anomalyType.replace(/_/g, ' ')}</div>
                  <div className="text-[10px] font-mono text-[#64748B] mt-0.5">
                    {tEvt.channelName} · {tEvt.timestampNormalized}
                  </div>
                </div>

                <p className="text-[11px] text-[#475569] leading-tight">
                  {tEvt.details}
                </p>

                <div className="pt-1.5 border-t border-black/5 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#0071E3]">Chunk: {tEvt.evidenceChunkId}</span>
                  <span className="text-[#DC2626] font-semibold">{tEvt.severity.toUpperCase()} PRIORITY</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two-Track Synchronized Timeline View */}
      <div className="mac-panel p-5 rounded-xl space-y-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div>
            <h2 className="text-xs font-bold text-[#0F172A] uppercase font-mono tracking-wider">
              Time-Synchronized Video & System Log Alignment
            </h2>
            <span className="text-xs text-[#64748B]">
              Side-by-side alignment between CCTV video footage, AI detections, and internal DVR kernel logs
            </span>
          </div>
          <span className="text-xs font-mono text-[#0071E3]">10:30:00 — 10:35:00 IST</span>
        </div>

        {/* Video Track Row */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#0071E3] font-bold">
            <Video className="w-3.5 h-3.5" />
            <span>TRACK 01: CCTV VIDEO EVENTS & AI SIGHTINGS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
            {detections.slice(0, 4).map((det) => (
              <div
                key={det.id}
                onClick={() => {
                  setSelectedChannelId(det.channelId);
                  sound.playAiPing();
                }}
                className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0071E3] transition-all cursor-pointer space-y-1 text-xs"
              >
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-[#16A34A] font-bold">{det.normalizedTime} IST</span>
                  <span className="text-[#0071E3]">[{det.channelId}]</span>
                </div>
                <div className="font-bold text-[#0F172A] truncate">{det.label}</div>
                <div className="text-[10px] text-[#64748B] truncate">{det.details}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alignment Divider */}
        <div className="relative flex items-center justify-center my-1">
          <div className="w-full h-[1px] bg-[#E2E8F0]" />
          <span className="absolute bg-white px-3 py-0.5 rounded-full text-[10px] font-mono text-[#64748B] border border-[#E2E8F0]">
            PERFECT CHRONOLOGICAL TIME ALIGNMENT (0.0s OFFSET)
          </span>
        </div>

        {/* System Log Track Row */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#D97706] font-bold">
            <FileText className="w-3.5 h-3.5" />
            <span>TRACK 02: DVR INTERNAL SYSTEM, ALARM & SENSOR LOGS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
            {systemLogs.slice(0, 4).map((log) => {
              const isSelected = selectedLogId === log.id;

              return (
                <div
                  key={log.id}
                  onClick={() => handleSelectLog(log)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer space-y-1 text-xs ${
                    isSelected
                      ? 'bg-[#FEF3C7] border-[#FDE68A] shadow-xs'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[#D97706] font-bold">{log.timestampNormalized} IST</span>
                    <span className="text-[#64748B]">[{log.source}]</span>
                  </div>
                  <div className="font-bold text-[#0F172A] truncate">{log.eventType}</div>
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
                Log Telemetry: {selectedLog.id}
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-[#FEE2E2] text-[#DC2626] font-bold">
              {selectedLog.severity.toUpperCase()}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-[#F1F5F9] font-mono">
              <span className="text-[#64748B]">Real Standard Time:</span>
              <span className="text-[#16A34A] font-bold">{selectedLog.timestampNormalized} IST</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F1F5F9] font-mono">
              <span className="text-[#64748B]">Source Device:</span>
              <span className="text-[#0F172A] font-medium">{selectedLog.source}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F1F5F9] font-mono">
              <span className="text-[#64748B]">Event Type:</span>
              <span className="text-[#D97706] font-bold">{selectedLog.eventType}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[10px] text-[#64748B] uppercase font-mono block mb-0.5">System Message</span>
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
                  Correlated Video Footage
                </h3>
              </div>
              <span className="text-xs font-mono text-[#16A34A] font-semibold">CROSS-MATCH: 99.8%</span>
            </div>

            <div className="mt-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
              <div className="text-[#475569] leading-relaxed">
                The internal DVR log timestamp matches the visual AI detection timestamp down to 1.0 second precision after clock drift compensation.
              </div>

              <div className="p-2 rounded bg-white border border-[#E2E8F0] flex justify-between items-center font-mono">
                <span className="text-[#64748B]">Camera Feed:</span>
                <span className="text-[#0071E3] font-bold">{selectedLog.channelId || 'Main DVR Unit'}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                if (selectedLog.channelId) setSelectedChannelId(selectedLog.channelId);
                setActiveTab('video');
              }}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Verify Frame in Video Player</span>
            </button>
          </div>
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('correlation')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 04: Person & Vehicle Tracking</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 05 of 10</span>
          <span>•</span>
          <span className="text-[#DC2626] font-bold">3 Tamper Anomalies Flagged</span>
        </div>

        <button
          onClick={() => setActiveTab('video')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 06 (Multi-Camera Video Player)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
