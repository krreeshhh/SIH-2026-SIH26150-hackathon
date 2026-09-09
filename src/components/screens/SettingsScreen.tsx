import React, { useState } from 'react';
import {
  Settings,
  ShieldCheck,
  Cpu,
  Lock,
  Volume2,
  Database,
  CheckCircle2,
  Sliders,
  HardDrive,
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
  const [compressionMode, setCompressionMode] = useState<'fast' | 'best' | 'none'>('fast');
  const [autoVerify, setAutoVerify] = useState<boolean>(true);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
          <span>Workstation Configuration</span>
          <span>•</span>
          <span className="text-[#64D2FF]">Hardware Bridge & Engine Settings</span>
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
          Forensic Settings & Hardware Bridge
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel 1: Hardware Write-Blocker Bridge */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#30D158]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Hardware Write-Blocker Bridge
              </h2>
            </div>
            <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
              writeBlockerLocked ? 'bg-[#12241A] text-[#30D158]' : 'bg-[#2A1515] text-[#FF453A]'
            }`}>
              {writeBlockerLocked ? 'PROTECTED' : 'UNPROTECTED'}
            </span>
          </div>

          <p className="text-xs text-[#A2B0C0] leading-relaxed">
            Hardware-level write blocking guarantees that SATA/NVMe/USB read commands are processed while all SCSI/ATA write commands are dropped at the controller bus level.
          </p>

          <div className="p-3.5 rounded-lg bg-[#141923] border border-[#232C3D] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Physical Read-Only Latch</div>
              <div className="text-[11px] text-[#8E9AA8]">Tableau T8u Hardware Bridge Serial: T8-8891024</div>
            </div>
            <button
              onClick={toggleWriteBlocker}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                writeBlockerLocked
                  ? 'bg-[#30D158] text-black hover:bg-[#28b84d]'
                  : 'bg-[#FF453A] text-white hover:bg-[#e0382e]'
              }`}
            >
              {writeBlockerLocked ? 'LOCK ENGAGED' : 'ENGAGE LOCK'}
            </button>
          </div>
        </div>

        {/* Panel 2: Cryptographic Hash Engine */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0A84FF]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Cryptographic Hash Standards
              </h2>
            </div>
            <span className="text-xs font-mono text-[#64D2FF]">FIPS 180-4</span>
          </div>

          <p className="text-xs text-[#A2B0C0] leading-relaxed">
            Configure default and secondary hash engines for concurrent bitstream calculation.
          </p>

          <div className="space-y-2 text-xs font-mono">
            <label className="text-[#8E9AA8] block text-[10px] uppercase">Primary Hash Algorithm</label>
            <div className="grid grid-cols-3 gap-2">
              {(['sha256', 'sha3', 'blake3'] as const).map((algo) => (
                <button
                  key={algo}
                  onClick={() => {
                    sound.playClick(1.1);
                    setHashAlgo(algo);
                  }}
                  className={`py-2 rounded-lg border text-center transition-all ${
                    hashAlgo === algo
                      ? 'bg-[#182333] border-[#0A84FF] text-white font-bold'
                      : 'bg-[#141923] border-[#232C3D] text-[#8E9AA8] hover:text-white'
                  }`}
                >
                  {algo.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#141923] border border-[#232C3D] flex items-center justify-between">
            <span className="text-xs text-white">Automated Dual Hash (SHA-256 + MD5)</span>
            <input
              type="checkbox"
              checked={autoVerify}
              onChange={(e) => setAutoVerify(e.target.checked)}
              className="accent-[#0A84FF] w-4 h-4"
            />
          </div>
        </div>

        {/* Panel 3: Tactile Feedback & Interface */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#BF5AF2]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Tactile Audio & Workstation Feedback
              </h2>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#141923] border border-[#232C3D] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Apple-Style Synthesized Haptics</div>
              <div className="text-[11px] text-[#8E9AA8]">Web Audio API tactile click, chime and scan feedback</div>
            </div>
            <button
              onClick={toggleSound}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                soundEnabled ? 'bg-[#0A84FF] text-white' : 'bg-[#232C3D] text-[#8E9AA8]'
              }`}
            >
              {soundEnabled ? 'ENABLED' : 'MUTED'}
            </button>
          </div>
        </div>

        {/* Panel 4: Legal & Case Metadata */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-[#30D158]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Legal Jurisdiction & Case Profile
              </h2>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-[#8E9AA8] text-[10px] font-mono block uppercase mb-1">Lead Examiner</label>
              <input
                type="text"
                value={caseDetails.investigator}
                onChange={(e) => updateCaseDetails({ investigator: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#141923] border border-[#232C3D] text-white font-mono text-xs focus:outline-none focus:border-[#0A84FF]"
              />
            </div>

            <div>
              <label className="text-[#8E9AA8] text-[10px] font-mono block uppercase mb-1">Court Jurisdiction</label>
              <input
                type="text"
                value={caseDetails.courtJurisdiction}
                onChange={(e) => updateCaseDetails({ courtJurisdiction: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#141923] border border-[#232C3D] text-white font-mono text-xs focus:outline-none focus:border-[#0A84FF]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
