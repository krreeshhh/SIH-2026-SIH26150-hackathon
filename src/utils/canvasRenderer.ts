import { CameraChannel, AiDetectionEvent } from '../types/forensics';

export interface RenderCctvOptions {
  canvas: HTMLCanvasElement;
  channel: CameraChannel;
  detections: AiDetectionEvent[];
  currentTimeSeconds: number;
  isPlaying: boolean;
  nightVision: boolean;
  showAiOverlay: boolean;
  zoomLevel: number;
  panX: number;
  panY: number;
  normalizedMode: boolean;
}

export class CctvCanvasEngine {
  public render(opts: RenderCctvOptions) {
    const {
      canvas,
      channel,
      detections,
      currentTimeSeconds,
      nightVision,
      showAiOverlay,
      zoomLevel,
      panX,
      panY,
      normalizedMode
    } = opts;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.save();
    ctx.clearRect(0, 0, width, height);

    // Zoom and pan transform
    ctx.translate(width / 2 + panX, height / 2 + panY);
    ctx.scale(zoomLevel, zoomLevel);
    ctx.translate(-width / 2, -height / 2);

    // 1. Base CCTV Background Scene
    this.drawSceneBackground(ctx, width, height, channel, nightVision);

    // 2. Dynamic Scene Elements
    this.drawDynamicActors(ctx, width, height, channel, currentTimeSeconds, nightVision);

    // 3. AI Bounding Boxes & Tracking Vectors
    if (showAiOverlay) {
      this.drawAiAnnotations(ctx, width, height, channel, detections, currentTimeSeconds);
    }

    ctx.restore();

    // 4. CCTV HUD, Timecodes, Watermarks
    this.drawCctvHud(ctx, width, height, channel, currentTimeSeconds, nightVision, normalizedMode);

    // 5. Analog CCTV Scanlines Overlay
    this.drawNoiseAndScanlines(ctx, width, height, nightVision);
  }

