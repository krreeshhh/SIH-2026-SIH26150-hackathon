export type ScreenTab =
  | 'overview'
  | 'devices'
  | 'acquisition'
  | 'recovery'
  | 'video'
  | 'correlation'
  | 'fusion'
  | 'evidence'
  | 'custody'
  | 'reports'
  | 'settings';

export type PipelineStage =
  | 'ingest'
  | 'queue'
  | 'identify'
  | 'carve'
  | 'remux_hash'
  | 'ml_inference'
  | 'yolo_faiss'
  | 'tamper_check'
  | 'storage'
  | 'review'
  | 'report';

export type VendorType = 'dahua' | 'hikvision' | 'cpplus' | 'honeywell' | 'uniview';

export interface VendorProfile {
  id: VendorType;
  name: string;
  deviceType: string;
  firmware: string;
  magicBytesHex: string;
  signatureName: string;
  filesystemName: string;
  indexStructure: string;
  videoFormat: string;
  channelDemuxSupport: string;
  maxInterleavedChannels: number;
  dualSignatureHeader: string;
  dualSignatureFooter: string;
  decoderEngine: string;
  remuxContainer: string;
  signatureMatchScore: number;
  sectorSize: number;
  clusterSize: string;
  supportedCodecs: string[];
}

export interface CaseDetails {
  caseId: string;
  caseName: string;
  investigator: string;
  agency: string;
  courtJurisdiction: string;
  evidenceId: string;
  dateCreated: string;
  status: 'In Progress' | 'Ingested' | 'Carved & Remuxed' | 'ML Inferred' | 'Verified' | 'Report Generated';
  vendor: VendorType;
  deviceType: string;
  firmware: string;
  channelsCount: number;
  storageSizeGb: number;
  integrityStatus: string;
  writeBlockerActive: boolean;
  luksEncrypted: boolean;
  sha256RootHash: string;
}

export interface CameraChannel {
  id: string;
  channelNumber: number;
  name: string;
  location: string;
  resolution: string;
  fps: number;
  bitrate: string;
  codec: string;
  status: 'active' | 'recording' | 'flagged' | 'offline';
  eventsCount: number;
  timeDriftSeconds: number;
  rawTimestampSample: string;
  normalizedTimestampSample: string;
  thumbnailColor: string;
  aiDetections: number;
  demuxSourceStream?: string;
  isolationForestAnomalyScore?: number;
}

export interface RecoveredFragment {
  id: string;
  channelId: string;
  channelName: string;
  sectorStart: number;
  sectorEnd: number;
  sizeMb: number;
  timestamp: string;
  status: 'valid' | 'partial' | 'corrupt';
  attributionStatus: 'attributed' | 'unattributed';
  attributionConfidence?: number;
  
  // Dual-signature Carving Core fields
  headerSignature: string;
  footerSignature: string;
  dualSignatureConfirmed: boolean;
  adaptiveGapThresholdMs: number;
  demuxedChannelMarker?: number;
  remuxContainer: string; // e.g., 'MP4 (Remuxed - No Re-encoding)'
  reencoded: false; // evidentiary invariant
  
  // SHA-256 Hash Chaining
  chunkSha256: string;
  prevHash: string;
  chainedHash: string;
  
  // ML Layer: XGBoost (Structured/Tabular) & BiLSTM (Sequential)
  xgbInferences: {
    recordingMode: 'CONTINUOUS_SCHEDULE' | 'MOTION_TRIGGERED' | 'ALARM_TRIGGERED' | 'MANUAL_RECORD';
    modeConfidence: number;
    channelPredicted: string;
    channelConfidence: number;
    sessionTemplate: string;
    templateConfidence: number;
  };
  bilstmInferences: {
    inferredTimestamp: string;
    timestampConfidence: number;
    temporalSequenceRank: number;
    sequenceConfidence: number;
    interpolatedFromGap: boolean;
  };
  
