import React, { useState } from 'react';
import { X, Terminal, Search, Copy, Check, Binary, HardDrive } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const HexViewerModal: React.FC = () => {
  const { hexViewerSector, closeHexViewer } = useForensic();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  if (!hexViewerSector) return null;

  const handleCopy = () => {
    sound.playClick(1.0);
    navigator.clipboard.writeText(hexViewerSector.hexSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="mac-panel-elevated w-full max-w-4xl rounded-xl border border-[#2D3A50] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="h-12 border-b border-[#232C3D] bg-[#121620] px-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-4 h-4 text-[#64D2FF]" />
            <h3 className="text-xs font-bold text-white font-mono uppercase">
              {hexViewerSector.title}
            </h3>
            <span className="text-[10px] font-mono text-[#30D158] bg-[#12241A] px-2 py-0.5 rounded border border-[#30D158]/30">
              LBA: 0x{hexViewerSector.lba.toString(16).toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1C2330] hover:bg-[#252F40] text-[#64D2FF] text-xs font-mono border border-[#334055] transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-[#30D158]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={closeHexViewer}
              className="p-1 rounded-md hover:bg-white/10 text-[#8E9AA8] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hex Inspector Content */}
        <div className="p-4 bg-[#07090E] overflow-y-auto flex-1 font-mono text-xs">
          <pre className="text-[#30D158] leading-relaxed select-text font-mono text-[12px] bg-[#0A0D13] p-4 rounded-lg border border-white/5 overflow-x-auto">
            {hexViewerSector.hexSnippet}
          </pre>

          <div className="mt-3 p-3 rounded-lg bg-[#11151F] border border-[#232C3D] flex flex-wrap items-center justify-between text-[11px] text-[#8E9AA8]">
            <span>Encoding: UTF-8 / Raw Little Endian</span>
            <span>Block Size: 512 Bytes (512e Physical)</span>
            <span className="text-[#64D2FF]">Header Magic: HIKVISION STREAM DETECTED</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="h-10 border-t border-[#232C3D] bg-[#121620] px-4 flex items-center justify-end">
          <button
            onClick={closeHexViewer}
            className="px-4 py-1.5 rounded-lg bg-[#1C2330] hover:bg-[#242D3C] text-white text-xs font-mono font-semibold transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
