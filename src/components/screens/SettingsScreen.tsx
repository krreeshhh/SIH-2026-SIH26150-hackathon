import React, { useState } from 'react';
import {
  Lock,
  Volume2,
  Database,
  FileCheck
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const SettingsScreen: React.FC = () => {
  const {
    writeBlockerLocked,
    toggleWriteBlocker,
    soundEnabled,
    toggleSound,
    caseDetails,
    updateCaseDetails
  } = useForensic();

  const [hashAlgo, setHashAlgo] = useState<'sha256' | 'sha3' | 'blake3'>('sha256');
  const [autoVerify, setAutoVerify] = useState<boolean>(true);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
          <span>Workstation Configuration</span>
          <span>•</span>
          <span className="text-[#0071E3]">Hardware Bridge & Settings</span>
        </div>
        <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
          Forensic Settings & Hardware Bridge
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Panel 1: Hardware Write-Blocker Bridge */}
        <div className="mac-panel p-5 rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#16A34A]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Hardware Write-Blocker Bridge
              </h2>
            </div>
            <span className={`px-2 py-0.2 rounded text-xs font-mono font-bold ${
              writeBlockerLocked ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEE2E2] text-[#DC2626]'
            }`}>
              {writeBlockerLocked ? 'PROTECTED' : 'UNPROTECTED'}
            </span>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Hardware-level write blocking guarantees that all write commands are physically dropped at controller bus level.
          </p>

          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#0F172A]">Physical Read-Only Latch</div>
              <div className="text-[11px] text-[#64748B]">Tableau T8u Hardware Bridge Serial: T8-8891024</div>
            </div>
            <button
              onClick={toggleWriteBlocker}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                writeBlockerLocked
                  ? 'bg-[#16A34A] text-white hover:bg-[#15803D]'
                  : 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
              }`}
            >
              {writeBlockerLocked ? 'LOCK ON' : 'ENGAGE LOCK'}
            </button>
          </div>
        </div>

        {/* Panel 2: Cryptographic Hash Engine */}
        <div className="mac-panel p-5 rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Cryptographic Hash Standards
              </h2>
            </div>
            <span className="text-xs font-mono text-[#0071E3]">FIPS 180-4</span>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Configure primary and secondary hash engines for concurrent bitstream computation.
          </p>

          <div className="space-y-1.5 text-xs font-mono">
            <label className="text-[#64748B] block text-[10px] uppercase">Primary Algorithm</label>
            <div className="grid grid-cols-3 gap-2">
              {(['sha256', 'sha3', 'blake3'] as const).map((algo) => (
                <button
                  key={algo}
                  onClick={() => {
                    sound.playClick(1.1);
                    setHashAlgo(algo);
                  }}
                  className={`py-1.5 rounded-md border text-center transition-all ${
                    hashAlgo === algo
                      ? 'bg-[#EBF5FF] border-[#0071E3] text-[#0071E3] font-bold shadow-xs'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  {algo.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <span className="text-xs text-[#0F172A]">Automated Dual Hash (SHA-256 + MD5)</span>
            <input
              type="checkbox"
              checked={autoVerify}
              onChange={(e) => setAutoVerify(e.target.checked)}
              className="accent-[#0071E3] w-4 h-4"
            />
          </div>
        </div>

        {/* Panel 3: Tactile Feedback */}
        <div className="mac-panel p-5 rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#7C3AED]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Audio & Haptic Feedback
              </h2>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#0F172A]">Web Audio API Micro-Haptics</div>
              <div className="text-[11px] text-[#64748B]">Synthesized clicks, verification chimes, and scan ticks</div>
            </div>
            <button
              onClick={toggleSound}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                soundEnabled ? 'bg-[#0071E3] text-white' : 'bg-[#E2E8F0] text-[#64748B]'
              }`}
            >
              {soundEnabled ? 'ENABLED' : 'MUTED'}
            </button>
          </div>
        </div>

        {/* Panel 4: Legal & Case Metadata */}
        <div className="mac-panel p-5 rounded-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-[#16A34A]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Legal Jurisdiction & Profile
              </h2>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <label className="text-[#64748B] text-[10px] font-mono block uppercase mb-0.5">Lead Examiner</label>
              <input
                type="text"
                value={caseDetails.investigator}
                onChange={(e) => updateCaseDetails({ investigator: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-md bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-mono text-xs focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div>
              <label className="text-[#64748B] text-[10px] font-mono block uppercase mb-0.5">Court Jurisdiction</label>
              <input
                type="text"
                value={caseDetails.courtJurisdiction}
                onChange={(e) => updateCaseDetails({ courtJurisdiction: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-md bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-mono text-xs focus:outline-none focus:border-[#0071E3]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
