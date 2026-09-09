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

export type PipelineStage = 'identify' | 'acquire' | 'recover' | 'analyze' | 'report';

export type VendorType = 'hikvision' | 'dahua' | 'cpplus' | 'honeywell' | 'uniview';

export interface VendorProfile {
  id: VendorType;
  name: string;
  defaultModel: string;
  firmware: string;
  magicHeader: string;
  filesystemName: string;
  indexStructure: string;
  videoFormat: string;
  decoderEngine: string;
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
  status: 'In Progress' | 'Acquired' | 'Recovered' | 'Verified' | 'Report Generated';
  vendor: VendorType;
  model: string;
  firmware: string;
  channelsCount: number;
  storageSizeGb: number;
  sha256Hash: string;
  md5Hash: string;
  sha3Hash: string;
  writeBlockerActive: boolean;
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
  timeDriftSeconds: number; // Device clock offset from real world
  rawTimestampSample: string;
  normalizedTimestampSample: string;
  thumbnailColor: string;
  aiDetections: number;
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
  mlConfidence: number; // 0-100%
  keyframesDetected: number;
  audioTrack: boolean;
  carvedMagic: string;
  sha256Snippet: string;
  tags: string[];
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
  bbox: { x: number; y: number; width: number; height: number }; // normalized 0-100%
  details: string;
  suspectId?: string;
  plateNumber?: string;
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
  evidenceRef: string;
  deltaSeconds: number;
  description: string;
  zone: string;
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
  sha256: string;
  previousBlockHash: string;
  verificationStatus: 'VERIFIED' | 'PENDING' | 'INVALID';
  notes: string;
  cfttTestId: string;
}

export interface ForensicCertificateData {
  certificateId: string;
  actReference: 'Section 63 of Bharatiya Sakshya Adhiniyam, 2023 (BSA)' | 'Section 65B of Indian Evidence Act, 1872';
  certifierName: string;
  designation: string;
  laboratory: string;
  caseRef: string;
  deviceHash: string;
  hashAlgorithm: string;
  deviceSerial: string;
  acquisitionToolVersion: string;
  writeBlockerSerial: string;
  dateGenerated: string;
  legalText: string;
}
