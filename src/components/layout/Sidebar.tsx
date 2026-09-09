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
  Lock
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
    detections,
    writeBlockerLocked
  } = useForensic();

  const primaryNavItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'devices', label: 'Devices & Vendor', icon: Cpu, badge: 'Hikvision', badgeColor: 'bg-[#1C2838] text-[#64D2FF]' },
    { id: 'acquisition', label: 'Acquisition (E01)', icon: HardDriveDownload, badge: 'VERIFIED', badgeColor: 'bg-[#12241A] text-[#30D158]' },
    { id: 'recovery', label: 'Deleted Recovery', icon: FileSearch, badge: `${recoveredFragments.length}`, badgeColor: 'bg-[#2A2012] text-[#FF9F0A]' },
    { id: 'video', label: 'Video Analysis', icon: Video, badge: '16 CAM', badgeColor: 'bg-[#18202C] text-[#8E9AA8]' },
    { id: 'correlation', label: 'Multi-Cam Timeline', icon: GitMerge, badge: '5 Steps', badgeColor: 'bg-[#24172E] text-[#BF5AF2]' },
    { id: 'fusion', label: 'Evidence Fusion', icon: Layers, badge: 'Synced', badgeColor: 'bg-[#162624] text-[#64D2FF]' },
    { id: 'evidence', label: 'Evidence & Hex', icon: Archive },
    { id: 'custody', label: 'Chain of Custody', icon: ShieldCheck, badge: 'NIST CFTT', badgeColor: 'bg-[#12241A] text-[#30D158]' },
    { id: 'reports', label: 'Forensic Report', icon: FileCheck, badge: 'Sec 63', badgeColor: 'bg-[#18202C] text-[#30D158]' },
    { id: 'settings', label: 'Settings & Bridge', icon: Settings }
  ];

  return (
    <aside className="w-64 border-r border-[#232C3D] bg-[#0C0F16]/95 backdrop-blur-2xl flex flex-col justify-between select-none z-20">
      {/* Top Section: Navigation Links */}
      <div className="p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-semibold text-[#8E9AA8] uppercase tracking-wider font-mono">
          Forensic Workflow
        </div>

        {primaryNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-[#0A84FF]/25 to-[#0A84FF]/10 text-white border border-[#0A84FF]/40 shadow-sm'
                  : 'text-[#A2B0C0] hover:text-white hover:bg-[#151B25] border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-[#0A84FF]' : 'text-[#8E9AA8]'
                  }`}
                />
                <span className="tracking-tight">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded border border-white/5 font-semibold ${
                    item.badgeColor || 'bg-[#1C2330] text-[#A2B0C0]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Section: Connected Evidence Hardware Info Card */}
      <div className="p-3 border-t border-[#232C3D] bg-[#0A0D13]">
        <div className="p-3 rounded-lg bg-[#12161F] border border-[#232C3D] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-[#64D2FF]" />
              <span className="text-xs font-semibold text-[#E2E8F0]">WD Purple 4TB</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-mono text-[#30D158] bg-[#12241A] px-1.5 py-0.5 rounded border border-[#30D158]/30">
              <Lock className="w-2.5 h-2.5" />
              <span>RO</span>
            </div>
          </div>

          {/* Storage usage bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-[#8E9AA8] font-mono">
              <span>Bitstream Image</span>
              <span>4000 GB (100%)</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#1C2330] overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#0A84FF] to-[#30D158] w-full" />
            </div>
          </div>

          <div className="pt-1 text-[10px] text-[#8E9AA8] font-mono flex items-center justify-between">
            <span>S/N: WCC4M0088192</span>
            <span className="text-[#30D158]">SHA-256 OK</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
