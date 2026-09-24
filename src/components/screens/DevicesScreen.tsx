import React, { useState } from 'react';
import {
  Cpu,
  RefreshCw,
  CheckCircle2,
  Terminal,
  Zap,
  ArrowRight,
  ArrowLeft,
  Layers,
  FileSearch,
  Binary,
  Radio,
  Sliders,
  ShieldCheck,
  SplitSquareVertical,
  Film,
  Video,
  Play,
  FileCode,
  HardDrive,
  Code
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const DevicesScreen: React.FC = () => {
  const {
    caseDetails,
    openHexViewer,
    setActiveTab
  } = useForensic();

  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(100);
  const [selectedFormatTrack, setSelectedFormatTrack] = useState<'h265' | 'h264' | 'demux32' | 'ffmpeg'>('ffmpeg');

  const handleMagicScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    sound.playClick(1.2);

    let p = 0;
    const interval = setInterval(() => {
      p += 25;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setIsScanning(false);
        sound.playVerified();
      } else {
        sound.playScanTick();
      }
      setScanProgress(p);
    }, 150);
  };

  const detectedVendors = [
    { magic: '0x44 0x48 0x41 0x56', name: 'DHAV Container (Dahua)', status: 'MATCHED (PRIMARY)', parser: 'dhav_bitstream_demuxer' },
    { magic: '0x48 0x4B 0x46 0x53', name: 'HKFS Volume (Hikvision)', status: 'STANDBY', parser: 'hikfat_extent_parser' },
    { magic: '0x43 0x50 0x46 0x53', name: 'CPFS Stream (CP Plus)', status: 'STANDBY', parser: 'cpfs_chunk_demuxer' },
    { magic: '0x4D 0x58 0x50 0x52', name: 'MAXPRO Chunk (Honeywell)', status: 'STANDBY', parser: 'maxpro_stream_parser' },
    { magic: '0x55 0x4E 0x56 0x53', name: 'SuperStore (Uniview)', status: 'STANDBY', parser: 'uniview_ubfs_parser' }
  ];

  const interleavedChannels = [
    { ch: 'CH 01', marker: '0x01', codec: 'H.265 / HEVC', res: '3840x2160', fps: 25, bitrate: '8192 kbps', packets: '48,210 NALUs', status: 'Demuxed' },
    { ch: 'CH 02', marker: '0x02', codec: 'H.264 / AVC', res: '2560x1440', fps: 30, bitrate: '6144 kbps', packets: '52,140 NALUs', status: 'Demuxed' },
    { ch: 'CH 03', marker: '0x03', codec: 'H.265 / HEVC', res: '3840x2160', fps: 25, bitrate: '8192 kbps', packets: '41,800 NALUs', status: 'Demuxed' },
    { ch: 'CH 04', marker: '0x04', codec: 'H.265 / HEVC', res: '3840x2160', fps: 30, bitrate: '8192 kbps', packets: '64,190 NALUs', status: 'Demuxed (Flagged)' },
    { ch: 'CH 05', marker: '0x05', codec: 'H.265 / HEVC', res: '3840x2160', fps: 30, bitrate: '10240 kbps', packets: '88,400 NALUs', status: 'Demuxed (Flagged)' },
    { ch: 'CH 06', marker: '0x06', codec: 'H.264 / AVC', res: '1920x1080', fps: 25, bitrate: '4096 kbps', packets: '31,200 NALUs', status: 'Demuxed' },
    { ch: 'CH 07', marker: '0x07', codec: 'H.265 / HEVC', res: '3840x2160', fps: 30, bitrate: '8192 kbps', packets: '59,320 NALUs', status: 'Demuxed (ANPR)' },
    { ch: 'CH 08', marker: '0x08', codec: 'H.265 / HEVC', res: '2560x1440', fps: 25, bitrate: '6144 kbps', packets: '29,400 NALUs', status: 'Demuxed' }
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] uppercase">
            <span>Stage 02 of 10</span>
            <span>•</span>
            <span className="text-[#0071E3]">Brand Detection & Lossless Video Remux</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#0F172A] tracking-tight mt-1">
            Brand Detection, Stream Demuxing & Lossless Remux
          </h1>
          <p className="text-xs text-[#475569] mt-1 max-w-3xl leading-relaxed">
            The raw disk image is scanned for magic bytes to recognize the DVR brand (Dahua, Hikvision, CP Plus, etc.) automatically. Interleaved video streams are separated into up to 32 camera channels and repackaged into standard MP4 videos with zero quality loss and zero re-encoding.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleMagicScan}
            disabled={isScanning}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? `Scanning Signatures (${scanProgress}%)...` : 'Scan Brand Signatures'}</span>
          </button>
        </div>
      </div>

      {/* Top 4 Pipeline Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="mac-panel p-4 rounded-xl space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono text-[#0071E3] font-bold">
            <Radio className="w-4 h-4" />
            <span>1. Auto Brand Detection</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            Scans raw disk bytes for brand signatures (<code className="text-[#0071E3] bg-[#EBF5FF] px-1 py-0.2 rounded font-mono text-[10px]">0x44 0x48 0x41 0x56</code> DHAV), auto-selecting the right format decoder without guesswork.
          </p>
          <div className="pt-2 border-t border-[#E2E8F0] text-[10px] font-mono text-[#16A34A] font-semibold">
            Status: DHAV Decoder Active
          </div>
        </div>

        <div className="mac-panel p-4 rounded-xl space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono text-[#16A34A] font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>2. Dual-Signature Carving</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            Checks both <strong>Header (Start) AND Footer (End)</strong> signatures to confirm every recovered video chunk is intact and physically complete.
          </p>
          <div className="pt-2 border-t border-[#E2E8F0] text-[10px] font-mono text-[#16A34A] font-semibold">
            Dual-Sig: 247 Chunks Verified
          </div>
        </div>

        <div className="mac-panel p-4 rounded-xl space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono text-[#7C3AED] font-bold">
            <SplitSquareVertical className="w-4 h-4" />
            <span>3. 32-Camera Demuxing</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            Decodes channel markers (<code className="text-[#7C3AED] bg-[#F5F3FF] px-1 py-0.2 rounded font-mono text-[10px]">0x01..0x20</code>) in mixed streams, splitting them into clean, separate camera feeds.
          </p>
          <div className="pt-2 border-t border-[#E2E8F0] text-[10px] font-mono text-[#7C3AED] font-semibold">
            Demux: 16 Active Channels Split
          </div>
        </div>

        <div className="mac-panel p-4 rounded-xl space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono text-[#D97706] font-bold">
            <Film className="w-4 h-4" />
            <span>4. Lossless MP4 Remux</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            Repackages raw video streams into standard playable MP4 files (<code className="text-[#D97706] bg-[#FEF3C7] px-1 py-0.2 rounded font-mono text-[10px]">-c:v copy</code>) with 0% quality loss and zero re-encoding.
          </p>
          <div className="pt-2 border-t border-[#E2E8F0] text-[10px] font-mono text-[#16A34A] font-semibold">
            Evidence Invariant: 0 Bytes Re-encoded
          </div>
        </div>
      </div>

      {/* Main Grid: Automated Parser & FFmpeg Bitstream Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 6 Cols: Automated Magic Byte Scanner & Parser Table */}
        <div className="lg:col-span-6 mac-panel p-5 rounded-xl space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                Automated Brand Header Scanner
              </h2>
            </div>
            <span className="text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded font-bold">
              SCAN ACTIVE (dc3dd / E01)
            </span>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            The carving core automatically identifies vendor disk signatures from the raw storage image, eliminating human error in format selection:
          </p>

          <div className="space-y-2">
            {detectedVendors.map((v, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border transition-all text-xs ${
                  idx === 0
                    ? 'bg-[#EBF5FF] border-[#0071E3] shadow-xs'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#0F172A]">{v.magic}</span>
                    <span className="font-semibold text-[#334155]">{v.name}</span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                    idx === 0 ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}>
                    {v.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono mt-1.5 pt-1 border-t border-black/5 text-[#64748B]">
                  <span>Invoked Decoder: <code className="text-[#0071E3] font-semibold">{v.parser}</code></span>
                  <span>{idx === 0 ? 'Confidence: 99.8%' : 'Standby'}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <button
              onClick={() => openHexViewer('Dahua DHAV Master Header (0x00000000)', 0, undefined, '0x44 0x48 0x41 0x56 0xFD (DHAV Header Magic)', '0x64 0x68 0x61 0x76 0xFF (DHAV Tail Checksum)')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-white hover:bg-[#F8FAFC] text-[#0071E3] font-mono text-xs border border-[#CBD5E1] transition-colors shadow-xs cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Inspect Raw Brand Header in Hex</span>
            </button>
          </div>
        </div>

        {/* Right 6 Cols: FFmpeg Lossless Remux Engine */}
        <div className="lg:col-span-6 mac-panel p-5 rounded-xl space-y-4 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-[#16A34A]" />
                <h2 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  Lossless Video Remux Terminal (FFmpeg)
                </h2>
              </div>
              <span className="text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded font-bold">
                -c:v copy (0% QUALITY LOSS)
              </span>
            </div>

            {/* Simulated FFmpeg Terminal Block */}
            <div className="p-3.5 rounded-lg bg-[#0F172A] text-white font-mono text-xs space-y-2 overflow-x-auto shadow-inner">
              <div className="flex items-center justify-between text-[#94A3B8] text-[10px] border-b border-[#334155] pb-1">
                <span>FFmpeg Lossless Stream Engine (Air-Gapped)</span>
                <span className="text-[#4ADE80]">STREAM COPY MODE</span>
              </div>

              <div className="text-[#38BDF8] text-[11px] leading-relaxed">
                $ ffmpeg -y -f dhav -i raw_carved_chunk_042.bin \<br />
                &nbsp;&nbsp;-map 0:v:0 -c:v copy \<br />
                &nbsp;&nbsp;-map 0:a:0? -c:a copy \<br />
                &nbsp;&nbsp;-movflags +faststart \<br />
                &nbsp;&nbsp;evidence_vault/remuxed_ch04.mp4
              </div>

              <div className="text-[#94A3B8] text-[10px] space-y-0.5 pt-1 border-t border-[#334155]">
                <div>Input #0, dhav from 'raw_carved_chunk_042.bin':</div>
                <div>&nbsp;&nbsp;Stream #0:0: Video: hevc (Main), 3840x2160, 30 fps, 8192 kbps</div>
                <div>&nbsp;&nbsp;Stream #0:1: Audio: pcm_alaw, 8000 Hz, mono, 64 kbps</div>
                <div className="text-[#4ADE80]">Output #0, mp4 to 'remuxed_ch04.mp4':</div>
                <div className="text-[#4ADE80]">&nbsp;&nbsp;Stream copy (video: 0 frames re-encoded, original quality 100% preserved)</div>
                <div className="text-[#FBBF24]">SHA-256 Hash Chained: 9f86d081884c7d659a2feaa0c55ad015a3bf...</div>
              </div>
            </div>

            {/* Video Format & Bitstream Specs */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                <span className="text-[10px] font-mono text-[#64748B] block">VIDEO CODEC</span>
                <span className="font-bold text-[#0F172A] font-mono block">H.265 / HEVC Main</span>
                <span className="text-[10px] text-[#64748B]">SPS/PPS Headers Intact</span>
              </div>

              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] space-y-0.5">
                <span className="text-[10px] font-mono text-[#64748B] block">PLAYABLE CONTAINER</span>
                <span className="font-bold text-[#16A34A] font-mono block">Standard MP4 Video</span>
                <span className="text-[10px] text-[#16A34A]">Original Bitstream Preserved</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E2E8F0]">
            <button
              onClick={() => setActiveTab('recovery')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
            >
              <span>Proceed to AI Timestamp Recovery (Stage 03)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 32-Channel Interleaved Demultiplexer Live Stream Grid */}
      <div className="mac-panel p-5 rounded-xl space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <SplitSquareVertical className="w-4 h-4 text-[#7C3AED]" />
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              Separated Camera Channel Feeds (Up to 32 Cameras)
            </h3>
          </div>
          <span className="text-xs font-mono text-[#7C3AED] bg-[#F5F3FF] px-2 py-0.5 rounded font-semibold">
            Embedded Channel Markers Decoded
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {interleavedChannels.map((c, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 text-xs font-mono"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#0071E3]">{c.ch}</span>
                <span className="text-[10px] text-[#64748B] bg-white px-1.5 py-0.2 rounded border border-[#E2E8F0]">
                  Tag: {c.marker}
                </span>
              </div>
              <div className="text-[11px] text-[#0F172A] font-semibold">{c.codec} · {c.res}</div>
              <div className="flex justify-between text-[10px] text-[#64748B]">
                <span>{c.fps} FPS · {c.bitrate}</span>
                <span className="text-[#16A34A]">{c.status}</span>
              </div>
              <div className="text-[10px] text-[#94A3B8] pt-1 border-t border-[#E2E8F0] truncate">
                {c.packets}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* End-to-End Pipeline Step Navigation Footer */}
      <div className="mac-panel p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <button
          onClick={() => setActiveTab('acquisition')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#CBD5E1] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Stage 01: Drive Ingestion & Queue</span>
        </button>

        <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-2">
          <span>Stage 02 of 10</span>
          <span>•</span>
          <span className="text-[#16A34A] font-bold">Lossless Video Remux Complete (0 Re-encoded)</span>
        </div>

        <button
          onClick={() => setActiveTab('recovery')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <span>Next: Stage 03 (AI Timestamp Recovery)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
