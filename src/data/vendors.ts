import { VendorProfile, VendorType } from '../types/forensics';

export const VENDOR_PROFILES: Record<VendorType, VendorProfile> = {
  hikvision: {
    id: 'hikvision',
    name: 'Hikvision Digital Technology',
    deviceType: 'Surveillance Network Video Recorder',
    firmware: 'Proprietary Surveillance OS',
    signatureName: 'Hikvision Surveillance Stream Signature',
    filesystemName: 'HIKFAT Surveillance Filesystem',
    indexStructure: 'Proprietary Index Table Structure',
    videoFormat: 'Hikvision Proprietary Stream Container',
    decoderEngine: 'Adaptive Hardware Demux Pipeline',
    signatureMatchScore: 99.8,
    sectorSize: 4096,
    clusterSize: 'Surveillance Block Extent',
    supportedCodecs: ['High-Efficiency Video Coding', 'Standard Video Profile', 'Surveillance Audio']
  },
  dahua: {
    id: 'dahua',
    name: 'Dahua Technology',
    deviceType: 'Surveillance Network Video Recorder',
    firmware: 'Proprietary Surveillance OS',
    signatureName: 'Dahua Surveillance Stream Signature',
    filesystemName: 'DHFS Surveillance Filesystem',
    indexStructure: 'Dual-Ring Log Index Buffer',
    videoFormat: 'Dahua Stream Container',
    decoderEngine: 'Direct-Decode Bitstream Engine',
    signatureMatchScore: 99.2,
    sectorSize: 4096,
    clusterSize: 'Surveillance Block Extent',
    supportedCodecs: ['Smart Video Coding', 'Standard Video Profile', 'Surveillance Audio']
  },
  cpplus: {
    id: 'cpplus',
    name: 'CP PLUS International',
    deviceType: 'Surveillance Network Video Recorder',
    firmware: 'Proprietary Surveillance OS',
    signatureName: 'CP Plus Surveillance Stream Signature',
    filesystemName: 'CPFS Surveillance Filesystem',
    indexStructure: 'Sector Directory Table with Checksum Block',
    videoFormat: 'CP Plus Proprietary Stream',
    decoderEngine: 'Cosmic Forensic Demuxer',
    signatureMatchScore: 98.6,
    sectorSize: 4096,
    clusterSize: 'Surveillance Block Extent',
    supportedCodecs: ['High-Efficiency Video Coding', 'Standard Video Profile', 'Surveillance Audio']
  },
  honeywell: {
    id: 'honeywell',
    name: 'Honeywell Commercial Security',
    deviceType: 'Enterprise Surveillance Recorder',
    firmware: 'Proprietary Surveillance OS',
    signatureName: 'Honeywell Surveillance Stream Signature',
    filesystemName: 'MAXPRO Surveillance Filesystem',
    indexStructure: 'Extent Index Cluster Structure',
    videoFormat: 'Honeywell Protected Surveillance Stream',
    decoderEngine: 'Forensic Transcoder Engine',
    signatureMatchScore: 99.4,
    sectorSize: 4096,
    clusterSize: 'Surveillance Block Extent',
    supportedCodecs: ['High-Efficiency Video Coding', 'Standard Video Profile', 'Surveillance Audio']
  },
  uniview: {
    id: 'uniview',
    name: 'Uniview Technologies',
    deviceType: 'Surveillance Network Video Recorder',
    firmware: 'Proprietary Surveillance OS',
    signatureName: 'Uniview Surveillance Stream Signature',
    filesystemName: 'SuperStore Surveillance Filesystem',
    indexStructure: 'Dual Root Allocation Master Index',
    videoFormat: 'Uniview Proprietary Video Container',
    decoderEngine: 'Forensic Demuxer Engine',
    signatureMatchScore: 97.9,
    sectorSize: 4096,
    clusterSize: 'Surveillance Block Extent',
    supportedCodecs: ['Ultra Video Coding', 'Standard Video Profile', 'Surveillance Audio']
  }
};
