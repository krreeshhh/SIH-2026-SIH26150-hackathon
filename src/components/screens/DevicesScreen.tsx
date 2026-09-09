import React, { useState } from 'react';
import {
  Cpu,
  RefreshCw,
  CheckCircle2,
  HardDrive,
  Layers,
  Terminal,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  Search
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { VENDOR_PROFILES } from '../../data/vendors';
import { VendorType } from '../../types/forensics';
import { sound } from '../../utils/sound';

export const DevicesScreen: React.FC = () => {
  const {
    caseDetails,
    selectedVendor,
    setVendor,
    openHexViewer,
    setActiveTab
  } = useForensic();

  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(100);

  const currentProfile = VENDOR_PROFILES[selectedVendor];

  const handleDeepScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    sound.playClick(1.2);

    let p = 0;
    const interval = setInterval(() => {
      p += 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setIsScanning(false);
        sound.playVerified();
      } else {
        sound.playScanTick();
      }
      setScanProgress(p);
    }, 200);
  };

  const vendorList: VendorType[] = ['hikvision', 'dahua', 'cpplus', 'honeywell', 'uniview'];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#0A0D13]">
      {/* Header with Multi-Vendor Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8E9AA8] uppercase">
            <span>Module 01</span>
            <span>•</span>
            <span className="text-[#64D2FF]">Hardware & Filesystem Recognition</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            Device Identification & Adaptive Engine
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDeepScan}
            disabled={isScanning}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1C2330] hover:bg-[#252F40] text-white text-xs font-medium border border-[#334055] transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#0A84FF] ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? `Probing Hardware (${scanProgress}%)...` : 'Rescan Bus Interface'}</span>
          </button>
        </div>
      </div>

      {/* Multi-Vendor Simulation Selector Tabs */}
      <div className="p-3 rounded-xl bg-[#12161F] border border-[#232C3D] space-y-2">
        <div className="text-[11px] font-mono text-[#8E9AA8] flex items-center justify-between">
          <span>SELECT SURVEILLANCE VENDOR SIGNATURE (SIMULATION TESTBENCH):</span>
          <span className="text-[#30D158]">5 Engines Loaded</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {vendorList.map((vKey) => {
            const v = VENDOR_PROFILES[vKey];
            const isSelected = selectedVendor === vKey;

            return (
              <button
                key={vKey}
                onClick={() => setVendor(vKey)}
                className={`px-3 py-2 rounded-lg text-xs font-mono text-left transition-all border ${
                  isSelected
                    ? 'bg-[#182333] border-[#0A84FF] text-white shadow-mac-glow font-bold'
                    : 'bg-[#141923] border-[#242E3F] text-[#A2B0C0] hover:text-white hover:border-[#384860]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{v.name.split(' ')[0]}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#0A84FF]" />}
                </div>
                <div className="text-[10px] text-[#8E9AA8] font-normal truncate mt-0.5">
                  {v.filesystemName.split(' ')[0]}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Device Specs & Adaptive Format Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Device Identity Card */}
        <div className="mac-panel p-6 rounded-xl space-y-5">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2.5">
              <Cpu className="w-5 h-5 text-[#0A84FF]" />
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Identified Target Appliance
                </h2>
                <span className="text-xs text-[#8E9AA8]">Hardware Diagnostic Telemetry</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#12241A] text-[#30D158] border border-[#30D158]/30 text-xs font-mono font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ACTIVE</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Vendor / Manufacturer</span>
              <span className="text-sm font-bold text-white font-mono">{currentProfile.name}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Model Series</span>
              <span className="text-sm font-semibold text-[#64D2FF] font-mono">{currentProfile.defaultModel}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Firmware Build</span>
              <span className="text-sm text-white font-mono">{currentProfile.firmware}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Surveillance Channels</span>
              <span className="text-sm font-bold text-white font-mono">{caseDetails.channelsCount} Video Streams</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Total Storage</span>
              <span className="text-sm text-white font-mono">{caseDetails.storageSizeGb / 1000} TB (Surveillance HDD)</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Filesystem Architecture</span>
              <span className="text-sm font-semibold text-[#30D158] font-mono">{currentProfile.filesystemName}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-xs text-[#8E9AA8]">Recording Structure</span>
              <span className="text-sm font-semibold text-[#30D158] font-mono">Detected & Indexed</span>
            </div>

            <div className="flex justify-between items-center py-2">
              <span className="text-xs text-[#8E9AA8]">Proprietary Container</span>
              <span className="text-sm text-[#FF9F0A] font-mono">{currentProfile.videoFormat}</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => openHexViewer(`Magic Header: ${currentProfile.magicHeader}`, 0)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#18202C] hover:bg-[#202B3B] text-[#64D2FF] font-mono text-xs border border-[#2D384C] transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Raw Boot Magic Header</span>
            </button>
          </div>
        </div>

        {/* Right Column: Adaptive Format Engine Diagnostics */}
        <div className="mac-panel p-6 rounded-xl space-y-5">
          <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-[#FF9F0A]" />
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Adaptive Format Engine
                </h2>
                <span className="text-xs text-[#8E9AA8]">Automatic Stream Demuxing Pipeline</span>
              </div>
            </div>

            <span className="text-xs font-mono text-[#30D158] bg-[#12241A] px-2.5 py-0.5 rounded border border-[#30D158]/30 font-semibold">
              Confidence: {currentProfile.signatureMatchScore}%
            </span>
          </div>

          <div className="space-y-3.5">
            {/* Step 1 */}
            <div className="p-3.5 rounded-lg bg-[#141923] border border-[#232C3D] space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
                  <span className="text-xs font-semibold text-white">Vendor signature detected</span>
                </div>
                <span className="text-[10px] font-mono text-[#30D158]">PASS</span>
              </div>
              <p className="text-[11px] font-mono text-[#8E9AA8] pl-6">
                Header magic: <span className="text-[#64D2FF]">{currentProfile.magicHeader.substring(0, 36)}...</span>
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-3.5 rounded-lg bg-[#141923] border border-[#232C3D] space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
                  <span className="text-xs font-semibold text-white">Recording structure recognized</span>
                </div>
                <span className="text-[10px] font-mono text-[#30D158]">PASS</span>
              </div>
              <p className="text-[11px] font-mono text-[#8E9AA8] pl-6">
                Index: <span className="text-white">{currentProfile.indexStructure}</span>
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-3.5 rounded-lg bg-[#141923] border border-[#232C3D] space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
                  <span className="text-xs font-semibold text-white">Parser selected</span>
                </div>
                <span className="text-[10px] font-mono text-[#30D158]">PASS</span>
              </div>
              <p className="text-[11px] font-mono text-[#8E9AA8] pl-6">
                Parser Driver: <span className="text-[#64D2FF]">{currentProfile.decoderEngine}</span>
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-3.5 rounded-lg bg-[#141923] border border-[#232C3D] space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
                  <span className="text-xs font-semibold text-white">Video decoder available</span>
                </div>
                <span className="text-[10px] font-mono text-[#30D158]">READY</span>
              </div>
              <p className="text-[11px] font-mono text-[#8E9AA8] pl-6">
                Codecs: <span className="text-white">{currentProfile.supportedCodecs.join(', ')}</span>
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('acquisition')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] hover:to-[#0071E3] text-white font-semibold text-xs shadow-mac-bevel transition-all"
            >
              <span>Proceed to Forensic Acquisition (Stage 02)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
