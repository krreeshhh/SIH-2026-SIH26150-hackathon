import React, { useState } from 'react';
import { X, Download, ShieldCheck, CheckCircle2, Lock, FileText, Archive, Check } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const ExportEvidenceModal: React.FC = () => {
  const { isExportModalOpen, setIsExportModalOpen, caseDetails } = useForensic();
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportComplete, setExportComplete] = useState<boolean>(false);
  const [selectedFormat, setSelectedFormat] = useState<'e01' | 'aff4' | 'pdf' | 'bundle'>('bundle');

  if (!isExportModalOpen) return null;

  const handleExport = () => {
    setIsExporting(true);
    sound.playClick(1.2);

    setTimeout(() => {
      setIsExporting(false);
      setExportComplete(true);
      sound.playVerified();
    }, 1200);
  };

  const handleClose = () => {
    sound.playClick(0.9);
    setIsExportModalOpen(false);
    setExportComplete(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="mac-panel-elevated w-full max-w-lg rounded-xl border border-[#2D3A50] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="h-12 border-b border-[#232C3D] bg-[#121620] px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0A84FF]" />
            <h3 className="text-xs font-bold text-white font-mono uppercase">
              Export Forensic Evidence Package
            </h3>
          </div>
          <button onClick={handleClose} className="p-1 rounded-md hover:bg-white/10 text-[#8E9AA8]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-xs font-sans">
          {exportComplete ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#12241A] text-[#30D158] border border-[#30D158]/50 flex items-center justify-center mx-auto shadow-mac-green-glow">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">Forensic Evidence Package Exported</h4>
              <p className="text-[#A2B0C0] text-xs max-w-sm mx-auto">
                Court-sealed container <strong className="text-[#64D2FF]">EVD-DVR-2026-042-SEALED.AFF4</strong> generated with digital signature attestation.
              </p>
            </div>
          ) : (
            <>
              <p className="text-[#A2B0C0] leading-relaxed">
                Select the target container format for export. All packages include cryptographic hash attestations, chain of custody logs, and Section 63 BSA legal certificate data.
              </p>

              <div className="space-y-2">
                <label className="text-[#8E9AA8] font-mono text-[10px] uppercase block">Format Selection</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedFormat('bundle')}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      selectedFormat === 'bundle'
                        ? 'bg-[#182333] border-[#0A84FF] text-white shadow-mac-glow font-bold'
                        : 'bg-[#141923] border-[#232C3D] text-[#A2B0C0]'
                    }`}
                  >
                    <div className="font-mono text-xs">Court Bundle (.ZIP)</div>
                    <div className="text-[10px] text-[#8E9AA8] font-normal">PDF + Hashes + Clips</div>
                  </button>

                  <button
                    onClick={() => setSelectedFormat('e01')}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      selectedFormat === 'e01'
                        ? 'bg-[#182333] border-[#0A84FF] text-white shadow-mac-glow font-bold'
                        : 'bg-[#141923] border-[#232C3D] text-[#A2B0C0]'
                    }`}
                  >
                    <div className="font-mono text-xs">Expert Witness (.E01)</div>
                    <div className="text-[10px] text-[#8E9AA8] font-normal">Bitstream with CRC32</div>
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#0F131C] border border-[#232C3D] space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-[#8E9AA8]">Case Identifier:</span>
                  <span className="text-white">{caseDetails.caseId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8E9AA8]">Root Hash (SHA-256):</span>
                  <span className="text-[#30D158]">{caseDetails.sha256Hash.substring(0, 16)}...</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="h-12 border-t border-[#232C3D] bg-[#121620] px-4 flex items-center justify-end gap-2">
          {exportComplete ? (
            <button
              onClick={handleClose}
              className="px-4 py-1.5 rounded-lg bg-[#30D158] text-black font-semibold text-xs transition-colors"
            >
              Done
            </button>
          ) : (
            <>
              <button
                onClick={handleClose}
                className="px-3 py-1.5 rounded-lg hover:bg-[#1C2330] text-[#8E9AA8] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] text-white font-semibold text-xs shadow-mac-bevel transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isExporting ? 'Generating Sealed Bundle...' : 'Export Sealed Package'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
