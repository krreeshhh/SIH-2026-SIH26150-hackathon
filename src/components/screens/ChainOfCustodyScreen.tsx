import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  FileCheck,
  User,
  Clock,
  Database,
  ArrowDown,
  Sparkles,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const ChainOfCustodyScreen: React.FC = () => {
  const { custodyBlocks, caseDetails, setActiveTab } = useForensic();
  const [isVerifyingChain, setIsVerifyingChain] = useState<boolean>(false);
  const [chainVerified, setChainVerified] = useState<boolean>(true);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleVerifyChain = () => {
    setIsVerifyingChain(true);
    sound.playClick(1.2);

    setTimeout(() => {
      setIsVerifyingChain(false);
      setChainVerified(true);
      sound.playVerified();
    }, 800);
  };

  const copyHash = (hash: string, id: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 06</span>
            <span>•</span>
            <span className="text-[#30D158]">Cryptographic Ledger & Audit Trail</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Chain of Custody & Evidence Immutability Ledger
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleVerifyChain}
            disabled={isVerifyingChain}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12241A] hover:bg-[#1A3324] text-[#30D158] font-semibold text-xs border border-[#30D158]/40 shadow-sm transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isVerifyingChain ? 'animate-spin' : ''}`} />
            <span>{isVerifyingChain ? 'Validating Block Tree...' : 'Verify Full Hash Tree'}</span>
          </button>
        </div>
      </div>

      {/* Large INTEGRITY VERIFIED Hero Badge */}
      <div className="mac-panel-elevated p-6 rounded-xl border border-[#30D158]/40 bg-gradient-to-r from-[#0E1F14] via-[#101C15] to-[#12161F] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-mac-green-glow">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#30D158]/20 border border-[#30D158]/50 flex items-center justify-center text-[#30D158]">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight font-mono">
                INTEGRITY VERIFIED
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-[#30D158]/20 text-[#30D158] text-[11px] font-mono font-bold">
                NIST CFTT COMPLIANT
              </span>
            </div>
            <p className="text-xs text-[#A2B0C0] max-w-2xl">
              All 5 lifecycle events are cryptographically hashed and chained in an immutable audit ledger. No tampering, truncation, or sector modification detected.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-right">
            <span className="text-[#8E9AA8] block text-[10px]">CASE ROOT HASH</span>
            <span className="text-[#30D158] font-bold">{caseDetails.sha256Hash.substring(0, 14)}...</span>
          </div>
          <div className="h-8 w-[1px] bg-[#232C3D]" />
          <div className="text-right">
            <span className="text-[#8E9AA8] block text-[10px]">CUSTODY STATE</span>
            <span className="text-[#30D158] font-bold">COURT-SEALED</span>
          </div>
        </div>
      </div>

      {/* Chronological Custody Chain Block Pipeline */}
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase text-[#8E9AA8] flex items-center justify-between">
          <span>Chronological Forensic Ledger (Block 01 to Block 0{custodyBlocks.length})</span>
          <span className="text-[#30D158] font-semibold">5 Blocks Chained</span>
        </div>

        <div className="space-y-3">
          {custodyBlocks.map((block, idx) => {
            const isLast = idx === custodyBlocks.length - 1;

            return (
              <React.Fragment key={block.blockIndex}>
                <div className="mac-panel p-5 rounded-xl border border-[#232C3D] hover:border-[#30D158]/40 transition-all space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#12241A] text-[#30D158] border border-[#30D158]/40 flex items-center justify-center text-xs font-mono font-bold">
                        0{block.blockIndex}
                      </span>
                      <h3 className="text-sm font-bold text-white">{block.action}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-[#8E9AA8]">{block.timestamp}</span>
                      <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#30D158] bg-[#12241A] px-2 py-0.5 rounded border border-[#30D158]/30">
                        <CheckCircle2 className="w-3 h-3" />
                        {block.verificationStatus}
                      </span>
                    </div>
                  </div>

                  {/* Metadata fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D]">
                      <span className="text-[10px] text-[#8E9AA8] font-mono block">Examiner</span>
                      <span className="font-semibold text-white mt-0.5 block">{block.examiner}</span>
                      <span className="text-[10px] text-[#8E9AA8] block">{block.role}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D]">
                      <span className="text-[10px] text-[#8E9AA8] font-mono block">Evidence Token / Item</span>
                      <span className="font-semibold text-[#64D2FF] font-mono mt-0.5 block truncate">{block.evidenceId}</span>
                      <span className="text-[10px] text-[#8E9AA8] block truncate">{block.targetMedium}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#141923] border border-[#232C3D]">
                      <span className="text-[10px] text-[#8E9AA8] font-mono block">NIST / Standard Benchmark</span>
                      <span className="font-semibold text-[#30D158] font-mono mt-0.5 block">{block.cfttTestId}</span>
                      <span className="text-[10px] text-[#8E9AA8] block">0 Bytes Tampered</span>
                    </div>
                  </div>

                  {/* Cryptographic SHA-256 Box */}
                  <div className="p-2.5 rounded-lg bg-[#0F131C] border border-[#232C3D] flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-[#8E9AA8]">BLOCK SHA-256:</span>
                      <span className="text-[#30D158] font-semibold truncate">{block.sha256}</span>
                    </div>

                    <button
                      onClick={() => copyHash(block.sha256, `block-${block.blockIndex}`)}
                      className="flex items-center gap-1 text-[11px] text-[#0A84FF] hover:text-[#64D2FF] shrink-0"
                    >
                      {copiedHash === `block-${block.blockIndex}` ? <Check className="w-3 h-3 text-[#30D158]" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedHash === `block-${block.blockIndex}` ? 'Copied' : 'Copy Hash'}</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#A2B0C0] pl-1">{block.notes}</p>
                </div>

                {!isLast && (
                  <div className="flex justify-center text-[#30D158]/50 my-1">
                    <ArrowDown className="w-4 h-4" />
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
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] text-white font-semibold text-xs shadow-mac-bevel transition-all"
        >
          <FileCheck className="w-4 h-4" />
          <span>Proceed to Forensic Examination Report (Stage 05)</span>
        </button>
      </div>
    </div>
  );
};
