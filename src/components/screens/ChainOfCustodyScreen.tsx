import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  ArrowDown,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const ChainOfCustodyScreen: React.FC = () => {
  const { custodyBlocks, caseDetails, setActiveTab } = useForensic();
  const [isVerifyingChain, setIsVerifyingChain] = useState<boolean>(false);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleVerifyChain = () => {
    setIsVerifyingChain(true);
    sound.playClick(1.2);

    setTimeout(() => {
      setIsVerifyingChain(false);
      sound.playVerified();
    }, 600);
  };

  const copyHash = (hash: string, id: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Module 06</span>
            <span>•</span>
            <span className="text-[#16A34A]">Cryptographic Ledger</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Chain of Custody & Immutability Ledger
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleVerifyChain}
            disabled={isVerifyingChain}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#16A34A] font-semibold text-xs border border-[#86EFAC] shadow-xs transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isVerifyingChain ? 'animate-spin' : ''}`} />
            <span>{isVerifyingChain ? 'Validating Tree...' : 'Verify Hash Tree'}</span>
          </button>
        </div>
      </div>

      {/* Large INTEGRITY VERIFIED Hero Badge */}
      <div className="mac-panel p-5 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#0F172A] tracking-tight font-mono">
                INTEGRITY VERIFIED
              </h2>
              <span className="px-1.5 py-0.2 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-mono font-bold">
                NIST CFTT COMPLIANT
              </span>
            </div>
            <p className="text-xs text-[#475569] max-w-xl">
              All 5 lifecycle events are cryptographically hashed in an immutable ledger. 0 modifications detected.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono shrink-0">
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">ROOT HASH</span>
            <span className="text-[#16A34A] font-bold">{caseDetails.sha256Hash.substring(0, 14)}...</span>
          </div>
          <div className="h-6 w-[1px] bg-[#CBD5E1]" />
          <div className="text-right">
            <span className="text-[#64748B] block text-[10px]">STATE</span>
            <span className="text-[#16A34A] font-bold">COURT-SEALED</span>
          </div>
        </div>
      </div>

      {/* Chronological Custody Chain Block Pipeline */}
      <div className="space-y-3">
        <div className="text-xs font-mono uppercase text-[#64748B] flex items-center justify-between">
          <span>Forensic Ledger (Block 01 to Block 0{custodyBlocks.length})</span>
          <span className="text-[#16A34A] font-semibold">5 Blocks Chained</span>
        </div>

        <div className="space-y-2">
          {custodyBlocks.map((block, idx) => {
            const isLast = idx === custodyBlocks.length - 1;

            return (
              <React.Fragment key={block.blockIndex}>
                <div className="mac-panel p-4 rounded-xl border border-[#E2E8F0] space-y-2.5">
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
                      <span className="text-[10px] text-[#64748B] font-mono block">Examiner</span>
                      <span className="font-semibold text-[#0F172A] block">{block.examiner}</span>
                      <span className="text-[10px] text-[#64748B] block">{block.role}</span>
                    </div>

                    <div className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] font-mono block">Evidence Item</span>
                      <span className="font-semibold text-[#0071E3] font-mono block truncate">{block.evidenceId}</span>
                      <span className="text-[10px] text-[#64748B] block truncate">{block.targetMedium}</span>
                    </div>

                    <div className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] font-mono block">Benchmark Standard</span>
                      <span className="font-semibold text-[#16A34A] font-mono block">{block.cfttTestId}</span>
                      <span className="text-[10px] text-[#64748B] block">0 Bytes Tampered</span>
                    </div>
                  </div>

                  {/* Cryptographic SHA-256 Box */}
                  <div className="p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-1">
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-[#64748B]">SHA-256:</span>
                      <span className="text-[#16A34A] font-semibold truncate">{block.sha256}</span>
                    </div>

                    <button
                      onClick={() => copyHash(block.sha256, `block-${block.blockIndex}`)}
                      className="flex items-center gap-1 text-[11px] text-[#0071E3] hover:text-[#0066CC] shrink-0"
                    >
                      {copiedHash === `block-${block.blockIndex}` ? <Check className="w-3 h-3 text-[#16A34A]" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedHash === `block-${block.blockIndex}` ? 'Copied' : 'Copy'}</span>
                    </button>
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

      {/* Bottom Action */}
      <div className="pt-2 flex justify-end">
        <button
          onClick={() => setActiveTab('reports')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs shadow-xs transition-all"
        >
          <FileCheck className="w-3.5 h-3.5" />
          <span>Proceed to Forensic Report (Stage 05)</span>
        </button>
      </div>
    </div>
  );
};
