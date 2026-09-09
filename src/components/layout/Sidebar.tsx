import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  HardDriveDownload,
  FileSearch,
  Video,
  GitMerge,
  Layers,
  Archive,
  ShieldCheck,
  FileCheck,
  Settings,
  HardDrive,
  Lock,
  Unlock,
  Sparkles,
  Download,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { ScreenTab } from '../../types/forensics';

interface NavItem {
  id: ScreenTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeColor?: string;
}

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    caseDetails,
    recoveredFragments,
    writeBlockerLocked,
    toggleWriteBlocker,
    soundEnabled,
    toggleSound,
    setIsTourModalOpen,
    setIsExportModalOpen
  } = useForensic();

  const primaryNavItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'devices', label: 'Devices & Vendor', icon: Cpu, badge: 'Hikvision', badgeColor: 'bg-[#F1F5F9] text-[#0284C7]' },
    { id: 'acquisition', label: 'Acquisition (E01)', icon: HardDriveDownload, badge: 'VERIFIED', badgeColor: 'bg-[#DCFCE7] text-[#16A34A]' },
    { id: 'recovery', label: 'Deleted Recovery', icon: FileSearch, badge: `${recoveredFragments.length}`, badgeColor: 'bg-[#FEF3C7] text-[#D97706]' },
    { id: 'video', label: 'Video Analysis', icon: Video, badge: '16 CAM', badgeColor: 'bg-[#F1F5F9] text-[#64748B]' },
    { id: 'correlation', label: 'Multi-Cam Timeline', icon: GitMerge, badge: '5 Steps', badgeColor: 'bg-[#F5F3FF] text-[#7C3AED]' },
    { id: 'fusion', label: 'Evidence Fusion', icon: Layers, badge: 'Synced', badgeColor: 'bg-[#F0FDF4] text-[#16A34A]' },
    { id: 'evidence', label: 'Evidence & Hex', icon: Archive },
    { id: 'custody', label: 'Chain of Custody', icon: ShieldCheck, badge: 'NIST CFTT', badgeColor: 'bg-[#DCFCE7] text-[#16A34A]' },
    { id: 'reports', label: 'Forensic Report', icon: FileCheck, badge: 'Sec 63', badgeColor: 'bg-[#F1F5F9] text-[#16A34A]' },
    { id: 'settings', label: 'Settings & Bridge', icon: Settings }
  ];

  return (
    <aside className="w-64 border-r border-[#E2E8F0] bg-white flex flex-col justify-between select-none z-20">
      {/* Top Header & Brand */}
      <div>
        <div className="p-3.5 border-b border-[#E2E8F0] space-y-2.5">
          {/* Traffic Lights & Audio/Tour controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/40" />
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={toggleSound}
                title={soundEnabled ? 'Mute' : 'Unmute'}
                className="p-1 rounded hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A]"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#0071E3]" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setIsTourModalOpen(true)}
                title="Demo Tour"
                className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#7C3AED] text-[10px] font-medium border border-[#DDD6FE]"
              >
                <Sparkles className="w-3 h-3" />
                <span>Tour</span>
              </button>
            </div>
          </div>

          {/* Product Brand */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#0071E3] flex items-center justify-center text-white shadow-xs">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-tight text-[#0F172A]">
                DVR Forensic Analyzer
              </div>
              <div className="text-[10px] text-[#64748B] font-mono">
                Multi-Vendor Workstation
              </div>
            </div>
          </div>

          {/* Case Badge & Write-Block Status */}
          <div className="flex items-center justify-between gap-1.5 text-[11px] font-mono">
            <div className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] font-semibold truncate">
              {caseDetails.caseId}
            </div>

            <button
              onClick={toggleWriteBlocker}
              title="Toggle Write-Blocker"
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border ${
                writeBlockerLocked
                  ? 'bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]'
                  : 'bg-[#FEE2E2] text-[#DC2626] border-[#FCA5A5]'
              }`}
            >
              {writeBlockerLocked ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
              <span>{writeBlockerLocked ? 'READ-ONLY' : 'UNLOCKED'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="p-2 space-y-0.5 overflow-y-auto max-h-[calc(100vh-250px)]">
          <div className="px-2.5 py-1 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider font-mono">
            Navigation
          </div>

          {primaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#F1F5F9] text-[#0071E3] font-semibold shadow-2xs'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#0071E3]' : 'text-[#64748B]'
                    }`}
                  />
                  <span className="tracking-tight">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-semibold ${
                      item.badgeColor || 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Section: Connected Evidence Storage & Export */}
      <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-2">
        <div className="p-2.5 rounded-lg bg-white border border-[#E2E8F0] space-y-1.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-[#0071E3]" />
              <span className="text-xs font-semibold text-[#0F172A]">Surveillance Drive</span>
            </div>
            <div className="flex items-center gap-0.5 text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.2 rounded font-medium">
              <Lock className="w-2.5 h-2.5" />
              <span>RO</span>
            </div>
          </div>

          <div className="w-full h-1 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div className="h-full bg-[#0071E3] w-full" />
          </div>

          <div className="text-[10px] text-[#64748B] font-mono flex items-center justify-between">
            <span>Storage: 4.0 TB</span>
            <span className="text-[#16A34A] font-medium">Integrity Verified</span>
          </div>
        </div>

        <button
          onClick={() => setIsExportModalOpen(true)}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Case Package</span>
        </button>
      </div>
    </aside>
  );
};
