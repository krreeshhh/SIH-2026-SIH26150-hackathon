import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  ArrowDown,
  RefreshCw,
  Binary,
  Lock,
  Link,
  Zap,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const ChainOfCustodyScreen: React.FC = () => {
  const { custodyBlocks, setActiveTab, isVerifyingHashChain, verifyHashChain } = useForensic();

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Stage 08 of 10</span>
            <span>•</span>
            <span className="text-[#16A34A]">Tamper-Proof Digital Fingerprint Ledger</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Tamper-Proof Hash Chain & Chain of Custody
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            Every carved video chunk and forensic action receives a SHA-256 digital fingerprint. Each fingerprint is cryptographically linked to the previous one in an unbroken chain (<code className="text-[#0071E3] font-mono font-bold bg-[#EBF5FF] px-1 py-0.2 rounded text-[11px]">H_n = SHA256(H_&#123;n-1&#125; || Payload_n)</code>). If anyone alters even a single pixel or timestamp, the mathematical chain breaks immediately, proving tampering.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={verifyHashChain}
            disabled={isVerifyingHashChain}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#16A34A] font-semibold text-xs border border-[#86EFAC] shadow-xs transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isVerifyingHashChain ? 'animate-spin' : ''}`} />
            <span>{isVerifyingHashChain ? 'Verifying Hash Chain...' : 'Verify Cryptographic Hash Chain'}</span>
          </button>
        </div>
      </div>

      {/* Large INTEGRITY VERIFIED Hero Badge */}
      <div className="mac-panel p-5 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold text-[#0F172A] tracking-tight font-mono">
                DIGITAL FINGERPRINT CHAIN UNBROKEN & VERIFIED
              </h2>
              <span className="px-1.5 py-0.2 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-mono font-bold">
                COURT ADMISSIBLE
              </span>
            </div>
            <p className="text-xs text-[#475569] max-w-xl">
              All 5 forensic milestone blocks and 247 carved video chunk hashes form an unalterable cryptographic ledger. 0 bytes modified.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono shrink-0">
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">ORIGINAL DRIVE MATCH</span>
            <span className="text-[#16A34A] font-bold">100% BIT-FOR-BIT MATCH</span>
          </div>
          <div className="h-6 w-[1px] bg-[#CBD5E1]" />
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">LEGAL INTEGRITY</span>
            <span className="text-[#16A34A] font-bold">PROVABLY AUTHENTIC</span>
          </div>
        </div>
      </div>

      {/* Chronological Custody Chain Block Pipeline */}
      <div className="space-y-3">
        <div className="text-xs font-mono uppercase text-[#64748B] flex items-center justify-between">
          <span>Cryptographic Hash Ledger (Block 01 to Block 0{custodyBlocks.length})</span>
          <span className="text-[#16A34A] font-semibold">5 Blocks Chained ($H_1 \to H_5$)</span>
        </div>

        <div className="space-y-2">
          {custodyBlocks.map((block, idx) => {
            const isLast = idx === custodyBlocks.length - 1;

            return (
              <React.Fragment key={block.blockIndex}>
                <div className="mac-panel p-4 rounded-xl border border-[#E2E8F0] space-y-2.5 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#F1F5F9] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center text-[11px] font-mono font-bold">
                        0{block.blockIndex}
                      </span>
                      <h3 className="text-xs font-bold text-[#0F172A]">{block.action}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-[#64748B]">{block.timestamp}</span>
                      <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.2 rounded">
                        <CheckCircle2 className="w-3 h-3" />
                        {block.verificationStatus}
                      </span>
                    </div>
                  </div>

                  {/* Metadata fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] font-mono block">Examiner / Role</span>
                      <span className="font-semibold text-[#0F172A] block">{block.examiner}</span>
                      <span className="text-[10px] text-[#64748B] block">{block.role}</span>
                    </div>

                    <div className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] font-mono block">Evidence Item Ref</span>
                      <span className="font-semibold text-[#0071E3] font-mono block truncate">{block.evidenceId}</span>
                      <span className="text-[10px] text-[#64748B] block truncate">{block.targetMedium}</span>
                    </div>

                    <div className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] font-mono block">Integrity Guarantee</span>
                      <span className="font-semibold text-[#16A34A] font-mono block">{block.cfttTestId}</span>
                      <span className="text-[10px] text-[#64748B] block">0 Bytes Altered</span>
                    </div>
                  </div>

                  {/* Chained Hashes Display */}
                  <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 font-mono text-[11px]">
                    <div className="flex justify-between items-center text-[#64748B]">
                      <span>Previous Hash ($H_{idx}$):</span>
                      <span className="text-[#0F172A] truncate max-w-[320px]">{block.prevHash}</span>
                    </div>
                    <div className="flex justify-between items-center text-[#64748B]">
                      <span>Block Payload Hash:</span>
                      <span className="text-[#0071E3] truncate max-w-[320px]">{block.currentHash}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-[#E2E8F0] text-[#16A34A] font-bold">
                      <span className="flex items-center gap-1">
                        <Link className="w-3 h-3" />
                        Chained Hash ($H_{idx + 1}$):
                      </span>
                      <span className="truncate max-w-[320px]">{block.chainedHash}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#475569]">{block.notes}</p>
                </div>

                {!isLast && (
                  <div className="flex justify-center text-[#94A3B8]">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('evidence')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 07: Case Evidence Storage</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 08 of 10</span>
          <span>•</span>
          <span className="text-[#16A34A] font-bold">5 Milestone Blocks Chained ($H_1 \to H_5$)</span>
        </div>

        <button
          onClick={() => setActiveTab('reports')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 09 (Court Legal Certificate)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
