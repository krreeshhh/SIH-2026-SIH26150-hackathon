import React, { useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Moon,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  Clock,
  Camera,
  Car,
  User,
  Package,
  Activity,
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

  const handleStep = (delta: number) => {
    sound.playClick(1.1);
    setVideoTime(Math.max(0, Math.min(60, videoTime + delta)));
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] select-none overflow-hidden">
      {/* Top Controls Toolbar */}
      <div className="h-11 border-b border-[#E2E8F0] bg-white px-4 flex items-center justify-between z-10 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#0071E3]" />
            <span className="font-bold text-[#0F172A] font-mono uppercase">
              {selectedChannel.name}
            </span>
          </div>
          <span className="text-[#CBD5E1] font-mono">•</span>
          <span className="text-xs text-[#64748B] hidden md:inline font-mono">
            {selectedChannel.location}
          </span>
        </div>

        {/* View Mode & Enhancement Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sound.playClick(1.2);
              setNightVision(!nightVision);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              nightVision
                ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]'
                : 'bg-white text-[#64748B] hover:text-[#0F172A] border border-[#CBD5E1]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>IR Night-Vision</span>
          </button>

          <button
            onClick={() => {
              sound.playClick(1.2);
              setShowAiOverlay(!showAiOverlay);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              showAiOverlay
                ? 'bg-[#EBF5FF] text-[#0071E3] border border-[#93C5FD]'
                : 'bg-white text-[#64748B] hover:text-[#0F172A] border border-[#CBD5E1]'
            }`}
          >
            {showAiOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>AI HUD</span>
          </button>

          <button
            onClick={() => {
              sound.playClick(1.2);
              setNormalizedClockMode(!normalizedClockMode);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              normalizedClockMode
                ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]'
                : 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{normalizedClockMode ? 'Normalized (Synced)' : 'Raw Clock (Drift)'}</span>
          </button>
        </div>
      </div>

      {/* 3-Column Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Camera Channel List */}
        <div className="w-52 border-r border-[#E2E8F0] bg-white flex flex-col justify-between overflow-y-auto">
          <div className="p-2 space-y-0.5">
            <div className="px-2 py-1 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider font-mono">
              Channels (16)
            </div>

            {channels.map((ch) => {
              const isSelected = selectedChannelId === ch.id;
              const isFlagged = ch.status === 'flagged';

              return (
                <button
                  key={ch.id}
                  onClick={() => setSelectedChannelId(ch.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-md text-left transition-all border ${
                    isSelected
                      ? 'bg-[#EBF5FF] border-[#0071E3] text-[#0071E3] font-semibold shadow-xs'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="text-[11px] font-mono text-[#0071E3] font-bold">{ch.id}</span>
                    <span className="text-xs truncate text-[#0F172A]">{ch.name.replace(/^C\d+\s*/, '')}</span>
                  </div>

                  {isFlagged ? (
                    <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <button
              onClick={() => setActiveTab('correlation')}
              className="w-full flex items-center justify-center gap-1 py-1.5 rounded-md bg-white hover:bg-[#F8FAFC] text-[#7C3AED] text-xs font-semibold border border-[#CBD5E1] transition-colors shadow-xs"
            >
              <span>Multi-Cam Timeline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center Column: 4K Video Canvas Viewer */}
        <div className="flex-1 flex flex-col bg-[#0F172A] relative overflow-hidden">
          <div className="flex-1 flex items-center justify-center p-4 relative">
            <div className="w-full h-full max-w-5xl max-h-[560px] rounded-xl overflow-hidden shadow-lg border border-[#334155] relative bg-black flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full object-contain"
              />

              {zoomLevel > 1 && (
                <div className="absolute top-4 left-4 px-2 py-0.5 rounded bg-black/75 text-white font-mono text-xs backdrop-blur-md">
                  ZOOM: {zoomLevel.toFixed(1)}x
                </div>
              )}
            </div>
          </div>

          {/* Bottom Scrubbing Bar & Playback Controls */}
          <div className="h-16 border-t border-[#334155] bg-[#1E293B] px-6 flex flex-col justify-center gap-1.5 text-white">
            {/* Scrubber */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-[#94A3B8] w-12">
                00:{Math.floor(videoTime).toString().padStart(2, '0')}.{Math.floor((videoTime % 1) * 10)}
              </span>

              <div
                className="flex-1 h-1.5 rounded-full bg-[#334155] relative cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const ratio = clickX / rect.width;
                  setVideoTime(ratio * 60);
                }}
              >
                <div
                  className="h-full bg-[#0071E3] rounded-full relative"
                  style={{ width: `${(videoTime / 60) * 100}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-sm" />
                </div>
              </div>

              <span className="text-[11px] font-mono text-[#94A3B8] w-12 text-right">01:00.0</span>
            </div>

            {/* Playback Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button onClick={() => handleStep(-1)} className="p-1 rounded hover:bg-white/10 text-[#94A3B8] hover:text-white">
                  <SkipBack className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    sound.playClick(1.1);
                    setIsPlaying(!isPlaying);
                  }}
                  className="px-3 py-1 rounded bg-[#0071E3] hover:bg-[#0066CC] text-white flex items-center gap-1 text-xs font-semibold"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button onClick={() => handleStep(1)} className="p-1 rounded hover:bg-white/10 text-[#94A3B8] hover:text-white">
                  <SkipForward className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1 ml-2 text-[10px] font-mono text-[#94A3B8]">
                  {[0.5, 1, 2, 4].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-1.5 py-0.2 rounded ${playbackSpeed === spd ? 'bg-white/20 text-white font-bold' : 'hover:text-white'}`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Zoom */}
              <div className="flex items-center gap-1.5">
                <button onClick={() => setZoomLevel(Math.max(1, zoomLevel - 0.5))} className="p-1 rounded hover:bg-white/10 text-[#94A3B8]">
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono text-white">{zoomLevel.toFixed(1)}x</span>
                <button onClick={() => setZoomLevel(Math.min(4, zoomLevel + 0.5))} className="p-1 rounded hover:bg-white/10 text-[#94A3B8]">
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Analysis & Forensic Metadata Panel */}
        <div className="w-72 border-l border-[#E2E8F0] bg-white flex flex-col justify-between overflow-y-auto">
          <div className="p-3.5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#0071E3]" />
                <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  AI Vision Analytics
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.2 rounded font-medium">
                7 Events
              </span>
            </div>

            <div className="space-y-1.5">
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
                    className={`p-2 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#EBF5FF] border-[#0071E3] shadow-xs'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 text-[#0071E3]" />
                        <span className="text-xs font-bold text-[#0F172A] truncate max-w-[130px]">
                          {evt.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#16A34A] font-bold">
                        {evt.confidence.toFixed(1)}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-[#64748B] font-mono mt-1">
                      <span>{evt.normalizedTime} IST</span>
                      <span className="text-[#0071E3]">[{evt.channelId}]</span>
                    </div>

                    {isSelected && (
                      <p className="text-[11px] text-[#475569] mt-1.5 pt-1 border-t border-[#E2E8F0] leading-tight">
                        {evt.details}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-1.5">
            <span className="text-[10px] text-[#64748B] uppercase font-mono block">Stream Telemetry</span>
            <div className="grid grid-cols-2 gap-1 text-[11px] font-mono">
              <div className="p-1 rounded bg-white border border-[#E2E8F0]">
                <span className="text-[#64748B] block text-[9px]">RES</span>
                <span className="text-[#0F172A]">{selectedChannel.resolution.split(' ')[0]}</span>
              </div>
              <div className="p-1 rounded bg-white border border-[#E2E8F0]">
                <span className="text-[#64748B] block text-[9px]">CODEC</span>
                <span className="text-[#16A34A]">{selectedChannel.codec}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
