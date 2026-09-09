import React from 'react';
import {
  Archive,
  Terminal,
  Download,
  CheckCircle2
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';

export const EvidenceRegistryScreen: React.FC = () => {
  const {
    openHexViewer,
    setIsExportModalOpen
  } = useForensic();

  const evidenceItems = [
    {
      id: 'EVD-DVR-2026-042-A.E01',
      name: 'Primary Bitstream Image Container',
      type: 'Forensic Image (E01)',
      size: '4000.0 GB',
      verification: 'Bitstream Verified Match',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-CARVED-STREAMS.TAR',
      name: 'Carved Deleted Surveillance Streams Archive',
      type: 'Recovered Stream Container',
      size: '348.2 MB',
      verification: '247 Streams Carved & Verified',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-ANPR-KEYFRAME.JPG',
      name: 'Extracted Vehicle High-Resolution Keyframe',
      type: 'Frame Snapshot',
      size: '4.8 MB',
      verification: 'Cryptographic Frame Snapshot Verified',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-NVR-SYSLOG.BIN',
      name: 'Decoded Hardware Alarm & Kernel Log Stream',
      type: 'System Audit Log',
      size: '12.4 MB',
      verification: 'System Log Audit Authenticated',
      status: 'VERIFIED'
    }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Evidence Master</span>
            <span>•</span>
            <span className="text-[#0071E3]">Artifact Inventory</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Evidence Registry & Raw Hex Inspector
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Seizure Package</span>
          </button>
        </div>
      </div>

      {/* Table of Evidence Containers */}
      <div className="mac-panel p-5 rounded-xl space-y-3">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              Seized Artifacts & Image Registry
            </h2>
          </div>
          <span className="text-xs font-mono text-[#16A34A] font-semibold">Integrity Attested</span>
        </div>

        <div className="space-y-2">
          {evidenceItems.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1] transition-all space-y-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0F172A] font-mono">{item.id}</span>
                    <span className="text-[10px] font-mono text-[#0071E3] bg-[#EBF5FF] px-1.5 py-0.2 rounded font-medium">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">{item.name}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openHexViewer(`${item.name} (${item.id})`, 0)}
                    className="flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-[#F8FAFC] text-[#0071E3] text-xs font-mono border border-[#CBD5E1] transition-colors shadow-xs"
                  >
                    <Terminal className="w-3 h-3" />
                    <span>Inspect Hex</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-1.5 rounded bg-white border border-[#E2E8F0] flex justify-between">
                  <span className="text-[#64748B]">Size:</span>
                  <span className="text-[#0F172A] font-medium">{item.size}</span>
                </div>
                <div className="p-1.5 rounded bg-white border border-[#E2E8F0] flex justify-between">
                  <span className="text-[#64748B]">Integrity Status:</span>
                  <span className="text-[#16A34A] font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {item.verification}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