  private drawSceneBackground(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    ch: CameraChannel,
    nightVision: boolean
  ) {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (nightVision) {
      bgGrad.addColorStop(0, '#04180A');
      bgGrad.addColorStop(1, '#020C06');
    } else {
      bgGrad.addColorStop(0, '#1E293B');
      bgGrad.addColorStop(1, '#0F172A');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Room perspective lines & architecture
    ctx.save();
    ctx.strokeStyle = nightVision ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    const horizon = h * 0.42;
    for (let x = -w * 0.5; x <= w * 1.5; x += w * 0.1) {
      ctx.beginPath();
      ctx.moveTo(w / 2, horizon);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = horizon; y <= h; y += (h - horizon) / 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Specific architectural highlights
    if (ch.id === 'C01') {
      ctx.fillStyle = nightVision ? 'rgba(34, 197, 94, 0.1)' : 'rgba(0, 113, 227, 0.1)';
      ctx.fillRect(w * 0.25, horizon * 0.5, w * 0.5, horizon * 0.8);
      ctx.strokeRect(w * 0.25, horizon * 0.5, w * 0.5, horizon * 0.8);

      // Turnstiles
      ctx.fillStyle = nightVision ? '#143820' : '#334155';
      ctx.fillRect(w * 0.35, horizon + 20, 18, 50);
      ctx.fillRect(w * 0.62, horizon + 20, 18, 50);
    } else if (ch.id === 'C04') {
      ctx.fillStyle = nightVision ? '#092312' : '#1E293B';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w * 0.3, horizon);
      ctx.lineTo(w * 0.3, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(w, 0);
      ctx.lineTo(w * 0.7, horizon);
      ctx.lineTo(w * 0.7, h);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#D97706';
      ctx.strokeRect(w * 0.12, horizon + 10, 45, 90);
    } else if (ch.id === 'C05') {
      ctx.fillStyle = nightVision ? '#0A2916' : '#1E293B';
      ctx.fillRect(w * 0.55, horizon - 20, w * 0.35, 120);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.strokeRect(w * 0.55, horizon - 20, w * 0.35, 120);

      ctx.beginPath();
      ctx.arc(w * 0.72, horizon + 30, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#334155';
      ctx.fill();
      ctx.strokeStyle = '#CBD5E1';
      ctx.stroke();
    } else if (ch.id === 'C07') {
      ctx.fillStyle = nightVision ? '#061C0E' : '#1E293B';
      ctx.fillRect(0, horizon, w, h - horizon);
      ctx.strokeStyle = '#D97706';
      ctx.setLineDash([15, 15]);
      ctx.beginPath();
      ctx.moveTo(w * 0.5, horizon);
      ctx.lineTo(w * 0.2, h);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  }

  private drawDynamicActors(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    ch: CameraChannel,
    time: number,
    nightVision: boolean
  ) {
    ctx.save();
    const cycle = (time % 10) / 10;

    if (ch.id === 'C01' || ch.id === 'C04' || ch.id === 'C05' || ch.id === 'C06') {
      const suspectColor = nightVision ? '#4ADE80' : '#F8FAFC';
      const shadowColor = 'rgba(0, 0, 0, 0.5)';

      let suspectX = w * 0.45;
      let suspectY = h * 0.45;
      if (ch.id === 'C01') suspectX = w * 0.38 + cycle * 40;
      if (ch.id === 'C04') suspectX = w * 0.44 + Math.sin(cycle * Math.PI) * 20;
      if (ch.id === 'C05') suspectX = w * 0.58;

      // Drop shadow
      ctx.fillStyle = shadowColor;
      ctx.beginPath();
      ctx.ellipse(suspectX, suspectY + 115, 25, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.fillStyle = suspectColor;
      ctx.beginPath();
      ctx.arc(suspectX, suspectY + 20, 16, 0, Math.PI * 2);
      ctx.fill();

      // Torso
      ctx.fillRect(suspectX - 18, suspectY + 36, 36, 52);

      // Duffel bag
      ctx.fillStyle = '#D97706';
      ctx.fillRect(suspectX + 10, suspectY + 58, 22, 16);

      // Legs
      ctx.fillStyle = suspectColor;
      ctx.fillRect(suspectX - 14, suspectY + 88, 11, 28);
      ctx.fillRect(suspectX + 3, suspectY + 88, 11, 28);
    } else if (ch.id === 'C07') {
      const carX = w * 0.25 + cycle * 30;
      const carY = h * 0.52;

      // Car Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.beginPath();
      ctx.ellipse(carX + 110, carY + 80, 120, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Car Body
      ctx.fillStyle = nightVision ? '#15803D' : '#334155';
      ctx.beginPath();
      ctx.roundRect(carX, carY + 20, 220, 50, 8);
      ctx.fill();

      // Roof
      ctx.fillStyle = nightVision ? '#166534' : '#1E293B';
      ctx.beginPath();
      ctx.roundRect(carX + 45, carY - 12, 130, 36, 6);
      ctx.fill();

      // Wheels
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(carX + 45, carY + 70, 18, 0, Math.PI * 2);
      ctx.arc(carX + 175, carY + 70, 18, 0, Math.PI * 2);
      ctx.fill();

      // Headlights
      ctx.fillStyle = nightVision ? 'rgba(74, 222, 128, 0.35)' : 'rgba(254, 240, 138, 0.35)';
      ctx.beginPath();
      ctx.moveTo(carX + 220, carY + 32);
      ctx.lineTo(carX + 320, carY + 15);
      ctx.lineTo(carX + 320, carY + 75);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  private drawAiAnnotations(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    ch: CameraChannel,
    detections: AiDetectionEvent[],
    time: number
  ) {
    const channelDetections = detections.filter((d) => d.channelId === ch.id);
    if (channelDetections.length === 0) return;

    ctx.save();
    const pulse = Math.sin(time * 4) * 0.15 + 0.85;

    channelDetections.forEach((evt) => {
      const bx = (evt.bbox.x / 100) * w;
      const by = (evt.bbox.y / 100) * h;
      const bw = (evt.bbox.width / 100) * w;
      const bh = (evt.bbox.height / 100) * h;

      let strokeColor = '#0071E3';
      let tagBg = '#0071E3';
      if (evt.type === 'person' || evt.type === 'face') {
        strokeColor = '#D97706';
        tagBg = '#D97706';
      } else if (evt.type === 'object') {
        strokeColor = '#DC2626';
        tagBg = '#DC2626';
      } else if (evt.type === 'vehicle' || evt.type === 'license_plate') {
        strokeColor = '#16A34A';
        tagBg = '#16A34A';
      }

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh);

      // Bracket accents
      const bracketLen = Math.min(12, bw / 4);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(bx, by + bracketLen);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + bracketLen, by);

      ctx.moveTo(bx + bw - bracketLen, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw, by + bracketLen);

      ctx.moveTo(bx, by + bh - bracketLen);
      ctx.lineTo(bx, by + bh);
      ctx.lineTo(bx + bracketLen, by + bh);

      ctx.moveTo(bx + bw - bracketLen, by + bh);
      ctx.lineTo(bx + bw, by + bh);
      ctx.lineTo(bx + bw, by + bh - bracketLen);
      ctx.stroke();

      // Label Tag
      ctx.fillStyle = tagBg;
      const labelText = `${evt.label.toUpperCase()} [${evt.confidence.toFixed(1)}%]`;
      ctx.font = '600 10px "SF Pro Text", -apple-system, sans-serif';
      const textWidth = ctx.measureText(labelText).width;

      ctx.beginPath();
      ctx.roundRect(bx, by - 18, textWidth + 12, 16, 3);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(labelText, bx + 6, by - 6);

      // Reticle
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bx + bw / 2, by + bh / 2, 7 * pulse, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.restore();
  }

  private drawCctvHud(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    ch: CameraChannel,
    time: number,
    nightVision: boolean,
    normalizedMode: boolean
  ) {
    ctx.save();
    ctx.font = '12px "SF Mono", "JetBrains Mono", Consolas, monospace';

    const primaryColor = nightVision ? '#4ADE80' : '#FFFFFF';
    ctx.fillStyle = primaryColor;

    // Top-Left: Channel Name
    ctx.fillText(`CAM ${ch.channelNumber.toString().padStart(2, '0')}: ${ch.name.toUpperCase()}`, 16, 26);
    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText(`LOC: ${ch.location.toUpperCase()} | ${ch.resolution} | ${ch.fps} FPS`, 16, 40);

    // Top-Right: Forensic Copy Tag
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(w - 150, 22, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '700 10px "SF Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('EVIDENCE COPY', w - 138, 25);

    // Bottom-Left: Live Timestamp
    const baseSeconds = 37860 + Math.floor(time);
    const rawSeconds = baseSeconds - ch.timeDriftSeconds;

    const formatTime = (totalSec: number) => {
      const hrs = Math.floor(totalSec / 3600) % 24;
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const displayTime = normalizedMode ? formatTime(baseSeconds) : formatTime(rawSeconds);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.beginPath();
    ctx.roundRect(14, h - 50, 260, 38, 4);
    ctx.fill();

    ctx.font = '700 14px "SF Mono", "JetBrains Mono", monospace';
    ctx.fillStyle = normalizedMode ? '#4ADE80' : '#FBBF24';
    ctx.fillText(`2026-09-08 ${displayTime} IST`, 24, h - 28);

    ctx.font = '9px "SF Mono", monospace';
    ctx.fillStyle = '#94A3B8';
    if (normalizedMode) {
      ctx.fillText(`NORMALIZED (DRIFT: ${ch.timeDriftSeconds > 0 ? '+' : ''}${ch.timeDriftSeconds}s)`, 24, h - 16);
    } else {
      ctx.fillText(`RAW CLOCK (OFFSET: ${ch.timeDriftSeconds}s)`, 24, h - 16);
    }

    // Bottom-Right: Codec & Integrity Stamp
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.beginPath();
    ctx.roundRect(w - 210, h - 50, 196, 38, 4);
    ctx.fill();

    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = '#60A5FA';
    ctx.fillText(`CODEC: ${ch.codec}`, w - 198, h - 30);
    ctx.fillStyle = '#4ADE80';
    ctx.fillText(`STATUS: INTEGRITY VERIFIED`, w - 198, h - 16);

    ctx.restore();
  }

  private drawNoiseAndScanlines(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    nightVision: boolean
  ) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    for (let y = 0; y < h; y += 4) {
      ctx.fillRect(0, y, w, 1);
    }
    ctx.restore();
  }
}
