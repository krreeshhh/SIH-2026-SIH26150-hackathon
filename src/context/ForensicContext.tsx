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
  TamperAnomalyEvent,
  SystemLogEntry,
  CustodyBlock,
  ForensicCertificateData,
  JobQueueMetrics
} from '../types/forensics';
import { VENDOR_PROFILES } from '../data/vendors';
import {
  PRIMARY_CASE,
  CAMERA_CHANNELS,
  RECOVERED_FRAGMENTS,
  AI_DETECTIONS,
  CORRELATION_TIMELINE,
  TAMPER_ANOMALY_EVENTS,
  SYSTEM_FUSION_LOGS,
  CHAIN_OF_CUSTODY_BLOCKS,
  FORENSIC_CERTIFICATE,
  JOB_QUEUE_METRICS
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
  
  // Job Queue & Ingestion Metrics
  queueMetrics: JobQueueMetrics;
  isIngesting: boolean;
  ingestionProgress: number;
  startIngestionJob: () => void;
  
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

  // Detections, FAISS Re-ID & Multi-Cam Correlation
  detections: AiDetectionEvent[];
  selectedDetection: AiDetectionEvent | null;
  setSelectedDetection: (det: AiDetectionEvent | null) => void;
  correlationSteps: CorrelationStep[];
  selectedCorrelationStep: CorrelationStep | null;
  setSelectedCorrelationStep: (step: CorrelationStep | null) => void;
  isFaissSearching: boolean;
  runFaissVectorReId: () => void;

  // Dual-Signature Carving & ML Metadata Layer
  recoveredFragments: RecoveredFragment[];
  selectedFragment: RecoveredFragment | null;
  setSelectedFragment: (frag: RecoveredFragment | null) => void;
  isCarving: boolean;
  carvingProgress: number;
  startDualSignatureCarving: () => void;
  isMlInferring: boolean;
  mlInferenceProgress: number;
  startMlInference: () => void;

  // Tamper Detection (Isolation Forest)
  tamperEvents: TamperAnomalyEvent[];
  selectedTamperEvent: TamperAnomalyEvent | null;
  setSelectedTamperEvent: (evt: TamperAnomalyEvent | null) => void;
  isScanningTamper: boolean;
  runIsolationForestScan: () => void;

  // Acquisition & Hardware Write Blocker
  isAcquiring: boolean;
  acquisitionProgress: number;
  acquisitionSpeedMb: number;
  currentSectorLba: number;
  isAcquisitionVerified: boolean;
  startAcquisition: () => void;
  writeBlockerLocked: boolean;
  toggleWriteBlocker: () => void;

  // SHA-256 Hash Chain & Custody Ledger
  custodyBlocks: CustodyBlock[];
  isVerifyingHashChain: boolean;
  verifyHashChain: () => void;
  certificateData: ForensicCertificateData;
  systemLogs: SystemLogEntry[];

  // Modals & Hex Inspector
  hexViewerSector: { title: string; lba: number; hexSnippet: string; highlightHeader?: string; highlightFooter?: string } | null;
  openHexViewer: (title: string, lba: number, hexSnippet?: string, highlightHeader?: string, highlightFooter?: string) => void;
  closeHexViewer: () => void;
  isTourModalOpen: boolean;
  setIsTourModalOpen: (open: boolean) => void;
  isFeatureMaturityModalOpen: boolean;
  setIsFeatureMaturityModalOpen: (open: boolean) => void;
  isExportModalOpen: boolean;
  setIsExportModalOpen: (open: boolean) => void;

  // Sound
  soundEnabled: boolean;
  toggleSound: () => void;

  // End-to-End Workflow Master Controller
  runFullPipelineSimulation: () => void;
  navigateToWorkflowStep: (stepName: ScreenTab) => void;
}

const ForensicContext = createContext<ForensicContextType | null>(null);

