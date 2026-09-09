import React, { useState } from 'react';
import {
  Cpu,
  RefreshCw,
  CheckCircle2,
  Terminal,
  Zap,
  ArrowRight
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
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header with Multi-Vendor Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Module 01</span>
            <span>•</span>
            <span className="text-[#0071E3]">Hardware & Filesystem Recognition</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Device Identification & Adaptive Engine
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDeepScan}
            disabled={isScanning}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-medium border border-[#CBD5E1] transition-all shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#0071E3] ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? `Probing Hardware (${scanProgress}%)...` : 'Rescan Bus Interface'}</span>
          </button>
        </div>
      </div>

      {/* Multi-Vendor Selector Tabs */}
      <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] space-y-2 shadow-xs">
        <div className="text-[11px] font-mono text-[#64748B] flex items-center justify-between">
          <span>SURVEILLANCE VENDOR SIGNATURES:</span>
          <span className="text-[#16A34A] font-semibold">5 Engines Loaded</span>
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
                    ? 'bg-[#EBF5FF] border-[#0071E3] text-[#0071E3] font-bold shadow-xs'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:bg-white hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{v.name.split(' ')[0]}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />}
                </div>
                <div className="text-[10px] text-[#64748B] font-normal truncate mt-0.5">
                  {v.filesystemName.split(' ')[0]}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Device Specs & Adaptive Format Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column: Device Identity Card */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Identified Target Appliance
              </h2>
            </div>

            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-xs font-mono font-semibold">
              <CheckCircle2 className="w-3 h-3" />
              <span>ACTIVE</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Vendor / Manufacturer</span>
              <span className="font-bold text-[#0F172A] font-mono">{currentProfile.name}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Model Series</span>
              <span className="font-semibold text-[#0071E3] font-mono">{currentProfile.defaultModel}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Firmware Build</span>
              <span className="text-[#0F172A] font-mono">{currentProfile.firmware}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Surveillance Channels</span>
              <span className="font-bold text-[#0F172A] font-mono">{caseDetails.channelsCount} Video Streams</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Total Storage</span>
              <span className="text-[#0F172A] font-mono">{caseDetails.storageSizeGb / 1000} TB (Surveillance HDD)</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Filesystem Architecture</span>
              <span className="font-semibold text-[#16A34A] font-mono">{currentProfile.filesystemName}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Recording Structure</span>
              <span className="font-semibold text-[#16A34A] font-mono">Detected & Indexed</span>
            </div>

            <div className="flex justify-between items-center py-1.5">
              <span className="text-[#64748B]">Proprietary Container</span>
              <span className="text-[#D97706] font-mono">{currentProfile.videoFormat}</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => openHexViewer(`Magic Header: ${currentProfile.magicHeader}`, 0)}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Raw Boot Magic Header</span>
            </button>
          </div>
        </div>

        {/* Right Column: Adaptive Format Engine Diagnostics */}
        <div className="mac-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#D97706]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Adaptive Format Engine
              </h2>
            </div>

            <span className="text-xs font-mono text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded font-semibold">
              Confidence: {currentProfile.signatureMatchScore}%
            </span>
          </div>

          <div className="space-y-2.5">
            {/* Step 1 */}
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span className="text-xs font-semibold text-[#0F172A]">Vendor signature detected</span>
                </div>
                <span className="text-[10px] font-mono text-[#16A34A] font-bold">PASS</span>
              </div>
              <p className="text-[11px] font-mono text-[#64748B] pl-5.5">
                Header magic: <span className="text-[#0071E3]">{currentProfile.magicHeader.substring(0, 36)}...</span>
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span className="text-xs font-semibold text-[#0F172A]">Recording structure recognized</span>
                </div>
                <span className="text-[10px] font-mono text-[#16A34A] font-bold">PASS</span>
              </div>
              <p className="text-[11px] font-mono text-[#64748B] pl-5.5">
                Index: <span className="text-[#0F172A]">{currentProfile.indexStructure}</span>
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span className="text-xs font-semibold text-[#0F172A]">Parser selected</span>
                </div>
                <span className="text-[10px] font-mono text-[#16A34A] font-bold">PASS</span>
              </div>
              <p className="text-[11px] font-mono text-[#64748B] pl-5.5">
                Parser Driver: <span className="text-[#0071E3]">{currentProfile.decoderEngine}</span>
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span className="text-xs font-semibold text-[#0F172A]">Video decoder available</span>
                </div>
                <span className="text-[10px] font-mono text-[#16A34A] font-bold">READY</span>
              </div>
              <p className="text-[11px] font-mono text-[#64748B] pl-5.5">
                Codecs: <span className="text-[#0F172A]">{currentProfile.supportedCodecs.join(', ')}</span>
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('acquisition')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs"
            >
              <span>Proceed to Acquisition (Stage 02)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
