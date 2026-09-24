import React, { useState } from 'react';
import {
  Lock,
  Volume2,
  Database,
  FileCheck,
  Server,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  HardDrive,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const SettingsScreen: React.FC = () => {
  const {
    writeBlockerLocked,
    toggleWriteBlocker,
    soundEnabled,
    toggleSound,
    caseDetails,
    updateCaseDetails,
    queueMetrics,
    setActiveTab
  } = useForensic();

  const [hashAlgo, setHashAlgo] = useState<'sha256' | 'sha3' | 'blake3'>('sha256');
  const [autoVerify, setAutoVerify] = useState<boolean>(true);
  const [workerCount, setWorkerCount] = useState<number>(8);
  const [contaminationRate, setContaminationRate] = useState<number>(0.05);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
          <span>Deployment & Security Wrapper</span>
          <span>•</span>
          <span className="text-[#0071E3]">Docker Compose Air-Gapped Stack</span>
        </div>
        <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
          Forensic Workstation & Offline Engine Settings
        </h1>
        <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
          The entire stack ships as a standalone Docker Compose bundle engineered to run 100% offline on a ruggedized field workstation with LUKS disk encryption at rest and zero external network connectivity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Panel 1: Hardware Write-Blocker Bridge */}
        <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#16A34A]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Hardware Write-Blocker Bridge
              </h2>
            </div>
            <span className={`px-2 py-0.2 rounded text-xs font-mono font-bold ${
              writeBlockerLocked ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEE2E2] text-[#DC2626]'
            }`}>
              {writeBlockerLocked ? 'READ-ONLY LATCH ON' : 'UNPROTECTED'}
            </span>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Hardware-level write blocking physically drops write commands at controller bus level, guaranteeing 0 bytes written to source disks.
          </p>

          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#0F172A]">Physical Read-Only Latch</div>
              <div className="text-[11px] text-[#64748B]">SATA / NVMe Physical Immobility</div>
            </div>
            <button
              onClick={toggleWriteBlocker}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
                writeBlockerLocked
                  ? 'bg-[#16A34A] text-white hover:bg-[#15803D]'
                  : 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
              }`}
            >
              {writeBlockerLocked ? 'LOCK ENGAGED' : 'ENGAGE LOCK'}
            </button>
          </div>
        </div>

        {/* Panel 2: Offline Air-Gap Security Stack */}
        <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Air-Gapped Field Station Security
              </h2>
            </div>
            <span className="text-xs font-mono text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded font-semibold">
              OFFLINE ENFORCED
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Deployment Bundle</span>
              <span className="font-semibold text-[#0F172A] font-mono">Docker Compose v2.24 (Offline)</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Storage Encryption</span>
              <span className="font-semibold text-[#16A34A] font-mono">LUKS Volume (AES-XTS-PLAIN64)</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Authentication & RBAC</span>
              <span className="font-semibold text-[#0071E3] font-mono">JWT Auth (Examiner vs Admin)</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-[#64748B]">External Network Activity</span>
              <span className="font-bold text-[#16A34A] font-mono">0 Bytes Outbound (Isolated)</span>
            </div>
          </div>
        </div>

        {/* Panel 3: Celery Worker & Redis Broker Settings */}
        <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-[#7C3AED]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Celery & Redis Worker Pool
              </h2>
            </div>
            <span className="text-xs font-mono text-[#7C3AED] bg-[#F5F3FF] px-2 py-0.5 rounded font-semibold">
              Concurrency: {workerCount} Threads
            </span>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Controls worker concurrency for FastAPI chunked ingestion and parallel dual-signature carving.
          </p>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Worker Concurrency:</span>
              <div className="flex items-center gap-1 font-mono">
                {[4, 8, 16, 32].map((cnt) => (
                  <button
                    key={cnt}
                    onClick={() => setWorkerCount(cnt)}
                    className={`px-2 py-0.5 rounded text-xs transition-colors cursor-pointer ${
                      workerCount === cnt
                        ? 'bg-[#7C3AED] text-white font-bold'
                        : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-1 border-t border-[#E2E8F0]">
              <span className="text-[#64748B]">Broker Backend:</span>
              <span className="font-mono text-[#0F172A]">{queueMetrics.broker}</span>
            </div>
          </div>
        </div>

        {/* Panel 4: ML Runtime & Isolation Forest Tuning */}
        <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#D97706]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                ONNX & Isolation Forest Engine
              </h2>
            </div>
            <span className="text-xs font-mono text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded font-semibold">
              Edge Runtime
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-[#64748B]">ML Inference Backend:</span>
              <span className="font-mono font-bold text-[#0071E3]">ONNX Runtime CPU / TorchScript</span>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-[#F1F5F9]">
              <span className="text-[#64748B]">Isolation Forest Contamination Rate:</span>
              <div className="flex items-center gap-1 font-mono">
                {[0.01, 0.05, 0.10].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setContaminationRate(rate)}
                    className={`px-2 py-0.5 rounded text-xs transition-colors cursor-pointer ${
                      contaminationRate === rate
                        ? 'bg-[#DC2626] text-white font-bold'
                        : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {rate}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panel 5: Legal & Case Metadata */}
        <div className="mac-panel p-5 rounded-xl space-y-3 lg:col-span-2 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-[#16A34A]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Legal Jurisdiction & Section 63(4) BSA Certifier
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-[#64748B] text-[10px] font-mono block uppercase mb-0.5">Lead Forensic Examiner</label>
              <input
                type="text"
                value={caseDetails.investigator}
                onChange={(e) => updateCaseDetails({ investigator: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-md bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div>
              <label className="text-[#64748B] text-[10px] font-mono block uppercase mb-0.5">Court Jurisdiction</label>
              <input
                type="text"
                value={caseDetails.courtJurisdiction}
                onChange={(e) => updateCaseDetails({ courtJurisdiction: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-md bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#0071E3]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('reports')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 09: BSA Sec 63(4) Certificate</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 10 of 10</span>
          <span>•</span>
          <span className="text-[#16A34A] font-bold">Offline Docker Compose Stack Ready</span>
        </div>

        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Return to Pipeline Overview</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