export const ForensicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<ScreenTab>('overview');
  const [currentStage, setStage] = useState<PipelineStage>('review');
  const [selectedVendor, setSelectedVendor] = useState<VendorType>('dahua');
  const [caseDetails, setCaseDetails] = useState<CaseDetails>(PRIMARY_CASE);
  const [queueMetrics, setQueueMetrics] = useState<JobQueueMetrics>(JOB_QUEUE_METRICS);
  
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

  // AI, FAISS & Correlation
  const [detections] = useState<AiDetectionEvent[]>(AI_DETECTIONS);
  const [selectedDetection, setSelectedDetection] = useState<AiDetectionEvent | null>(AI_DETECTIONS[2]);
  const [correlationSteps] = useState<CorrelationStep[]>(CORRELATION_TIMELINE);
  const [selectedCorrelationStep, setSelectedCorrelationStep] = useState<CorrelationStep | null>(CORRELATION_TIMELINE[1]);
  const [isFaissSearching, setIsFaissSearching] = useState<boolean>(false);

  // Recovery & ML Layer
  const [recoveredFragments, setRecoveredFragments] = useState<RecoveredFragment[]>(RECOVERED_FRAGMENTS);
  const [selectedFragment, setSelectedFragment] = useState<RecoveredFragment | null>(RECOVERED_FRAGMENTS[0]);
  const [isCarving, setIsCarving] = useState<boolean>(false);
  const [carvingProgress, setCarvingProgress] = useState<number>(100);
  const [isMlInferring, setIsMlInferring] = useState<boolean>(false);
  const [mlInferenceProgress, setMlInferenceProgress] = useState<number>(100);

  // Tamper Anomaly (Isolation Forest)
  const [tamperEvents] = useState<TamperAnomalyEvent[]>(TAMPER_ANOMALY_EVENTS);
  const [selectedTamperEvent, setSelectedTamperEvent] = useState<TamperAnomalyEvent | null>(TAMPER_ANOMALY_EVENTS[0]);
  const [isScanningTamper, setIsScanningTamper] = useState<boolean>(false);

  // Ingestion & Acquisition
  const [isIngesting, setIsIngesting] = useState<boolean>(false);
  const [ingestionProgress, setIngestionProgress] = useState<number>(100);
  const [isAcquiring, setIsAcquiring] = useState<boolean>(false);
  const [acquisitionProgress, setAcquisitionProgress] = useState<number>(100);
  const [acquisitionSpeedMb, setAcquisitionSpeedMb] = useState<number>(642.8);
  const [currentSectorLba, setCurrentSectorLba] = useState<number>(976762584);
  const [isAcquisitionVerified, setIsAcquisitionVerified] = useState<boolean>(true);

  // Hardware Write-blocker
  const [writeBlockerLocked, setWriteBlockerLocked] = useState<boolean>(true);

  // Hash Chain Verification
  const [isVerifyingHashChain, setIsVerifyingHashChain] = useState<boolean>(false);
  const [custodyBlocks] = useState<CustodyBlock[]>(CHAIN_OF_CUSTODY_BLOCKS);

  // Modals & Sound
  const [hexViewerSector, setHexViewerSector] = useState<{
    title: string;
    lba: number;
    hexSnippet: string;
    highlightHeader?: string;
    highlightFooter?: string;
  } | null>(null);
  const [isTourModalOpen, setIsTourModalOpen] = useState<boolean>(false);
  const [isFeatureMaturityModalOpen, setIsFeatureMaturityModalOpen] = useState<boolean>(false);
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
      deviceType: profile.deviceType,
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

  const openHexViewer = useCallback((
    title: string,
    lba: number,
    hexSnippet?: string,
    highlightHeader?: string,
    highlightFooter?: string
  ) => {
    sound.playClick(1.1);
    const defaultHex = `00000000: 44 48 41 56 FD 00 04 00 04 01 01 03 01 00 00 00  DHAV............\n00000010: 00 00 01 B0 01 00 00 00 00 00 00 00 00 00 00 00  ................\n00000020: 00 00 01 BA 44 00 04 00 04 01 01 03 01 00 00 00  ....D...........\n00000030: 00 00 01 BD 00 24 81 80 05 21 00 01 00 01 80 00  .....$...!!.....\n00000040: 00 00 00 01 67 42 C0 1E D9 00 A0 0B 76 02 20 00  ....gB......v. .\n00000050: 00 03 00 20 00 00 06 50 E0 8D 48 00 00 00 01 68  ... ...P..H....h\n00000060: CE 3C 80 00 00 00 01 65 88 84 00 10 00 00 3C 08  .<.....e......<.\n00000070: 64 68 61 76 FF 84 21 00 AA 11 00 22 44 88 FF 00  dhav..!...."D...`;
    setHexViewerSector({
      title,
      lba,
      hexSnippet: hexSnippet || defaultHex,
      highlightHeader: highlightHeader || '0x44 0x48 0x41 0x56 0xFD (DHAV Header Magic)',
      highlightFooter: highlightFooter || '0x64 0x68 0x61 0x76 0xFF (DHAV Tail Checksum)'
    });
  }, []);

  const closeHexViewer = useCallback(() => {
    sound.playClick(0.8);
    setHexViewerSector(null);
  }, []);

  // FastAPI Chunked Ingestion Simulation
  const startIngestionJob = useCallback(() => {
    if (isIngesting) return;
    setIsIngesting(true);
    setIngestionProgress(0);
    setStage('ingest');
    sound.playClick(1.2);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 12 + 8;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsIngesting(false);
        setStage('queue');
        sound.playVerified();
      } else {
        sound.playScanTick();
      }
      setIngestionProgress(Math.min(100, Math.round(prog)));
    }, 200);
  }, [isIngesting]);

  // Dual-Signature Carving Simulation
  const startDualSignatureCarving = useCallback(() => {
    if (isCarving) return;
    setIsCarving(true);
    setCarvingProgress(0);
    setStage('carve');
    sound.playClick(1.2);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 10 + 6;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsCarving(false);
        setStage('remux_hash');
        sound.playVerified();
      } else {
        sound.playScanTick();
      }
      setCarvingProgress(Math.min(100, Math.round(prog)));
    }, 220);
  }, [isCarving]);

  // ML Metadata Inference Simulation (XGBoost + BiLSTM ONNX)
  const startMlInference = useCallback(() => {
    if (isMlInferring) return;
    setIsMlInferring(true);
    setMlInferenceProgress(0);
    setStage('ml_inference');
    sound.playClick(1.2);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 14 + 10;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsMlInferring(false);
        setStage('yolo_faiss');
        sound.playVerified();
      } else {
        sound.playScanTick();
      }
      setMlInferenceProgress(Math.min(100, Math.round(prog)));
    }, 180);
  }, [isMlInferring]);

  // FAISS Vector Similarity Re-ID Simulation
  const runFaissVectorReId = useCallback(() => {
    setIsFaissSearching(true);
    sound.playAiPing();
    setTimeout(() => {
      setIsFaissSearching(false);
      sound.playVerified();
    }, 800);
  }, []);

  // Isolation Forest Tamper Scan Simulation
  const runIsolationForestScan = useCallback(() => {
    setIsScanningTamper(true);
    sound.playClick(1.1);
    setStage('tamper_check');
    setTimeout(() => {
      setIsScanningTamper(false);
      sound.playVerified();
    }, 900);
  }, []);

  // SHA-256 Hash Chain Verification
  const verifyHashChain = useCallback(() => {
    setIsVerifyingHashChain(true);
    sound.playClick(1.2);
    setTimeout(() => {
      setIsVerifyingHashChain(false);
      sound.playVerified();
    }, 750);
  }, []);

  // Acquisition Simulation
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
        setStage('identify');
      } else {
        sound.playScanTick();
      }
      setAcquisitionProgress(Math.min(100, Math.round(prog)));
      setCurrentSectorLba((prev) => prev + 1240000);
      setAcquisitionSpeedMb(Number((620 + Math.random() * 45).toFixed(1)));
    }, 280);
  }, [isAcquiring]);

  // Full End-to-End Workflow Master Controller
  const runFullPipelineSimulation = useCallback(() => {
    sound.playClick(1.3);
    setStage('ingest');
    setIngestionProgress(0);
    setCarvingProgress(0);
    setMlInferenceProgress(0);
    
    // Step through the 11 stages
    setIsIngesting(true);
    setTimeout(() => {
      setIngestionProgress(100);
      setIsIngesting(false);
      setStage('identify');
      sound.playScanTick();

      setTimeout(() => {
        setStage('carve');
        setIsCarving(true);
        sound.playScanTick();

        setTimeout(() => {
          setCarvingProgress(100);
          setIsCarving(false);
          setStage('remux_hash');
          sound.playScanTick();

          setTimeout(() => {
            setStage('ml_inference');
            setIsMlInferring(true);

            setTimeout(() => {
              setMlInferenceProgress(100);
              setIsMlInferring(false);
              setStage('yolo_faiss');
              sound.playAiPing();

              setTimeout(() => {
                setStage('tamper_check');
                sound.playScanTick();

                setTimeout(() => {
                  setStage('storage');
                  sound.playScanTick();

                  setTimeout(() => {
                    setStage('review');
                    sound.playVerified();
                  }, 400);
                }, 400);
              }, 500);
            }, 600);
          }, 500);
        }, 600);
      }, 500);
    }, 600);
  }, []);

  const navigateToWorkflowStep = useCallback((step: ScreenTab) => {
    setActiveTab(step);
  }, [setActiveTab]);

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
        queueMetrics,
        isIngesting,
        ingestionProgress,
        startIngestionJob,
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
        isFaissSearching,
        runFaissVectorReId,
        recoveredFragments,
        selectedFragment,
        setSelectedFragment,
        isCarving,
        carvingProgress,
        startDualSignatureCarving,
        isMlInferring,
        mlInferenceProgress,
        startMlInference,
        tamperEvents,
        selectedTamperEvent,
        setSelectedTamperEvent,
        isScanningTamper,
        runIsolationForestScan,
        isAcquiring,
        acquisitionProgress,
        acquisitionSpeedMb,
        currentSectorLba,
        isAcquisitionVerified,
        startAcquisition,
        writeBlockerLocked,
        toggleWriteBlocker,
        custodyBlocks,
        isVerifyingHashChain,
        verifyHashChain,
        certificateData: FORENSIC_CERTIFICATE,
        systemLogs: SYSTEM_FUSION_LOGS,
        hexViewerSector,
        openHexViewer,
        closeHexViewer,
        isTourModalOpen,
        setIsTourModalOpen,
        isFeatureMaturityModalOpen,
        setIsFeatureMaturityModalOpen,
        isExportModalOpen,
        setIsExportModalOpen,
        soundEnabled,
        toggleSound,
        runFullPipelineSimulation,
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
