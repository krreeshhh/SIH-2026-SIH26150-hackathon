import React, { useState } from 'react';
import {
  FileCheck,
  Printer,
  Download,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Binary,
  Cpu,
  Layers,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';
import { sound } from '../../utils/sound';

export const ReportScreen: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    correlationSteps,
    certificateData,
    recoveredFragments,
    setIsExportModalOpen,
    setActiveTab
  } = useForensic();

  const [activeReportTab, setActiveReportTab] = useState<'full' | 'certificate'>('certificate');
  const profile = VENDOR_PROFILES[selectedVendor];

  const handlePrint = () => {
    sound.playClick(1.2);
    window.print();
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Stage 09 of 10</span>
            <span>•</span>
            <span className="text-[#16A34A]">Court Legal Certificate & Forensic Report</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Section 63(4) BSA Legal Certificate & Examination Report
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            Generates an official electronic evidence certificate under <strong>Section 63(4) of Bharatiya Sakshya Adhiniyam, 2023 (BSA)</strong> directly from the verified cryptographic ledger — including complete SHA-256 hash chains as proof of custody.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle between Full Report & Section 63(4) Certificate */}
          <div className="flex items-center p-0.5 rounded-md bg-white border border-[#CBD5E1] text-xs font-mono">
            <button
              onClick={() => setActiveReportTab('certificate')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                activeReportTab === 'certificate' ? 'bg-[#16A34A] text-white font-semibold' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              BSA Sec 63(4) Cert
            </button>
            <button
              onClick={() => setActiveReportTab('full')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                activeReportTab === 'full' ? 'bg-[#0071E3] text-white font-semibold' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Full Forensic Report
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-medium border border-[#CBD5E1] transition-all shadow-xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>

          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Bundle</span>
          </button>
        </div>
      </div>

      {/* Clean White Paper Container for Court Presentation */}
      <div className="max-w-3xl mx-auto bg-white border border-[#CBD5E1] rounded-xl p-8 shadow-sm space-y-6 text-[#0F172A] font-sans">
        {/* Court Header */}
        <div className="border-b border-[#E2E8F0] pb-5 space-y-2 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs font-mono text-[#16A34A] uppercase font-bold tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>DIRECTORATE OF FORENSIC SCIENCE SERVICES · CENTRAL FORENSIC SCIENCE LABORATORY</span>
          </div>

          <h2 className="text-xl font-bold tracking-wide text-[#0F172A] uppercase">
            CERTIFICATE UNDER SECTION 63(4) OF BHARATIYA SAKSHYA ADHINIYAM, 2023 (BSA)
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#64748B]">
            <span>CERT REF: <strong className="text-[#0F172A]">{certificateData.certificateId}</strong></span>
            <span>•</span>
            <span>CASE: <strong className="text-[#0071E3]">{caseDetails.caseId}</strong></span>
            <span>•</span>
            <span>DATE: <strong className="text-[#0F172A]">{certificateData.dateGenerated}</strong></span>
          </div>
        </div>

        {/* Tab: Section 63(4) BSA Electronic Certificate */}
        {activeReportTab === 'certificate' && (
          <div className="space-y-5 text-xs">
            <div className="p-3.5 rounded-lg bg-[#F0FDF4] border border-[#86EFAC] space-y-1 text-center">
              <span className="text-[10px] font-mono text-[#16A34A] font-bold uppercase block">
                STATUTORY ELECTRONIC EVIDENCE CERTIFICATE · ADMISSIBLE UNDER SEC 63(4) BSA
              </span>
              <h3 className="text-sm font-bold text-[#0F172A] font-mono">
                MATTER OF: {caseDetails.caseName.toUpperCase()}
              </h3>
            </div>

            {/* Legal Text */}
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <h4 className="text-xs font-bold text-[#16A34A] uppercase font-mono">
                1. Statutory Attestation by Lead Forensic Examiner
              </h4>
              <p className="text-xs text-[#334155] leading-relaxed italic">
                "{certificateData.legalText}"
              </p>
            </div>

            {/* Extraction & Cryptographic Parameters */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-[#0F172A] uppercase font-mono">
                2. Forensic Pipeline & Cryptographic Hash Chain Proof
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                  <span className="text-[#64748B] text-[10px] font-mono block">HARDWARE WRITE-BLOCKER:</span>
                  <span className="text-[#0F172A] font-semibold">{certificateData.writeBlockerType}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                  <span className="text-[#64748B] text-[10px] font-mono block">VENDOR & FIRMWARE:</span>
                  <span className="text-[#0F172A] font-semibold">{profile.name}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                  <span className="text-[#64748B] text-[10px] font-mono block">BITSTREAM REMUX ENGINE:</span>
                  <span className="text-[#16A34A] font-semibold">{certificateData.remuxEngine}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                  <span className="text-[#64748B] text-[10px] font-mono block">ML INFERENCE ENGINE:</span>
                  <span className="text-[#7C3AED] font-semibold">{certificateData.mlInferenceAttestation}</span>
                </div>
              </div>

              {/* Root Hash Chain Box */}
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] space-y-1 font-mono">
                <div className="flex justify-between text-[#64748B] text-[10px]">
                  <span>ROOT SHA-256 HASH CHAIN (PROOF OF CUSTODY):</span>
                  <span className="text-[#16A34A] font-bold">247 CHUNKS CHAINED</span>
                </div>
                <div className="text-xs font-bold text-[#0F172A] break-all">
                  {certificateData.sha256HashChainRoot}
                </div>
              </div>
            </div>

            {/* Evidentiary Transparency Split */}
            <div className="p-3 rounded-lg bg-[#F0FDF4] border border-[#86EFAC] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>CONFIDENCE TRANSPARENCY DISCLOSURE</span>
              </div>
              <p className="text-xs text-[#15803D] leading-relaxed">
                "205 of 247 carved video chunks carry high-confidence ML metadata attribution (94.2% mean confidence); 42 chunks are preserved in raw unallocated custody as unattributed to ensure zero speculative evidence is introduced."
              </p>
            </div>

            {/* Signatures */}
            <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-end gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#16A34A] text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>PKI DIGITAL SIGNATURE VERIFIED</span>
                </div>
                <div className="text-[10px] text-[#64748B] font-mono">
                  SHA-256 Hash Digest: Sealed & Timestamped
                </div>
              </div>

              <div className="text-right space-y-0.5">
                <div className="font-bold text-[#0F172A] text-xs">{certificateData.certifierName}</div>
                <div className="text-[10px] text-[#64748B]">{certificateData.designation}</div>
                <div className="text-[10px] text-[#475569]">{certificateData.laboratory}</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Full Forensic Report */}
        {activeReportTab === 'full' && (
          <div className="space-y-5 text-xs">
            {/* Section 1 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                1. EXECUTIVE SUMMARY & TARGET STORAGE
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">CASE NAME</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">{caseDetails.caseName}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">PROBED MAGIC</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block font-mono">{profile.magicBytesHex}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">CARVER CORE</span>
                  <span className="font-semibold text-[#0071E3] mt-0.5 block">Dual-Signature (H+F)</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">STORAGE SIZE</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">4.0 TB (Dahua Drive)</span>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                2. DUAL-SIGNATURE CARVING & ML ATTRIBUTION RESULTS
              </h3>
              <p className="text-[#334155] leading-relaxed">
                Utilizing <strong>Dual-Signature Chunk Carving</strong> and 32-ch stream demultiplexing, <strong>247 video chunks</strong> were carved and repackaged via FFmpeg into MP4 containers with <strong>0 bytes re-encoded</strong>. Missing and damaged metadata fields were reconstructed via <strong>XGBoost (tabular)</strong> and <strong>BiLSTM (sequential)</strong> models with explicit confidence scoring.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 rounded bg-[#EBF5FF] border border-[#BFDBFE]">
                  <span className="text-[10px] text-[#0071E3] font-mono block font-bold">TOTAL CHUNKS CARVED</span>
                  <span className="text-base font-bold text-[#0F172A] font-mono mt-0.5 block">247 Chunks</span>
                  <span className="text-[10px] text-[#64748B] font-mono">Dual-Sig (Header+Footer)</span>
                </div>
                <div className="p-2.5 rounded bg-[#DCFCE7] border border-[#86EFAC]">
                  <span className="text-[10px] text-[#16A34A] font-mono block font-bold">ATTRIBUTED CHUNKS</span>
                  <span className="text-base font-bold text-[#16A34A] font-mono mt-0.5 block">205 (83.0%)</span>
                  <span className="text-[10px] text-[#16A34A] font-mono">94.2% Mean Confidence</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#CBD5E1]">
                  <span className="text-[10px] text-[#64748B] font-mono block font-bold">UNATTRIBUTED REGISTRY</span>
                  <span className="text-base font-bold text-[#475569] font-mono mt-0.5 block">42 (17.0%)</span>
                  <span className="text-[10px] text-[#64748B] font-mono">Preserved For Honesty</span>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                3. MULTI-CAMERA CORRELATION & FAISS RE-ID TRAJECTORY
              </h3>
              <div className="space-y-1.5">
                {correlationSteps.map((step) => (
                  <div key={step.stepNumber} className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#0F172A]">Step 0{step.stepNumber}: {step.action} ({step.channelName})</div>
                      <div className="text-[10px] text-[#64748B]">{step.description}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[#16A34A] font-bold font-mono">{step.timeNormalized}</div>
                      <div className="text-[10px] text-[#7C3AED] font-mono">FAISS: {step.faissCosineSimilarity}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2 text-[10px] text-[#64748B]">
          <AlertCircle className="w-3.5 h-3.5 text-[#0071E3] shrink-0 mt-0.5" />
          <span>
            <strong>STATUTORY ATTESTATION NOTICE:</strong> Certified under Section 63(4) of the Bharatiya Sakshya Adhiniyam, 2023 (repealing Section 65B of the Indian Evidence Act, 1872). Cryptographic SHA-256 hash chains provide mathematical proof of custody.
          </span>
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="max-w-3xl mx-auto mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('custody')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 08: Tamper-Proof Hash Chain</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 09 of 10</span>
          <span>•</span>
          <span className="text-[#16A34A] font-bold">Section 63(4) BSA Certified</span>
        </div>

        <button
          onClick={() => setActiveTab('settings')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 10 (Offline Air-Gap Settings)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
