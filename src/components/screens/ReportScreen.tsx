import React, { useState } from 'react';
import {
  FileCheck,
  Printer,
  Download,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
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
    setIsExportModalOpen
  } = useForensic();

  const [activeReportTab, setActiveReportTab] = useState<'full' | 'certificate'>('full');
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
            <span>Module 07</span>
            <span>•</span>
            <span className="text-[#16A34A]">Court Certification</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Digital Forensic Examination Report & Sec 63 BSA Cert
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle between Full Report & Section 63 Certificate */}
          <div className="flex items-center p-0.5 rounded-md bg-white border border-[#CBD5E1] text-xs font-mono">
            <button
              onClick={() => setActiveReportTab('full')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeReportTab === 'full' ? 'bg-[#0071E3] text-white font-semibold' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Full Report
            </button>
            <button
              onClick={() => setActiveReportTab('certificate')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeReportTab === 'certificate' ? 'bg-[#16A34A] text-white font-semibold' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Sec 63 BSA Cert
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-medium border border-[#CBD5E1] transition-all shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>

          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all"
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
            <span>DIRECTORATE OF FORENSIC SCIENCE SERVICES · CYBER DIVISION</span>
          </div>

          <h2 className="text-xl font-bold tracking-wide text-[#0F172A] uppercase">
            DIGITAL FORENSIC EXAMINATION REPORT
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#64748B]">
            <span>CASE: <strong className="text-[#0F172A]">{caseDetails.caseId}</strong></span>
            <span>•</span>
            <span>EVIDENCE: <strong className="text-[#0071E3]">{caseDetails.evidenceId}</strong></span>
            <span>•</span>
            <span>DATE: <strong className="text-[#0F172A]">{caseDetails.dateCreated}</strong></span>
          </div>
        </div>

        {/* Tab 1: Full Forensic Report */}
        {activeReportTab === 'full' && (
          <div className="space-y-5 text-xs">
            {/* Section 1 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                1. EXECUTIVE SUMMARY & TARGET HARDWARE
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">CASE NAME</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">{caseDetails.caseName}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">APPLIANCE VENDOR</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">{profile.name}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">APPLIANCE TYPE</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">{caseDetails.deviceType}</span>
                </div>
                <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#64748B] font-mono block">STORAGE</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">4.0 TB (Surveillance Drive)</span>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                2. FORENSIC BITSTREAM ACQUISITION & INTEGRITY
              </h3>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[#64748B]">Acquisition Mode:</span>
                  <span className="text-[#16A34A] font-semibold">Physical Bit-Stream via Read-Only Hardware Bridge</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#64748B]">Container Format:</span>
                  <span className="text-[#0071E3] font-semibold">Expert Witness Format (E01) with CRC32</span>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-center">
                  <span className="text-[#64748B]">Cryptographic Verification:</span>
                  <span className="text-[#16A34A] font-bold">100% Bit-for-Bit Match Verified (NIST Standard)</span>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                3. UNALLOCATED STREAM CARVING & DELETED EVIDENCE
              </h3>
              <p className="text-xs text-[#334155] leading-relaxed">
                Using the <strong>{profile.filesystemName}</strong> engine, <strong>247 video fragments</strong> were carved from unallocated storage sectors. ML validation confirmed 218 valid streams with a 94.2% structural confidence score.
              </p>
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs space-y-0.5">
                <div className="text-[#16A34A] font-semibold">FRAG-2026-002 (Vault Safe Opening Incident)</div>
                <div className="text-[#64748B]">128.5 MB | 92 Keyframes Intact | Recovered from Unallocated Space</div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] border-b border-[#E2E8F0] pb-1 font-mono">
                4. MULTI-CAMERA CORRELATION & INCIDENT PATH
              </h3>
              <div className="space-y-1.5">
                {correlationSteps.map((step) => (
                  <div key={step.stepNumber} className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#0F172A]">Step 0{step.stepNumber}: {step.action} ({step.channelName})</div>
                      <div className="text-[10px] text-[#64748B]">{step.description}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[#16A34A] font-bold">{step.timeNormalized}</div>
                      <div className="text-[10px] text-[#0071E3]">{step.confidence}% Match</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Section 63 BSA / Sec 65B Electronic Certificate */}
        {activeReportTab === 'certificate' && (
          <div className="space-y-5 text-xs">
            <div className="p-3 rounded-lg bg-[#F0FDF4] border border-[#86EFAC] space-y-1 text-center">
              <span className="text-[10px] font-mono text-[#16A34A] font-bold uppercase">
                STATUTORY ELECTRONIC EVIDENCE CERTIFICATE PREPARED
              </span>
              <h3 className="text-sm font-bold text-[#0F172A] font-mono">
                CERTIFICATE UNDER {certificateData.actReference.toUpperCase()}
              </h3>
            </div>

            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <h4 className="text-xs font-bold text-[#16A34A] uppercase">
                Examiner Attestation & System Integrity Declaration
              </h4>
              <p className="text-xs text-[#334155] leading-relaxed italic">
                "{certificateData.legalText}"
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                <span className="text-[#64748B] text-[10px] block">HARDWARE WRITE-BLOCKER:</span>
                <span className="text-[#0F172A] font-semibold">{certificateData.writeBlockerType}</span>
              </div>
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                <span className="text-[#64748B] text-[10px] block">DEVICE TYPE:</span>
                <span className="text-[#0F172A] font-semibold">{certificateData.deviceType}</span>
              </div>
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                <span className="text-[#64748B] text-[10px] block">TOOL VERSION:</span>
                <span className="text-[#0F172A] font-semibold">{certificateData.acquisitionToolVersion}</span>
              </div>
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                <span className="text-[#64748B] text-[10px] block">INTEGRITY ATTESTATION:</span>
                <span className="text-[#16A34A] font-bold">{certificateData.integrityAttestation}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-end gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#16A34A] text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>PKI DIGITAL SIGNATURE VERIFIED</span>
                </div>
                <div className="text-[10px] text-[#64748B]">
                  Certificate Ref: {certificateData.certificateId}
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

        <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2 text-[10px] text-[#64748B]">
          <AlertCircle className="w-3.5 h-3.5 text-[#0071E3] shrink-0 mt-0.5" />
          <span>
            <strong>PROTOTYPE DEMO NOTICE:</strong> Generated by the DVR/NVR Forensic Analyzer prototype platform using simulated technical telemetry for hackathon evaluation.
          </span>
        </div>
      </div>
    </div>
  );
};
