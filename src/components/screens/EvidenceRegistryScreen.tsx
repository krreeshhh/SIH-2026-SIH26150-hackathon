import React from 'react';
import {
  Archive,
  Terminal,
  Download,
  ShieldCheck,
  FileCode,
  HardDrive,
  Copy,
  Check
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';

export const EvidenceRegistryScreen: React.FC = () => {
  const {
    caseDetails,
    recoveredFragments,
    openHexViewer,
    setIsExportModalOpen
  } = useForensic();

  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const evidenceItems = [
    {
      id: 'EVD-DVR-2026-042-A.E01',
      name: 'Primary Bitstream Image Container',
      type: 'Forensic Image (E01)',
      size: '4000.0 GB',
      hash: caseDetails.sha256Hash,
      status: 'VERIFIED',
      sectors: '0x00000000 - 0x3A386000'
    },
    {
      id: 'EVD-CARVED-STREAMS.TAR',
      name: 'Carved Deleted Surveillance Streams Archive',
      type: 'Recovered Stream Container',
      size: '348.2 MB',
      hash: '7e1c8841a02938b8c71e89123049b1287e098412c98b21008833441199a0bf21',
      status: 'VERIFIED',
      sectors: 'Unallocated Cluster Slices'
    },
    {
      id: 'EVD-ANPR-MH02CB8841.JPG',
      name: 'Extracted ANPR High-Resolution Keyframe',
      type: 'Cryptographic Frame Snapshot',
      size: '4.8 MB',
      hash: '98d30112fa78901234bc5678901234def5678901234567890abcdef123456789',
      status: 'VERIFIED',
      sectors: 'LBA 0x0274A000'
    },
    {
      id: 'EVD-NVR-SYSLOG.BIN',
      name: 'Decoded Hardware Alarm & Kernel Log Stream',
      type: 'System Audit Log',
      size: '12.4 MB',
      hash: '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      status: 'VERIFIED',
      sectors: 'LBA 0x00004000'
    }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Evidence Master</span>
            <span>•</span>
            <span className="text-[#64D2FF]">Cryptographic Artifact Inventory</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Evidence Registry & Raw Hex Inspector
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] text-white text-xs font-semibold shadow-mac-bevel transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Seizure Package</span>
          </button>
        </div>
      </div>

      {/* Table of Evidence Containers */}
      <div className="mac-panel p-6 rounded-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0A84FF]" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Seized Artifacts & Image Registry
            </h2>
          </div>
          <span className="text-xs font-mono text-[#30D158]">All Hashes Attested</span>
        </div>

        <div className="space-y-3">
          {evidenceItems.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-[#141923] border border-[#232C3D] hover:border-[#384860] transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white font-mono">{item.id}</span>
                    <span className="text-xs font-mono text-[#64D2FF] bg-[#16202C] px-2 py-0.5 rounded border border-[#2D3C52]">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-xs text-[#A2B0C0] mt-0.5">{item.name}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openHexViewer(`${item.name} (${item.id})`, 0)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#1C2330] hover:bg-[#242D3C] text-[#64D2FF] text-xs font-mono border border-[#334055] transition-colors"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Inspect Hex</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 rounded bg-[#0F131C] border border-white/5 flex justify-between">
                  <span className="text-[#8E9AA8]">Container Size:</span>
                  <span className="text-white font-semibold">{item.size}</span>
                </div>
                <div className="p-2 rounded bg-[#0F131C] border border-white/5 flex justify-between">
                  <span className="text-[#8E9AA8]">Sector Scope:</span>
                  <span className="text-white">{item.sectors}</span>
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#0A0D14] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-2">
                <div className="truncate">
                  <span className="text-[#8E9AA8] mr-2">SHA-256:</span>
                  <span className="text-[#30D158] truncate">{item.hash}</span>
                </div>
                <button
                  onClick={() => copyText(item.hash, item.id)}
                  className="flex items-center gap-1 text-[11px] text-[#0A84FF] hover:text-[#64D2FF] shrink-0"
                >
                  {copiedId === item.id ? <Check className="w-3 h-3 text-[#30D158]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
