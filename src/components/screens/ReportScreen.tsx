import React, { useState } from 'react';
import {
  FileCheck,
  Printer,
  Download,
  ShieldCheck,
  Lock,
  Cpu,
  CheckCircle2,
  Calendar,
  User,
  Building,
  Terminal,
  FileText,
  AlertCircle
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';
import { sound } from '../../utils/sound';

export const ReportScreen: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    recoveredFragments,
    detections,
    correlationSteps,
    certificateData,
    custodyBlocks,
    setIsExportModalOpen
  } = useForensic();

  const [activeReportTab, setActiveReportTab] = useState<'full' | 'certificate'>('full');
  const profile = VENDOR_PROFILES[selectedVendor];

  const handlePrint = () => {
    sound.playClick(1.2);
    window.print();
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 07</span>
            <span>•</span>
            <span className="text-[#30D158]">Court Evidence Certification</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Digital Forensic Examination Report & Sec 63 BSA Cert
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Toggle between Full Report & Section 63 Certificate */}
          <div className="flex items-center p-1 rounded-lg bg-[#141923] border border-[#232C3D] text-xs font-mono">
            <button
              onClick={() => setActiveReportTab('full')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeReportTab === 'full' ? 'bg-[#0A84FF] text-white font-bold' : 'text-[#8E9AA8] hover:text-white'
              }`}
            >
              Full Forensic Report
            </button>
            <button
              onClick={() => setActiveReportTab('certificate')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeReportTab === 'certificate' ? 'bg-[#30D158] text-black font-bold' : 'text-[#8E9AA8] hover:text-white'
              }`}
            >
              Sec 63 BSA Certificate
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C2330] hover:bg-[#252F40] text-white text-xs font-medium border border-[#334055] transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>

          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] text-white text-xs font-semibold shadow-mac-bevel transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Case Package</span>
          </button>
        </div>
      </div>

      {/* Realistic White/Clean PDF-Style Paper Container for Court Presentation */}
      <div className="max-w-4xl mx-auto bg-[#131720] border border-[#2A3547] rounded-xl p-8 shadow-2xl space-y-8 text-[#E2E8F0] font-sans">
        {/* Court Header & Emblem Banner */}
        <div className="border-b-2 border-[#2A3547] pb-6 space-y-3 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#30D158] uppercase font-bold tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>DIRECTORATE OF FORENSIC SCIENCE SERVICES · CYBER CRIME DIVISION</span>
          </div>

          <h2 className="text-2xl font-bold tracking-wider text-white uppercase">
            DIGITAL FORENSIC EXAMINATION REPORT
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#A2B0C0]">
            <span>CASE REF: <strong className="text-white">{caseDetails.caseId}</strong></span>
            <span>•</span>
            <span>EVIDENCE ID: <strong className="text-[#64D2FF]">{caseDetails.evidenceId}</strong></span>
            <span>•</span>
            <span>DATE: <strong className="text-white">{caseDetails.dateCreated}</strong></span>
          </div>
        </div>

        {/* Conditional Tab 1: Full Forensic Report */}
        {activeReportTab === 'full' && (
          <div className="space-y-6 text-xs">
            {/* Section 1: Executive Case Summary */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/10 pb-1 font-mono">
                1. EXECUTIVE CASE & TARGET DEVICE SUMMARY
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded bg-[#0D1117] border border-white/5">
                  <span className="text-[10px] text-[#8E9AA8] font-mono block">CASE NAME</span>
                  <span className="font-semibold text-white mt-0.5 block">{caseDetails.caseName}</span>
                </div>
                <div className="p-3 rounded bg-[#0D1117] border border-white/5">
                  <span className="text-[10px] text-[#8E9AA8] font-mono block">APPLIANCE VENDOR</span>
                  <span className="font-semibold text-white mt-0.5 block">{profile.name}</span>
                </div>
                <div className="p-3 rounded bg-[#0D1117] border border-white/5">
                  <span className="text-[10px] text-[#8E9AA8] font-mono block">MODEL & FIRMWARE</span>
                  <span className="font-semibold text-white mt-0.5 block font-mono">{caseDetails.model}</span>
                </div>
                <div className="p-3 rounded bg-[#0D1117] border border-white/5">
                  <span className="text-[10px] text-[#8E9AA8] font-mono block">STORAGE MEDIUM</span>
                  <span className="font-semibold text-white mt-0.5 block font-mono">4.0 TB (WD Purple)</span>
                </div>
              </div>
            </div>

            {/* Section 2: Acquisition & Cryptographic Hashes */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/10 pb-1 font-mono">
                2. FORENSIC BITSTREAM ACQUISITION & INTEGRITY VERIFICATION
              </h3>
              <div className="p-4 rounded-lg bg-[#0D1117] border border-white/5 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-[#8E9AA8] font-mono">Acquisition Mode:</span>
                  <span className="text-[#30D158] font-mono font-bold">Physical Bit-Stream via Read-Only Hardware Bridge</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#8E9AA8] font-mono">Container Format:</span>
                  <span className="text-[#64D2FF] font-mono font-bold">Expert Witness Format (E01) with CRC32 Chunk Verifier</span>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <span className="text-[#8E9AA8] font-mono block text-[10px] uppercase">Cryptographic SHA-256 Hash (FIPS 180-4 Verified Match):</span>
                  <div className="p-2 rounded bg-[#05070A] text-[#30D158] font-mono font-bold text-xs mt-1 break-all select-all">
                    {caseDetails.sha256Hash}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Recovered Deleted Video Streams */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/10 pb-1 font-mono">
                3. UNALLOCATED SPACE STREAM CARVING & DELETED EVIDENCE RECOVERY
              </h3>
              <p className="text-xs text-[#A2B0C0] leading-relaxed">
                Using the proprietary <strong>{profile.filesystemName}</strong> parsing engine, <strong>247 video fragments</strong> were carved from unallocated storage sectors. ML stream validation confirmed 218 valid video streams with a 94.2% structural confidence score.
              </p>
              <div className="p-3 rounded-lg bg-[#0D1117] border border-white/5 font-mono text-xs space-y-1">
                <div className="text-[#30D158] font-semibold">Critical Recovered File: FRAG-2026-002 (C05 Vault Safe Opening)</div>
                <div className="text-[#8E9AA8]">Sector Offset: LBA 0x016FC000 - 0x0171C000 | 128.5 MB | 92 Keyframes Intact</div>
              </div>
            </div>

            {/* Section 4: Multi-Camera AI Correlation & Suspect Path */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/10 pb-1 font-mono">
                4. MULTI-CAMERA CORRELATION & CHRONOLOGICAL TRAJECTORY
              </h3>
              <div className="space-y-2">
                {correlationSteps.map((step) => (
                  <div key={step.stepNumber} className="p-2.5 rounded bg-[#0D1117] border border-white/5 flex justify-between items-center font-mono">
                    <div className="space-y-0.5">
                      <div className="font-bold text-white">Step 0{step.stepNumber}: {step.action} ({step.channelName})</div>
                      <div className="text-[10px] text-[#8E9AA8]">{step.description}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[#30D158] font-bold">{step.timeNormalized}</div>
                      <div className="text-[10px] text-[#64D2FF]">Confidence: {step.confidence}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Conditional Tab 2: Section 63 BSA / Section 65B Electronic Certificate */}
        {activeReportTab === 'certificate' && (
          <div className="space-y-6 text-xs">
            {/* Certificate Header */}
            <div className="p-4 rounded-lg bg-[#0E1F14] border border-[#30D158]/40 space-y-2 text-center">
              <span className="text-[10px] font-mono text-[#30D158] font-bold uppercase tracking-wider">
                STATUTORY ELECTRONIC EVIDENCE CERTIFICATE DATA PREPARED
              </span>
              <h3 className="text-base font-bold text-white font-mono">
                CERTIFICATE UNDER {certificateData.actReference.toUpperCase()}
              </h3>
              <p className="text-[11px] text-[#A2B0C0] max-w-xl mx-auto">
                Automated preparation and verification assistance for the lead forensic examiner for admissibility in the Hon’ble Court of Law.
              </p>
            </div>

            {/* Legal Certification Statement */}
            <div className="p-5 rounded-lg bg-[#0D1117] border border-white/10 space-y-3">
              <h4 className="text-xs font-bold font-mono text-[#30D158] uppercase">
                Examiner Attestation & System Integrity Declaration
              </h4>
              <p className="text-xs text-[#E2E8F0] leading-relaxed italic">
                "{certificateData.legalText}"
              </p>
            </div>

            {/* Hardware & Cryptographic Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded bg-[#0D1117] border border-white/5 space-y-1">
                <span className="text-[#8E9AA8] text-[10px] block">HARDWARE WRITE-BLOCKER:</span>
                <span className="text-white font-semibold">{certificateData.writeBlockerSerial}</span>
              </div>
              <div className="p-3 rounded bg-[#0D1117] border border-white/5 space-y-1">
                <span className="text-[#8E9AA8] text-[10px] block">TARGET DEVICE SERIAL:</span>
                <span className="text-white font-semibold">{certificateData.deviceSerial}</span>
              </div>
              <div className="p-3 rounded bg-[#0D1117] border border-white/5 space-y-1">
                <span className="text-[#8E9AA8] text-[10px] block">FORENSIC TOOL VERSION:</span>
                <span className="text-white font-semibold">{certificateData.acquisitionToolVersion}</span>
              </div>
              <div className="p-3 rounded bg-[#0D1117] border border-white/5 space-y-1">
                <span className="text-[#8E9AA8] text-[10px] block">CERTIFICATE ID:</span>
                <span className="text-[#30D158] font-bold">{certificateData.certificateId}</span>
              </div>
            </div>

            {/* Examiner Digital Signature Block */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-end gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#30D158] font-mono text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>PKI DIGITAL SIGNATURE VERIFIED (SHA-256)</span>
                </div>
                <div className="text-[10px] font-mono text-[#8E9AA8]">
                  Token: 0x9f2a7c81e4b1d6a099c542e7b8f3d12a67e890b23412cf88aa77bc91a83d6c20
                </div>
              </div>

              <div className="text-right space-y-1 border-t sm:border-t-0 pt-2 sm:pt-0">
                <div className="font-bold text-white text-sm">{certificateData.certifierName}</div>
                <div className="text-[11px] text-[#8E9AA8]">{certificateData.designation}</div>
                <div className="text-[10px] text-[#A2B0C0]">{certificateData.laboratory}</div>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer Note */}
        <div className="p-3 rounded bg-[#161C26] border border-white/5 flex items-start gap-2.5 text-[11px] text-[#8E9AA8]">
          <AlertCircle className="w-4 h-4 text-[#0A84FF] shrink-0 mt-0.5" />
          <span>
            <strong>PROTOTYPE DEMONSTRATION NOTICE:</strong> This report is generated by the DVR/NVR Forensic Analyzer prototype platform using simulated technical telemetry for hackathon evaluation and demonstration.
          </span>
        </div>
      </div>
    </div>
  );
};
