import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ScreenTab,
  PipelineStage,
  VendorType,
  CaseDetails,
  CameraChannel,
  RecoveredFragment,
  AiDetectionEvent,
  CorrelationStep,
  SystemLogEntry,
  CustodyBlock,
  ForensicCertificateData
} from '../types/forensics';
import { VENDOR_PROFILES } from '../data/vendors';
import {
  PRIMARY_CASE,
  CAMERA_CHANNELS,
  RECOVERED_FRAGMENTS,
  AI_DETECTIONS,
  CORRELATION_TIMELINE,
  SYSTEM_FUSION_LOGS,
  CHAIN_OF_CUSTODY_BLOCKS,
  FORENSIC_CERTIFICATE
} from '../data/caseData';
import { sound } from '../utils/sound';

interface ForensicContextType {
  activeTab: ScreenTab;
  setActiveTab: (tab: ScreenTab) => void;
  currentStage: PipelineStage;
  setStage: (stage: PipelineStage) => void;
  selectedVendor: VendorType;
  setVendor: (vendor: VendorType) => void;
  caseDetails: CaseDetails;
  updateCaseDetails: (patch: Partial<CaseDetails>) => void;
  
  // Channels & Video
  channels: CameraChannel[];
  selectedChannelId: string;
  selectedChannel: CameraChannel;
  setSelectedChannelId: (id: string) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  videoTime: number;
  setVideoTime: (time: number) => void;
  playbackSpeed: number;
  setPlaybackSpeed: (speed: number) => void;
  nightVision: boolean;
  setNightVision: (nv: boolean) => void;
  showAiOverlay: boolean;
  setShowAiOverlay: (show: boolean) => void;
  normalizedClockMode: boolean;
  setNormalizedClockMode: (mode: boolean) => void;
  zoomLevel: number;
  setZoomLevel: (zoom: number) => void;

  // Detections & Correlation
  detections: AiDetectionEvent[];
  selectedDetection: AiDetectionEvent | null;
  setSelectedDetection: (det: AiDetectionEvent | null) => void;
  correlationSteps: CorrelationStep[];
  selectedCorrelationStep: CorrelationStep | null;
  setSelectedCorrelationStep: (step: CorrelationStep | null) => void;

  // Recovery
  recoveredFragments: RecoveredFragment[];
  selectedFragment: RecoveredFragment | null;
  setSelectedFragment: (frag: RecoveredFragment | null) => void;
  isRecovering: boolean;
  recoveryProgress: number;
  startRecoveryScan: () => void;

  // Acquisition
  isAcquiring: boolean;
  acquisitionProgress: number;
  acquisitionSpeedMb: number;
  currentSectorLba: number;
  isAcquisitionVerified: boolean;
  startAcquisition: () => void;

  // Hardware Write Blocker
  writeBlockerLocked: boolean;
  toggleWriteBlocker: () => void;

  // Logs & Custody
  systemLogs: SystemLogEntry[];
  custodyBlocks: CustodyBlock[];
  certificateData: ForensicCertificateData;

  // Hex Modal & Tour Modal
  hexViewerSector: { title: string; lba: number; hexSnippet: string } | null;
  openHexViewer: (title: string, lba: number, hexSnippet?: string) => void;
  closeHexViewer: () => void;
  isTourModalOpen: boolean;
  setIsTourModalOpen: (open: boolean) => void;
  isExportModalOpen: boolean;
  setIsExportModalOpen: (open: boolean) => void;

  // Sound
  soundEnabled: boolean;
  toggleSound: () => void;

  // Helpers
  navigateToWorkflowStep: (stepName: ScreenTab) => void;
}

const ForensicContext = createContext<ForensicContextType | null>(null);

