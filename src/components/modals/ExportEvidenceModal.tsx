import React, { useState } from 'react';
import { X, Download, CheckCircle2, Archive, Database, Binary, FileCheck, Server } from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const ExportEvidenceModal: React.FC = () => {
  const { isExportModalOpen, setIsExportModalOpen, caseDetails } = useForensic();
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportComplete, setExportComplete] = useState<boolean>(false);
  const [selectedFormat, setSelectedFormat] = useState<'bundle' | 'jsonb' | 'e01' | 'pdf'>('bundle');

  if (!isExportModalOpen) return null;

  const handleExport = () => {
    setIsExporting(true);
    sound.playClick(1.2);

    setTimeout(() => {
      setIsExporting(false);
      setExportComplete(true);
      sound.playVerified();
    }, 1000);
  };

  const handleClose = () => {
    sound.playClick(0.9);
    setIsExportModalOpen(false);
    setExportComplete(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl border border-[#CBD5E1] shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="h-11 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0071E3]" />
            <h3 className="text-xs font-bold text-[#0F172A] font-mono uppercase">
              Export Evidence Case Package
            </h3>
          </div>
          <button onClick={handleClose} className="p-1 rounded hover:bg-[#E2E8F0] text-[#64748B] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-3.5 text-xs font-sans">
          {exportComplete ? (
            <div className="text-center py-5 space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#0F172A]">Forensic Package Exported Successfully</h4>
              <p className="text-[#64748B] text-xs max-w-xs mx-auto">
                Sealed evidence package <strong className="text-[#0071E3] font-mono">EVD-DVR-2026-042-BSA-SEALED.ZIP</strong> created with all playable MP4 clips, SHA-256 hash chains, and Section 63(4) BSA certificate.
              </p>
            </div>
          ) : (
            <>
              <p className="text-[#475569] leading-relaxed">
                Choose the export format. The complete bundle includes all 247 lossless MP4 video clips (0% quality loss), searchable database records, tamper-proof SHA-256 hash ledger, and the Section 63(4) BSA courtroom certificate.
              </p>

              <div className="space-y-1.5">
                <label className="text-[#64748B] font-mono text-[10px] uppercase block">Choose Export Format</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedFormat('bundle')}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      selectedFormat === 'bundle'
                        ? 'bg-[#EBF5FF] border-[#0071E3] text-[#0071E3] font-bold shadow-xs'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">Complete Court Package (.ZIP)</div>
                    <div className="text-[10px] text-[#64748B] font-normal">MP4 Videos + Data + PDF</div>
                  </button>

                  <button
                    onClick={() => setSelectedFormat('jsonb')}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      selectedFormat === 'jsonb'
                        ? 'bg-[#EBF5FF] border-[#0071E3] text-[#0071E3] font-bold shadow-xs'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">Metadata Database (JSON)</div>
                    <div className="text-[10px] text-[#64748B] font-normal">Records & Hash Ledger</div>
                  </button>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Case ID:</span>
                  <span className="text-[#0F172A] font-semibold">{caseDetails.caseId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Tamper-Proof SHA-256 Ledger:</span>
                  <span className="text-[#16A34A] font-semibold">247 Chunks Verified</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Court Admissibility Standard:</span>
                  <span className="text-[#0071E3] font-semibold">Section 63(4) BSA, 2023</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="h-11 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 flex items-center justify-end gap-2">
          {exportComplete ? (
            <button
              onClick={handleClose}
              className="px-3.5 py-1 rounded bg-[#16A34A] text-white font-semibold text-xs cursor-pointer"
            >
              Done
            </button>
          ) : (
            <>
              <button
                onClick={handleClose}
                className="px-3 py-1 rounded hover:bg-[#E2E8F0] text-[#64748B] text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-1 px-3.5 py-1 rounded bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isExporting ? 'Exporting...' : 'Export Package'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
