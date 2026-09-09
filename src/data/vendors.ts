import { VendorProfile, VendorType } from '../types/forensics';

export const VENDOR_PROFILES: Record<VendorType, VendorProfile> = {
  hikvision: {
    id: 'hikvision',
    name: 'Hikvision Digital Technology',
    defaultModel: 'DS-7616NI-I2/16P Series NVR',
    firmware: 'V5.1.2_Build240118',
    magicHeader: '48 49 4B 56 49 53 49 4F 4E 20 53 54 52 45 41 4D (HIKVISION STREAM)',
    filesystemName: 'HIKFAT-SurveillanceFS v4.2',
    indexStructure: 'Proprietary B-Tree Extent Table (Index LBA 0x00002000)',
    videoFormat: 'Hikvision Proprietary Encapsulated (.HKV / .MP4 RAW)',
    decoderEngine: 'Adaptive HIK-HKV Hardware Pipeline v3.8.4',
    signatureMatchScore: 99.8,
    sectorSize: 4096,
    clusterSize: '2048 KB (Surveillance Block)',
    supportedCodecs: ['H.265+ (Hikvision Pro)', 'H.264 High Profile', 'MPEG-4 AAC-LC']
  },
  dahua: {
    id: 'dahua',
    name: 'Dahua Technology',
    defaultModel: 'NVR5216-16P-4KS2E',
    firmware: 'DH_NVR5XXX-4KS2_Eng_V4.002.0000000.1',
    magicHeader: '44 48 41 56 01 00 00 00 20 20 44 48 46 53 5F 32 (DHAV....  DHFS_2)',
    filesystemName: 'DHFS (Dahua File System) v2.4',
    indexStructure: 'DHFS Dual-Ring Log Buffer + Cluster Index Chunk',
    videoFormat: 'Dahua Stream Container (.DAV)',
    decoderEngine: 'DHAV-DirectDecode Bitstream Engine v2.1',
    signatureMatchScore: 99.2,
    sectorSize: 4096,
    clusterSize: '4096 KB (DHFS Extent)',
    supportedCodecs: ['Smart H.265+', 'H.264', 'G.711a Audio']
  },
  cpplus: {
    id: 'cpplus',
    name: 'CP PLUS International',
    defaultModel: 'CP-UNR-416T2-V2 Cosmic',
    firmware: 'CP_V3.800.0000001.0.R',
    magicHeader: '43 50 46 53 5F 43 4F 53 4D 49 43 5F 56 32 00 00 (CPFS_COSMIC_V2..)',
    filesystemName: 'CPFS-Surveillance Engine v2.1',
    indexStructure: 'Sector Directory Table with Checksum Block',
    videoFormat: 'CP Plus Proprietary Stream (.CPV / .DAV)',
    decoderEngine: 'CP-Cosmic Forensic Demuxer v4.0',
    signatureMatchScore: 98.6,
    sectorSize: 4096,
    clusterSize: '2048 KB (Block Slice)',
    supportedCodecs: ['H.265', 'H.264', 'PCM Audio']
  },
  honeywell: {
    id: 'honeywell',
    name: 'Honeywell Commercial Security',
    defaultModel: 'MAXPRO NVR XE 16-Channel',
    firmware: 'HNW_MP_R650_104B',
    magicHeader: '48 4F 4E 45 59 57 45 4C 4C 5F 4D 50 46 53 30 31 (HONEYWELL_MPFS01)',
    filesystemName: 'MAXPRO-FS Forensic Ring v3.1',
    indexStructure: 'Honeywell Extent Index Cluster 0x00080000',
    videoFormat: 'Honeywell Protected Surveillance Stream (.HVS)',
    decoderEngine: 'Honeywell MP-Forensic Transcoder v3.1',
    signatureMatchScore: 99.4,
    sectorSize: 4096,
    clusterSize: '1024 KB',
    supportedCodecs: ['H.265', 'H.264 Pro', 'ADPCM Audio']
  },
  uniview: {
    id: 'uniview',
    name: 'Uniview (UNV) Technologies',
    defaultModel: 'NVR302-16E2-P16',
    firmware: 'UNV_B3813P25_202401',
    magicHeader: '55 4E 56 5F 53 54 52 45 41 4D 5F 56 31 00 00 00 (UNV_STREAM_V1...)',
    filesystemName: 'UNV-SuperStore FS v2.0',
    indexStructure: 'Dual Root Allocation Master Index',
    videoFormat: 'UNV Proprietary Video Container (.TS / .UNV)',
    decoderEngine: 'UNV-Ultra265 Forensic Demuxer v2.2',
    signatureMatchScore: 97.9,
    sectorSize: 4096,
    clusterSize: '2048 KB',
    supportedCodecs: ['Ultra 265', 'H.264', 'G.711u']
  }
};
