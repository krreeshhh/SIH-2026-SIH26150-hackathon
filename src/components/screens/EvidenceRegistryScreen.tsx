import React from 'react';
import {
  Archive,
  Terminal,
  Download,
  CheckCircle2,
  Database,
  Server,
  Key,
  HardDrive,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';

export const EvidenceRegistryScreen: React.FC = () => {
  const {
    openHexViewer,
    setIsExportModalOpen,
    caseDetails,
    setActiveTab
  } = useForensic();

  const evidenceItems = [
    {
      id: 'EVD-DVR-2026-042-A.E01',
      name: 'Primary Bitstream Image Container (LUKS Encrypted)',
      type: 'Forensic Image (E01 / dc3dd)',
      storageLoc: 's3://evidence-raw/case-042/EVD-DVR-2026-042-A.E01',
      size: '4000.0 GB',
      verification: 'Bitstream Verified Match (SHA-256 Chained)',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-REMUXED-MP4-STREAMS.TAR',
      name: 'Dual-Sig Carved & Remuxed Video Clips (0 Bytes Re-encoded)',
      type: 'S3 Object Storage (MinIO)',
      storageLoc: 's3://forensic-vault/case-042/remuxed-mp4/',
      size: '348.2 MB',
      verification: '247 Chunks Dual-Signature Validated',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-POSTGRES-METADATA.JSONB',
      name: 'PostgreSQL Normalized Metadata Schema & FTS Index',
      type: 'PostgreSQL 16 (JSONB Table)',
      storageLoc: 'postgres://dvr_forensics/cases/dvr_2026_042',
      size: '14.8 MB',
      verification: 'XGBoost & BiLSTM Schema Attested',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-FAISS-EMBEDDINGS.INDEX',
      name: 'FAISS Vector Similarity Re-ID Embeddings Index',
      type: 'Vector Index (FAISS FlatIP)',
      storageLoc: 's3://forensic-vault/case-042/faiss_index.bin',
      size: '8.4 MB',
      verification: 'Cross-Camera Re-ID Vector Match',
      status: 'VERIFIED'
    },
    {
      id: 'EVD-NVR-SYSLOG.BIN',
      name: 'Decoded Hardware Alarm & Kernel Log Stream',
      type: 'System Audit Log',
      storageLoc: 's3://evidence-raw/case-042/syslog.bin',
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
            <span>Stage 07 of 10</span>
            <span>•</span>
            <span className="text-[#0071E3]">Evidence Storage & Case Database</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Evidence Vault & Searchable Case Database
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            All recovered MP4 video clips are safely stored in secure S3 storage, while timestamps, suspect tracks, and forensic logs are organized in a high-speed database (PostgreSQL) with instant search and vector indexing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Case Evidence Package</span>
          </button>
        </div>
      </div>

      {/* Database & Storage Architecture KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="mac-panel p-4 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
            <span>S3 VIDEO VAULT</span>
            <Server className="w-3.5 h-3.5 text-[#0071E3]" />
          </div>
          <div className="text-base font-bold text-[#0F172A] font-mono">Secure Object Store</div>
          <div className="text-xs text-[#16A34A] font-mono">247 Recovered MP4 Clips Stored</div>
        </div>

        <div className="mac-panel p-4 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
            <span>SEARCHABLE DATABASE</span>
            <Database className="w-3.5 h-3.5 text-[#7C3AED]" />
          </div>
          <div className="text-base font-bold text-[#0F172A] font-mono">PostgreSQL Database</div>
          <div className="text-xs text-[#7C3AED] font-mono">Full-Text & Vector Search Indexed</div>
        </div>

        <div className="mac-panel p-4 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
            <span>DISK ENCRYPTION</span>
            <Key className="w-3.5 h-3.5 text-[#16A34A]" />
          </div>
          <div className="text-base font-bold text-[#0F172A] font-mono">Encrypted Volume</div>
          <div className="text-xs text-[#16A34A] font-mono">AES-256 Air-Gapped Security</div>
        </div>
      </div>

      {/* Table of Evidence Containers */}
      <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              Case Evidence Artifacts ({evidenceItems.length} Verified Items)
            </h2>
          </div>
          <span className="text-xs font-mono text-[#16A34A] font-semibold">Integrity Verified & Chained</span>
        </div>

        <div className="space-y-2.5">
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
                  <div className="text-[10px] font-mono text-[#94A3B8] mt-0.5">{item.storageLoc}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openHexViewer(`${item.name} (${item.id})`, 0)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-white hover:bg-[#F8FAFC] text-[#0071E3] text-xs font-mono border border-[#CBD5E1] transition-colors shadow-xs cursor-pointer"
                  >
                    <Terminal className="w-3 h-3" />
                    <span>Inspect Raw Hex</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-1.5 rounded bg-white border border-[#E2E8F0] flex justify-between font-mono">
                  <span className="text-[#64748B]">File Size:</span>
                  <span className="text-[#0F172A] font-medium">{item.size}</span>
                </div>
                <div className="p-1.5 rounded bg-white border border-[#E2E8F0] flex justify-between font-mono">
                  <span className="text-[#64748B]">Integrity Verification:</span>
                  <span className="text-[#16A34A] font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {item.verification}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('video')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 06: Multi-Camera Video Player</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 07 of 10</span>
          <span>•</span>
          <span className="text-[#0071E3] font-bold">Evidence Vault & Database Synced</span>
        </div>

        <button
          onClick={() => setActiveTab('custody')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 08 (Tamper-Proof Hash Chain)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
