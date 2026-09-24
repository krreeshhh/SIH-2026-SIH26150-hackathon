import React, { useState } from 'react';
import { X, Terminal, Copy, Check, CheckCircle2 } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const HexViewerModal: React.FC = () => {
  const { hexViewerSector, closeHexViewer } = useForensic();
  const [copied, setCopied] = useState<boolean>(false);

  if (!hexViewerSector) return null;

  const handleCopy = () => {
    sound.playClick(1.0);
    navigator.clipboard.writeText(hexViewerSector.hexSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl border border-[#CBD5E1] shadow-xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="h-11 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#0071E3]" />
            <h3 className="text-xs font-bold text-[#0F172A] font-mono uppercase">
              {hexViewerSector.title}
            </h3>
            <span className="text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.2 rounded border border-[#86EFAC]">
              LBA: 0x{hexViewerSector.lba.toString(16).toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-white hover:bg-[#F8FAFC] text-[#0071E3] text-xs font-mono border border-[#CBD5E1] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-[#16A34A]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={closeHexViewer}
              className="p-1 rounded hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dual-Signature Boundary Badges */}
        {(hexViewerSector.highlightHeader || hexViewerSector.highlightFooter) && (
          <div className="px-4 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            {hexViewerSector.highlightHeader && (
              <div className="flex items-center gap-1 text-[#0071E3] bg-[#EBF5FF] px-2 py-0.5 rounded border border-[#BFDBFE]">
                <CheckCircle2 className="w-3 h-3" />
                <span>Header Signature: {hexViewerSector.highlightHeader}</span>
              </div>
            )}
            {hexViewerSector.highlightFooter && (
              <div className="flex items-center gap-1 text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded border border-[#FDE68A]">
                <CheckCircle2 className="w-3 h-3" />
                <span>Footer Signature: {hexViewerSector.highlightFooter}</span>
              </div>
            )}
          </div>
        )}

        {/* Hex Inspector Content */}
        <div className="p-4 bg-white overflow-y-auto flex-1 font-mono text-xs">
          <pre className="text-[#0F172A] leading-relaxed select-text font-mono text-[12px] bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0] overflow-x-auto">
            {hexViewerSector.hexSnippet}
          </pre>

          <div className="mt-2.5 p-2 rounded bg-[#F8FAFC] border border-[#E2E8F0] flex flex-wrap items-center justify-between text-[10px] text-[#64748B] font-mono">
            <span>Encoding: Raw Little-Endian / Bitstream Bytes</span>
            <span>Block Size: 512 Bytes / Extent Boundary</span>
            <span className="text-[#16A34A] font-semibold">Dual-Signature Confirmed (No Re-encoding)</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="h-10 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 flex items-center justify-end">
          <button
            onClick={closeHexViewer}
            className="px-3 py-1 rounded bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-mono font-medium border border-[#CBD5E1] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
