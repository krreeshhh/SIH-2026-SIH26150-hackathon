import React from 'react';
import {
  LayoutDashboard,
  HardDriveDownload,
  FileCode,
  FileSearch,
  Video,
  GitMerge,
  ShieldAlert,
  Archive,
  Binary,
  FileCheck,
  Settings,
  HardDrive,
  Lock,
  Unlock,
  Sparkles,
  Download,
  Volume2,
  VolumeX,
  Layers
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { ScreenTab } from '../../types/forensics';

interface NavItem {
  id: ScreenTab;
  label: string;
  stageNumber?: string;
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
    setIsFeatureMaturityModalOpen,
    setIsExportModalOpen
  } = useForensic();

  // Arranged strictly in End-to-End pipeline order with clean, easy-to-understand labels
  const pipelineNavItems: NavItem[] = [
    {
      id: 'overview',
      label: 'Pipeline Overview',
      icon: LayoutDashboard,
      badge: 'Dashboard',
      badgeColor: 'bg-[#EBF5FF] text-[#0071E3]'
    },
    {
      id: 'acquisition',
      stageNumber: '01',
      label: 'Drive Ingestion & Queue',
      icon: HardDriveDownload,
      badge: 'Step 01',
      badgeColor: 'bg-[#DCFCE7] text-[#16A34A]'
    },
    {
      id: 'devices',
      stageNumber: '02',
      label: 'Brand Detection & Remux',
      icon: FileCode,
      badge: 'Step 02',
      badgeColor: 'bg-[#F1F5F9] text-[#0284C7]'
    },
    {
      id: 'recovery',
      stageNumber: '03',
      label: 'AI Timestamp Recovery',
      icon: FileSearch,
      badge: 'Step 03',
      badgeColor: 'bg-[#FEF3C7] text-[#D97706]'
    },
    {
      id: 'correlation',
      stageNumber: '04',
      label: 'Person & Vehicle Tracking',
      icon: GitMerge,
      badge: 'Step 04',
      badgeColor: 'bg-[#F5F3FF] text-[#7C3AED]'
    },
    {
      id: 'fusion',
      stageNumber: '05',
      label: 'Tamper & Log Alignment',
      icon: ShieldAlert,
      badge: 'Step 05',
      badgeColor: 'bg-[#FEF2F2] text-[#DC2626]'
    },
    {
      id: 'video',
      stageNumber: '06',
      label: 'Multi-Camera Video Player',
      icon: Video,
      badge: 'Step 06',
      badgeColor: 'bg-[#F1F5F9] text-[#64748B]'
    },
    {
      id: 'evidence',
      stageNumber: '07',
      label: 'Case Evidence Storage',
      icon: Archive,
      badge: 'Step 07',
      badgeColor: 'bg-[#F8FAFC] text-[#475569]'
    },
    {
      id: 'custody',
      stageNumber: '08',
      label: 'Tamper-Proof Hash Chain',
      icon: Binary,
      badge: 'Step 08',
      badgeColor: 'bg-[#DCFCE7] text-[#16A34A]'
    },
    {
      id: 'reports',
      stageNumber: '09',
      label: 'Court Legal Certificate',
      icon: FileCheck,
      badge: 'Step 09',
      badgeColor: 'bg-[#F1F5F9] text-[#16A34A]'
    },
    {
      id: 'settings',
      stageNumber: '10',
      label: 'Offline Air-Gap Settings',
      icon: Settings,
      badge: 'Step 10',
      badgeColor: 'bg-[#F1F5F9] text-[#64748B]'
    }
  ];

  return (
    <aside className="w-64 border-r border-[#E2E8F0] bg-white flex flex-col justify-between select-none z-20 shrink-0">
      {/* Top Header & Brand */}
      <div>
        <div className="p-3.5 border-b border-[#E2E8F0] space-y-2.5">
          {/* Traffic Lights & Controls */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-1">
              <button
                onClick={toggleSound}
                title={soundEnabled ? 'Mute Audio Feedback' : 'Unmute Audio Feedback'}
                className="p-1 rounded hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#0071E3]" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setIsFeatureMaturityModalOpen(true)}
                title="Architecture & Feature Maturity Matrix"
                className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#16A34A] text-[10px] font-medium border border-[#86EFAC] cursor-pointer"
              >
                <Layers className="w-3 h-3" />
                <span>Architecture</span>
              </button>

              <button
                onClick={() => setIsTourModalOpen(true)}
                title="Full Workflow Tour"
                className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#7C3AED] text-[10px] font-medium border border-[#DDD6FE] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Tour</span>
              </button>
            </div>
          </div>

          {/* Product Brand */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#0071E3] flex items-center justify-center text-white shadow-xs">
              <FileCode className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-tight text-[#0F172A]">
                Forensic Carving Core
              </div>
              <div className="text-[10px] text-[#64748B] font-mono">
                Multi-Vendor ML Platform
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
              title="Toggle Hardware Write-Blocker"
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border cursor-pointer ${
                writeBlockerLocked
                  ? 'bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]'
                  : 'bg-[#FEE2E2] text-[#DC2626] border-[#FCA5A5]'
              }`}
            >
              {writeBlockerLocked ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
              <span>{writeBlockerLocked ? 'WRITE-BLOCK RO' : 'UNLOCKED'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Links in End-to-End Pipeline Order */}
        <div className="p-2 space-y-0.5 overflow-y-auto max-h-[calc(100vh-270px)]">
          <div className="px-2.5 py-1 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider font-mono">
            End-to-End Pipeline
          </div>

          {pipelineNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F1F5F9] text-[#0071E3] font-semibold shadow-2xs'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {item.stageNumber ? (
                    <span className="text-[10px] font-mono text-[#94A3B8] font-bold shrink-0">
                      {item.stageNumber}
                    </span>
                  ) : (
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-[#0071E3]' : 'text-[#64748B]'
                      }`}
                    />
                  )}
                  <span className="tracking-tight truncate">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-semibold shrink-0 ${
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
              <span className="text-xs font-semibold text-[#0F172A]">Dahua DHAV Disk</span>
            </div>
            <div className="flex items-center gap-0.5 text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.2 rounded font-medium">
              <Lock className="w-2.5 h-2.5" />
              <span>LUKS</span>
            </div>
          </div>

          <div className="w-full h-1 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div className="h-full bg-[#0071E3] w-full" />
          </div>

          <div className="text-[10px] text-[#64748B] font-mono flex items-center justify-between">
            <span>4.0 TB Raw Image</span>
            <span className="text-[#16A34A] font-medium">SHA-256 Chained</span>
          </div>
        </div>

        <button
          onClick={() => setIsExportModalOpen(true)}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Case Package (S3+Postgres)</span>
        </button>
      </div>
    </aside>
  );
};