export const ForensicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<ScreenTab>('overview');
  const [currentStage, setStage] = useState<PipelineStage>('acquire');
  const [selectedVendor, setSelectedVendor] = useState<VendorType>('hikvision');
  const [caseDetails, setCaseDetails] = useState<CaseDetails>(PRIMARY_CASE);
  
  // Channels
  const [channels] = useState<CameraChannel[]>(CAMERA_CHANNELS);
  const [selectedChannelId, setSelectedChannelIdState] = useState<string>('C04');
  
  // Video player
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [videoTime, setVideoTime] = useState<number>(5.2);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [nightVision, setNightVision] = useState<boolean>(false);
  const [showAiOverlay, setShowAiOverlay] = useState<boolean>(true);
  const [normalizedClockMode, setNormalizedClockMode] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);

  // AI & Correlation
  const [detections] = useState<AiDetectionEvent[]>(AI_DETECTIONS);
  const [selectedDetection, setSelectedDetection] = useState<AiDetectionEvent | null>(AI_DETECTIONS[2]);
  const [correlationSteps] = useState<CorrelationStep[]>(CORRELATION_TIMELINE);
  const [selectedCorrelationStep, setSelectedCorrelationStep] = useState<CorrelationStep | null>(CORRELATION_TIMELINE[1]);

  // Recovery
  const [recoveredFragments, setRecoveredFragments] = useState<RecoveredFragment[]>(RECOVERED_FRAGMENTS);
  const [selectedFragment, setSelectedFragment] = useState<RecoveredFragment | null>(RECOVERED_FRAGMENTS[0]);
  const [isRecovering, setIsRecovering] = useState<boolean>(false);
  const [recoveryProgress, setRecoveryProgress] = useState<number>(100);

  // Acquisition
  const [isAcquiring, setIsAcquiring] = useState<boolean>(false);
  const [acquisitionProgress, setAcquisitionProgress] = useState<number>(100);
  const [acquisitionSpeedMb, setAcquisitionSpeedMb] = useState<number>(482.4);
  const [currentSectorLba, setCurrentSectorLba] = useState<number>(976762584);
  const [isAcquisitionVerified, setIsAcquisitionVerified] = useState<boolean>(true);

  // Hardware Write-blocker
  const [writeBlockerLocked, setWriteBlockerLocked] = useState<boolean>(true);

  // Modals & Sound
  const [hexViewerSector, setHexViewerSector] = useState<{ title: string; lba: number; hexSnippet: string } | null>(null);
  const [isTourModalOpen, setIsTourModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const selectedChannel = channels.find((c) => c.id === selectedChannelId) || channels[0];

  const setActiveTab = useCallback((tab: ScreenTab) => {
    sound.playClick(1.0);
    setActiveTabState(tab);
  }, []);

  const setSelectedChannelId = useCallback((id: string) => {
    sound.playClick(1.2);
    setSelectedChannelIdState(id);
  }, []);

  const setVendor = useCallback((vendor: VendorType) => {
    sound.playClick(0.9);
    setSelectedVendor(vendor);
    const profile = VENDOR_PROFILES[vendor];
    setCaseDetails((prev) => ({
      ...prev,
      vendor,
      model: profile.defaultModel,
      firmware: profile.firmware
    }));
  }, []);

  const updateCaseDetails = useCallback((patch: Partial<CaseDetails>) => {
    setCaseDetails((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleWriteBlocker = useCallback(() => {
    setWriteBlockerLocked((prev) => {
      const next = !prev;
      sound.playHardwareToggle(next);
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      sound.enabled = next;
      if (next) sound.playClick();
      return next;
    });
  }, []);

  const openHexViewer = useCallback((title: string, lba: number, hexSnippet?: string) => {
    sound.playClick(1.1);
    const defaultHex = `00000000: 48 49 4B 56 49 53 49 4F 4E 20 53 54 52 45 41 4D  HIKVISION STREAM\n00000010: 00 00 01 B0 01 00 00 00 00 00 00 00 00 00 00 00  ................\n00000020: 00 00 01 BA 44 00 04 00 04 01 01 03 01 00 00 00  ....D...........\n00000030: 00 00 01 BD 00 24 81 80 05 21 00 01 00 01 80 00  .....$...!!.....\n00000040: 00 00 00 01 67 42 C0 1E D9 00 A0 0B 76 02 20 00  ....gB......v. .\n00000050: 00 03 00 20 00 00 06 50 E0 8D 48 00 00 00 01 68  ... ...P..H....h\n00000060: CE 3C 80 00 00 00 01 65 88 84 00 10 00 00 3C 08  .<.....e......<.\n00000070: E2 45 99 01 FF 84 21 00 AA 11 00 22 44 88 FF 00  .E....!...."D...`;
    setHexViewerSector({
      title,
      lba,
      hexSnippet: hexSnippet || defaultHex
    });
  }, []);

  const closeHexViewer = useCallback(() => {
    sound.playClick(0.8);
    setHexViewerSector(null);
  }, []);

  // Live Acquisition Simulation
  const startAcquisition = useCallback(() => {
    if (isAcquiring) return;
    setIsAcquiring(true);
    setAcquisitionProgress(0);
    setIsAcquisitionVerified(false);
    sound.playClick(1.2);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 8 + 4;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsAcquiring(false);
        setIsAcquisitionVerified(true);
        sound.playVerified();
        setStage('recover');
      } else {
        sound.playScanTick();
      }
      setAcquisitionProgress(Math.min(100, Math.round(prog)));
      setCurrentSectorLba((prev) => prev + 1240000);
      setAcquisitionSpeedMb(Number((460 + Math.random() * 45).toFixed(1)));
    }, 280);
  }, [isAcquiring]);

  // Live Deleted Evidence Recovery Simulation
  const startRecoveryScan = useCallback(() => {
    if (isRecovering) return;
    setIsRecovering(true);
    setRecoveryProgress(0);
    sound.playClick(1.2);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 10 + 5;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsRecovering(false);
        sound.playVerified();
        setStage('analyze');
      } else {
        sound.playScanTick();
      }
      setRecoveryProgress(Math.min(100, Math.round(prog)));
    }, 250);
  }, [isRecovering]);

  const navigateToWorkflowStep = useCallback((step: ScreenTab) => {
    setActiveTab(step);
  }, [setActiveTab]);

  // Video clock ticker
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setVideoTime((prev) => (prev + 0.1 * playbackSpeed) % 60);
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  return (
    <ForensicContext.Provider
      value={{
        activeTab,
        setActiveTab,
        currentStage,
        setStage,
        selectedVendor,
        setVendor,
        caseDetails,
        updateCaseDetails,
        channels,
        selectedChannelId,
        selectedChannel,
        setSelectedChannelId,
        isPlaying,
        setIsPlaying,
        videoTime,
        setVideoTime,
        playbackSpeed,
        setPlaybackSpeed,
        nightVision,
        setNightVision,
        showAiOverlay,
        setShowAiOverlay,
        normalizedClockMode,
        setNormalizedClockMode,
        zoomLevel,
        setZoomLevel,
        detections,
        selectedDetection,
        setSelectedDetection,
        correlationSteps,
        selectedCorrelationStep,
        setSelectedCorrelationStep,
        recoveredFragments,
        selectedFragment,
        setSelectedFragment,
        isRecovering,
        recoveryProgress,
        startRecoveryScan,
        isAcquiring,
        acquisitionProgress,
        acquisitionSpeedMb,
        currentSectorLba,
        isAcquisitionVerified,
        startAcquisition,
        writeBlockerLocked,
        toggleWriteBlocker,
        systemLogs: SYSTEM_FUSION_LOGS,
        custodyBlocks: CHAIN_OF_CUSTODY_BLOCKS,
        certificateData: FORENSIC_CERTIFICATE,
        hexViewerSector,
        openHexViewer,
        closeHexViewer,
        isTourModalOpen,
        setIsTourModalOpen,
        isExportModalOpen,
        setIsExportModalOpen,
        soundEnabled,
        toggleSound,
        navigateToWorkflowStep
      }}
    >
      {children}
    </ForensicContext.Provider>
  );
};

export const useForensic = () => {
  const ctx = useContext(ForensicContext);
  if (!ctx) {
    throw new Error('useForensic must be used within a ForensicProvider');
  }
  return ctx;
};