  // ML Runtime & Telemetry
  runtimeEngine: 'ONNX Runtime (Air-Gapped)' | 'TorchScript (Local CPU)';
  featureVectorSummary: string;
  keyframesDetected: number;
  audioTrack: boolean;
  carvedMagic: string;
  tags: string[];
  attributionReasoning?: string;
}

export interface AiDetectionEvent {
  id: string;
  timestamp: string;
  normalizedTime: string;
  channelId: string;
  channelName: string;
  type: 'person' | 'vehicle' | 'object' | 'motion' | 'entry_exit' | 'face' | 'license_plate';
  label: string;
  confidence: number;
  bbox: { x: number; y: number; width: number; height: number };
  details: string;
  suspectId?: string;
  plateNumber?: string;
  faissReIdScore?: number; // FAISS cross-camera vector similarity score
  faissVectorId?: string;
  isolationForestFlag?: boolean;
  snapshotUrl?: string;
  flaggedCritical?: boolean;
}

export interface CorrelationStep {
  stepNumber: number;
  timeRaw: string;
  timeNormalized: string;
  channelId: string;
  channelName: string;
  action: string;
  actor: string;
  confidence: number;
  metadataConfidence: number;
  bilstmConfidence: number;
  faissCosineSimilarity: number;
  evidenceRef: string;
  deltaSeconds: number;
  description: string;
  zone: string;
}

export interface TamperAnomalyEvent {
  id: string;
  channelId: string;
  channelName: string;
  timestampNormalized: string;
  anomalyType: 'UNEXPECTED_FRAME_GAP' | 'BITRATE_SPIKE' | 'PTS_DTS_DISCONTINUITY' | 'METADATA_HEADER_MISMATCH';
  anomalyScore: number; // Isolation forest anomaly score (-1 to 1)
  severity: 'low' | 'medium' | 'high' | 'critical';
  details: string;
  isFlagged: boolean;
  evidenceChunkId: string;
}

export interface SystemLogEntry {
  id: string;
  timestampRaw: string;
  timestampNormalized: string;
  eventType: 'MOTION_ALARM' | 'VIDEO_LOSS' | 'RECORD_START' | 'USER_LOGIN' | 'TAMPER_ALERT' | 'HDD_SMART' | 'EXPORT_EVENT';
  channelId?: string;
  source: 'NVR_KERNEL' | 'ALARM_IN_01' | 'CAMERA_PIR' | 'WEB_INTERFACE' | 'HDD_CONTROLLER';
  message: string;
  severity: 'info' | 'warning' | 'alert' | 'critical';
  matchedVideoEventId?: string;
}

export interface CustodyBlock {
  blockIndex: number;
  timestamp: string;
  action: string;
  examiner: string;
  role: string;
  evidenceId: string;
  sourceMedium: string;
  targetMedium: string;
  prevHash: string;
  currentHash: string;
  chainedHash: string;
  integrityVerification: string;
  verificationStatus: 'VERIFIED' | 'PENDING' | 'INVALID';
  notes: string;
  cfttTestId: string;
}

export interface ForensicCertificateData {
  certificateId: string;
  actReference: 'Section 63(4) of Bharatiya Sakshya Adhiniyam, 2023 (BSA)';
  certifierName: string;
  designation: string;
  laboratory: string;
  caseRef: string;
  integrityAttestation: string;
  deviceType: string;
  acquisitionToolVersion: string;
  writeBlockerType: string;
  sha256HashChainRoot: string;
  totalCarvedChunks: number;
  remuxEngine: string;
  mlInferenceAttestation: string;
  dateGenerated: string;
  legalText: string;
}

export interface JobQueueMetrics {
  activeWorkers: number;
  broker: 'Redis 7.2 (Air-Gapped Local)' | 'Celery Queue';
  queuedJobs: number;
  completedJobs: number;
  throughputMbps: number;
  currentTaskName: string;
  luksEncryptionActive: boolean;
  storageBackend: 'S3-Compatible Object Storage (MinIO)' | 'PostgreSQL 16 (JSONB)';
}
