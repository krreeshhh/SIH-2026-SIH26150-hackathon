import React, { useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Maximize2,
  Moon,
  Sun,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  Clock,
  Camera,
  ShieldCheck,
  AlertCircle,
  Car,
  User,
  Package,
  Activity,
  Maximize,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { CctvCanvasEngine } from '../../utils/canvasRenderer';
import { sound } from '../../utils/sound';

export const VideoAnalysisScreen: React.FC = () => {
  const {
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
    setActiveTab
  } = useForensic();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<CctvCanvasEngine>(new CctvCanvasEngine());

  // Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    engineRef.current.render({
      canvas,
      channel: selectedChannel,
      detections,
      currentTimeSeconds: videoTime,
      isPlaying,
      nightVision,
      showAiOverlay,
      zoomLevel,
      panX: 0,
      panY: 0,
      normalizedMode: normalizedClockMode
    });
  }, [
    selectedChannel,
    detections,
    videoTime,
    isPlaying,
    nightVision,
    showAiOverlay,
    zoomLevel,
    normalizedClockMode
  ]);

  const channelDetections = detections.filter((d) => d.channelId === selectedChannel.id);

  const handleStep = (delta: number) => {
    sound.playClick(1.1);
    setVideoTime(Math.max(0, Math.min(60, videoTime + delta)));
  };

  return (
    <div className="h-full flex flex-col bg-[#0A0D13] select-none overflow-hidden">
      {/* Top Controls Toolbar */}
      <div className="h-11 border-b border-[#232C3D] bg-[#0E121A] px-4 flex items-center justify-between z-10 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#0A84FF]" />
            <span className="font-bold text-white font-mono uppercase tracking-wide">
              {selectedChannel.name}
            </span>
          </div>
          <span className="text-[#8E9AA8] font-mono">•</span>
          <span className="text-xs text-[#A2B0C0] hidden md:inline font-mono">
            {selectedChannel.location}
          </span>
        </div>

        {/* View Mode & Enhancement Toggles */}
        <div className="flex items-center gap-2">
          {/* Night Vision Toggle */}
          <button
            onClick={() => {
              sound.playClick(1.2);
              setNightVision(!nightVision);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              nightVision
                ? 'bg-[#12241A] text-[#30D158] border border-[#30D158]/40 shadow-sm'
                : 'bg-[#161C26] text-[#8E9AA8] hover:text-white border border-[#2A3547]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>IR Night-Vision</span>
          </button>

          {/* AI Bounding Boxes Toggle */}
          <button
            onClick={() => {
              sound.playClick(1.2);
              setShowAiOverlay(!showAiOverlay);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              showAiOverlay
                ? 'bg-[#182333] text-[#64D2FF] border border-[#0A84FF]/40 shadow-sm'
                : 'bg-[#161C26] text-[#8E9AA8] hover:text-white border border-[#2A3547]'
            }`}
          >
            {showAiOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>AI Vision HUD</span>
          </button>

          {/* Clock Mode Toggle */}
          <button
            onClick={() => {
              sound.playClick(1.2);
              setNormalizedClockMode(!normalizedClockMode);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              normalizedClockMode
                ? 'bg-[#12241A] text-[#30D158] border border-[#30D158]/40'
                : 'bg-[#2A2012] text-[#FF9F0A] border border-[#FF9F0A]/40'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{normalizedClockMode ? 'Normalized Clock (Synced)' : 'DVR Raw Clock (Drift)'}</span>
          </button>
        </div>
      </div>

      {/* 3-Column Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Camera Channel List */}
        <div className="w-56 border-r border-[#232C3D] bg-[#0C0F16] flex flex-col justify-between overflow-y-auto">
          <div className="p-2 space-y-1">
            <div className="px-2 py-1.5 text-[10px] font-semibold text-[#8E9AA8] uppercase tracking-wider font-mono">
              Surveillance Feeds (16)
            </div>

            {channels.map((ch) => {
              const isSelected = selectedChannelId === ch.id;
              const isFlagged = ch.status === 'flagged';

              return (
                <button
                  key={ch.id}
                  onClick={() => setSelectedChannelId(ch.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all border ${
                    isSelected
                      ? 'bg-[#182333] border-[#0A84FF] text-white shadow-mac-glow font-semibold'
                      : 'bg-[#12161F] border-[#202736] text-[#A2B0C0] hover:text-white hover:border-[#384860]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="text-[11px] font-mono text-[#64D2FF] font-bold">{ch.id}</span>
                    <span className="text-xs truncate">{ch.name.replace(/^C\d+\s*/, '')}</span>
                  </div>

                  {isFlagged ? (
                    <span className="w-2 h-2 rounded-full bg-[#FF453A] animate-ping" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#30D158]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-3 border-t border-[#232C3D] bg-[#0A0D13]">
            <button
              onClick={() => setActiveTab('correlation')}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#18202C] hover:bg-[#202B3B] text-[#BF5AF2] text-xs font-semibold border border-[#BF5AF2]/30 transition-colors"
            >
              <span>Multi-Camera Timeline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center Column: 4K Video Canvas Viewer */}
        <div className="flex-1 flex flex-col bg-[#05070A] relative overflow-hidden">
          <div className="flex-1 flex items-center justify-center p-4 relative">
            <div className="w-full h-full max-w-5xl max-h-[580px] rounded-xl overflow-hidden shadow-2xl border border-[#2D3A50] relative bg-black flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full object-contain"
              />

              {/* PTZ Zoom Overlay badge */}
              {zoomLevel > 1 && (
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-black/80 text-[#64D2FF] font-mono text-xs border border-white/10 backdrop-blur-md">
                  DIGITAL ZOOM: {zoomLevel.toFixed(1)}x
                </div>
              )}
            </div>
          </div>

          {/* Bottom Scrubbing Bar & Playback Controls */}
          <div className="h-20 border-t border-[#232C3D] bg-[#0E121A] px-6 flex flex-col justify-center gap-2">
            {/* Scrubber Progress Track */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-[#8E9AA8] w-12">
                00:{Math.floor(videoTime).toString().padStart(2, '0')}.{Math.floor((videoTime % 1) * 10)}
              </span>

              <div
                className="flex-1 h-2 rounded-full bg-[#1C2433] relative cursor-pointer group"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const ratio = clickX / rect.width;
                  setVideoTime(ratio * 60);
                }}
              >
                {/* Event bookmarks along timeline */}
                <div className="absolute top-0 bottom-0 left-[18%] w-1.5 bg-[#FF9F0A] rounded-full" title="10:31:12 Suspect Entry" />
                <div className="absolute top-0 bottom-0 left-[45%] w-1.5 bg-[#FF453A] rounded-full" title="10:32:05 Vault Access" />
                <div className="absolute top-0 bottom-0 left-[75%] w-1.5 bg-[#30D158] rounded-full" title="10:33:17 Getaway Vehicle" />

                <div
                  className="h-full bg-gradient-to-r from-[#0A84FF] to-[#64D2FF] rounded-full relative"
                  style={{ width: `${(videoTime / 60) * 100}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md border-2 border-[#0A84FF] group-hover:scale-125 transition-transform" />
                </div>
              </div>

              <span className="text-[11px] font-mono text-[#8E9AA8] w-12 text-right">01:00.0</span>
            </div>

            {/* Playback Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleStep(-1)}
                  className="p-1.5 rounded hover:bg-[#1C2330] text-[#8E9AA8] hover:text-white transition-colors"
                  title="Previous Frame"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    sound.playClick(1.1);
                    setIsPlaying(!isPlaying);
                  }}
                  className="px-4 py-1.5 rounded-lg bg-gradient-to-b from-[#0A84FF] to-[#0066CC] hover:from-[#1E8FFF] text-white flex items-center gap-1.5 text-xs font-semibold shadow-mac-bevel transition-all"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  onClick={() => handleStep(1)}
                  className="p-1.5 rounded hover:bg-[#1C2330] text-[#8E9AA8] hover:text-white transition-colors"
                  title="Next Frame"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                {/* Speed selector */}
                <div className="flex items-center gap-1 ml-3 text-[11px] font-mono text-[#8E9AA8]">
                  {[0.5, 1, 2, 4].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2 py-0.5 rounded ${
                        playbackSpeed === spd ? 'bg-[#232D3F] text-[#64D2FF] font-bold' : 'hover:text-white'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Zoom controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomLevel(Math.max(1, zoomLevel - 0.5))}
                  className="p-1.5 rounded hover:bg-[#1C2330] text-[#8E9AA8] hover:text-white transition-colors"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-white">{zoomLevel.toFixed(1)}x</span>
                <button
                  onClick={() => setZoomLevel(Math.min(4, zoomLevel + 0.5))}
                  className="p-1.5 rounded hover:bg-[#1C2330] text-[#8E9AA8] hover:text-white transition-colors"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Analysis & Forensic Metadata Panel */}
        <div className="w-80 border-l border-[#232C3D] bg-[#0C0F16] flex flex-col justify-between overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#232C3D] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#0A84FF]" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  AI Vision Analytics
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#30D158] bg-[#12241A] px-1.5 py-0.5 rounded">
                7 Detections
              </span>
            </div>

            {/* AI Event List */}
            <div className="space-y-2">
              <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">
                Correlated Event Triggers
              </span>

              {detections.map((evt) => {
                const isSelected = selectedDetection?.id === evt.id;
                let Icon = Activity;
                if (evt.type === 'person') Icon = User;
                if (evt.type === 'vehicle' || evt.type === 'license_plate') Icon = Car;
                if (evt.type === 'object') Icon = Package;

                return (
                  <div
                    key={evt.id}
                    onClick={() => {
                      sound.playAiPing();
                      setSelectedDetection(evt);
                      setSelectedChannelId(evt.channelId);
                    }}
                    className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#182333] border-[#0A84FF] shadow-mac-glow'
                        : 'bg-[#12161F] border-[#202736] hover:border-[#384860]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 text-[#64D2FF]" />
                        <span className="text-xs font-bold text-white truncate max-w-[140px]">
                          {evt.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#30D158] font-bold">
                        {evt.confidence.toFixed(1)}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-[#8E9AA8] font-mono mt-1.5">
                      <span>{evt.normalizedTime} IST</span>
                      <span className="text-[#64D2FF]">[{evt.channelId}]</span>
                    </div>

                    {isSelected && (
                      <p className="text-[11px] text-[#A2B0C0] mt-2 pt-1.5 border-t border-white/5 leading-tight">
                        {evt.details}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Technical Stream Telemetry */}
          <div className="p-4 border-t border-[#232C3D] bg-[#0A0D13] space-y-2">
            <span className="text-[10px] text-[#8E9AA8] uppercase font-mono block">Video Bitstream Parameters</span>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
              <div className="p-1.5 rounded bg-[#12161F] border border-white/5">
                <span className="text-[#8E9AA8] block text-[9px]">RESOLUTION</span>
                <span className="text-white">{selectedChannel.resolution.split(' ')[0]}</span>
              </div>
              <div className="p-1.5 rounded bg-[#12161F] border border-white/5">
                <span className="text-[#8E9AA8] block text-[9px]">CODEC PROFILE</span>
                <span className="text-[#30D158]">{selectedChannel.codec}</span>
              </div>
              <div className="p-1.5 rounded bg-[#12161F] border border-white/5">
                <span className="text-[#8E9AA8] block text-[9px]">BITRATE</span>
                <span className="text-white">{selectedChannel.bitrate}</span>
              </div>
              <div className="p-1.5 rounded bg-[#12161F] border border-white/5">
                <span className="text-[#8E9AA8] block text-[9px]">DRIFT OFFSET</span>
                <span className="text-[#FF9F0A]">{selectedChannel.timeDriftSeconds}s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
