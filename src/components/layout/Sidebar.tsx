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
    recoveredFragments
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
    <aside className="w-60 border-r border-[#E2E8F0] bg-white flex flex-col justify-between select-none z-20">
      {/* Top Section: Navigation Links */}
      <div className="p-3 space-y-0.5 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider font-mono">
          Investigation Flow
        </div>

        {primaryNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isActive
                  ? 'bg-[#F1F5F9] text-[#0071E3] font-semibold shadow-2xs'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 ${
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

      {/* Bottom Section: Connected Evidence Hardware Info Card */}
      <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="p-3 rounded-lg bg-white border border-[#E2E8F0] space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HardDrive className="w-3.5 h-3.5 text-[#0071E3]" />
              <span className="text-xs font-semibold text-[#0F172A]">WD Purple 4TB</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.2 rounded font-medium">
              <Lock className="w-2.5 h-2.5" />
              <span>RO</span>
            </div>
          </div>

          {/* Storage usage bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-[#64748B] font-mono">
              <span>Bitstream Image</span>
              <span className="text-[#0F172A] font-medium">4000 GB (100%)</span>
            </div>
            <div className="w-full h-1 rounded-full bg-[#E2E8F0] overflow-hidden">
              <div className="h-full bg-[#0071E3] w-full" />
            </div>
          </div>

          <div className="pt-0.5 text-[10px] text-[#64748B] font-mono flex items-center justify-between">
            <span>WCC4M0088192</span>
            <span className="text-[#16A34A] font-medium">SHA-256 OK</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
