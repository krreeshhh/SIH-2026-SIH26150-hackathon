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
  private animationFrameId: number | null = null;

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

    // 1. Base CCTV Background Scene based on channel
    this.drawSceneBackground(ctx, width, height, channel, nightVision);

    // 2. Dynamic Scene Elements (People, Cars, Vault Doors based on channel & time)
    this.drawDynamicActors(ctx, width, height, channel, currentTimeSeconds, nightVision);

    // 3. AI Bounding Boxes & Tracking Vectors
    if (showAiOverlay) {
      this.drawAiAnnotations(ctx, width, height, channel, detections, currentTimeSeconds);
    }

    ctx.restore();

    // 4. CCTV HUD, Timecodes, Watermarks (fixed screen coordinates)
    this.drawCctvHud(ctx, width, height, channel, currentTimeSeconds, nightVision, normalizedMode);

    // 5. Analog CCTV Scanlines and Grain Overlay
    this.drawNoiseAndScanlines(ctx, width, height, nightVision);
  }

  private drawSceneBackground(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    ch: CameraChannel,
    nightVision: boolean
  ) {
    // Background gradient (Room lighting or outdoor)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (nightVision) {
      bgGrad.addColorStop(0, '#061A0C');
      bgGrad.addColorStop(1, '#020C06');
    } else {
      bgGrad.addColorStop(0, '#11151D');
      bgGrad.addColorStop(1, '#0B0D12');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Room perspective lines & architecture
    ctx.save();
    ctx.strokeStyle = nightVision ? 'rgba(48, 209, 88, 0.15)' : 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;

    // Floor grid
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
      // Entrance Turnstiles & Glass Doors
      ctx.fillStyle = nightVision ? 'rgba(48, 209, 88, 0.1)' : 'rgba(10, 132, 255, 0.08)';
      ctx.fillRect(w * 0.25, horizon * 0.5, w * 0.5, horizon * 0.8);
      ctx.strokeRect(w * 0.25, horizon * 0.5, w * 0.5, horizon * 0.8);

      // Turnstiles
      ctx.fillStyle = nightVision ? '#183820' : '#1F2937';
      ctx.fillRect(w * 0.35, horizon + 20, 18, 50);
      ctx.fillRect(w * 0.62, horizon + 20, 18, 50);
    } else if (ch.id === 'C04') {
      // Corridor with doors on left and right
      ctx.fillStyle = nightVision ? '#0C2414' : '#141A24';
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

      // Door to Vault
      ctx.strokeStyle = '#FF9F0A';
      ctx.strokeRect(w * 0.12, horizon + 10, 45, 90);
    } else if (ch.id === 'C05') {
      // Vault Safe & Shelves
      ctx.fillStyle = nightVision ? '#0D2616' : '#1A2230';
      ctx.fillRect(w * 0.55, horizon - 20, w * 0.35, 120);
      ctx.strokeStyle = '#FF453A';
      ctx.lineWidth = 2;
      ctx.strokeRect(w * 0.55, horizon - 20, w * 0.35, 120);

      // Safe Dial & Status
      ctx.beginPath();
      ctx.arc(w * 0.72, horizon + 30, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#2A374A';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();
    } else if (ch.id === 'C07') {
      // Roadway & Gate
      ctx.fillStyle = nightVision ? '#081D10' : '#121722';
      ctx.fillRect(0, horizon, w, h - horizon);
      // Road markings
      ctx.strokeStyle = '#FF9F0A';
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
    const cycle = (time % 10) / 10; // 0..1 smooth

    if (ch.id === 'C01' || ch.id === 'C04' || ch.id === 'C05' || ch.id === 'C06') {
      // Suspect Silhouette
      const suspectColor = nightVision ? '#30D158' : '#E2E8F0';
      const shadowColor = 'rgba(0, 0, 0, 0.6)';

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

      // Head / Hood
      ctx.fillStyle = suspectColor;
      ctx.beginPath();
      ctx.arc(suspectX, suspectY + 20, 16, 0, Math.PI * 2);
      ctx.fill();

      // Torso / Tactical Jacket
      ctx.fillRect(suspectX - 18, suspectY + 36, 36, 52);

      // Duffel bag
      ctx.fillStyle = '#FF9F0A';
      ctx.fillRect(suspectX + 10, suspectY + 58, 22, 16);

      // Legs
      ctx.fillStyle = suspectColor;
      ctx.fillRect(suspectX - 14, suspectY + 88, 11, 28);
      ctx.fillRect(suspectX + 3, suspectY + 88, 11, 28);
    } else if (ch.id === 'C07') {
      // Getaway Car
      const carX = w * 0.25 + cycle * 30;
      const carY = h * 0.52;

      // Car Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.beginPath();
      ctx.ellipse(carX + 110, carY + 80, 120, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Car Body
      ctx.fillStyle = nightVision ? '#184D2B' : '#2D3748';
      ctx.beginPath();
      ctx.roundRect(carX, carY + 20, 220, 50, 8);
      ctx.fill();

      // Roof / Cabin
      ctx.fillStyle = nightVision ? '#23693C' : '#1A202C';
      ctx.beginPath();
      ctx.roundRect(carX + 45, carY - 12, 130, 36, 6);
      ctx.fill();

      // Wheels
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(carX + 45, carY + 70, 18, 0, Math.PI * 2);
      ctx.arc(carX + 175, carY + 70, 18, 0, Math.PI * 2);
      ctx.fill();

      // Headlights glow
      ctx.fillStyle = nightVision ? 'rgba(48,209,88,0.4)' : 'rgba(255, 235, 150, 0.4)';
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
    const pulse = Math.sin(time * 4) * 0.2 + 0.8;

    channelDetections.forEach((evt) => {
      const bx = (evt.bbox.x / 100) * w;
      const by = (evt.bbox.y / 100) * h;
      const bw = (evt.bbox.width / 100) * w;
      const bh = (evt.bbox.height / 100) * h;

      // Select color by type
      let strokeColor = '#0A84FF';
      let tagBg = 'rgba(10, 132, 255, 0.9)';
      if (evt.type === 'person' || evt.type === 'face') {
        strokeColor = '#FF9F0A';
        tagBg = 'rgba(255, 159, 10, 0.95)';
      } else if (evt.type === 'object') {
        strokeColor = '#FF453A';
        tagBg = 'rgba(255, 69, 58, 0.95)';
      } else if (evt.type === 'vehicle' || evt.type === 'license_plate') {
        strokeColor = '#30D158';
        tagBg = 'rgba(48, 209, 88, 0.95)';
      }

      // Bounding box corners (Apple pro style)
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh);

      // Corner accent brackets
      const bracketLen = Math.min(14, bw / 4);
      ctx.lineWidth = 3;
      ctx.beginPath();
      // Top-Left
      ctx.moveTo(bx, by + bracketLen);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + bracketLen, by);
      // Top-Right
      ctx.moveTo(bx + bw - bracketLen, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw, by + bracketLen);
      // Bottom-Left
      ctx.moveTo(bx, by + bh - bracketLen);
      ctx.lineTo(bx, by + bh);
      ctx.lineTo(bx + bracketLen, by + bh);
      // Bottom-Right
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
      ctx.roundRect(bx, by - 20, textWidth + 16, 18, 4);
      ctx.fill();

      // Label text
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(labelText, bx + 8, by - 7);

      // Pulsing target reticle in center
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bx + bw / 2, by + bh / 2, 8 * pulse, 0, Math.PI * 2);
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

    // Top Header Banner
    const primaryColor = nightVision ? '#30D158' : '#F2F5F8';
    ctx.fillStyle = primaryColor;

    // Top-Left: Channel Name & Location
    ctx.fillText(`CAM ${ch.channelNumber.toString().padStart(2, '0')}: ${ch.name.toUpperCase()}`, 16, 26);
    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText(`LOC: ${ch.location.toUpperCase()}  |  ${ch.resolution}  |  ${ch.fps} FPS`, 16, 42);

    // Top-Right: Forensic Copy Tag + REC Status
    ctx.fillStyle = '#FF453A';
    ctx.beginPath();
    ctx.arc(w - 180, 22, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '700 11px "SF Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('EVIDENCE COPY', w - 165, 26);

    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = '#30D158';
    ctx.fillText('READ-ONLY BITSTREAM', w - 165, 42);

    // Bottom-Left: Live Timestamp & Normalization Indicator
    const baseSeconds = 37860 + Math.floor(time); // Starts around 10:31:00
    const rawSeconds = baseSeconds - ch.timeDriftSeconds;

    const formatTime = (totalSec: number) => {
      const hrs = Math.floor(totalSec / 3600) % 24;
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const displayTime = normalizedMode ? formatTime(baseSeconds) : formatTime(rawSeconds);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.beginPath();
    ctx.roundRect(14, h - 54, 280, 42, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.strokeRect(14, h - 54, 280, 42);

    ctx.font = '700 16px "SF Mono", "JetBrains Mono", monospace';
    ctx.fillStyle = normalizedMode ? '#30D158' : '#FF9F0A';
    ctx.fillText(`2026-09-08  ${displayTime} IST`, 24, h - 30);

    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = '#A2B0C0';
    if (normalizedMode) {
      ctx.fillText(`NORMALIZED (DRIFT: ${ch.timeDriftSeconds > 0 ? '+' : ''}${ch.timeDriftSeconds}s SYNCED)`, 24, h - 16);
    } else {
      ctx.fillText(`NVR RAW CLOCK (OFFSET: ${ch.timeDriftSeconds}s)`, 24, h - 16);
    }

    // Bottom-Right: Codec & Hash Stamp
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.beginPath();
    ctx.roundRect(w - 230, h - 54, 216, 42, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.strokeRect(w - 230, h - 54, 216, 42);

    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = '#64D2FF';
    ctx.fillText(`CODEC: ${ch.codec}`, w - 218, h - 33);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText(`SHA-256: 9f2a7c81...83d6c20`, w - 218, h - 18);

    ctx.restore();
  }

  private drawNoiseAndScanlines(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    nightVision: boolean
  ) {
    ctx.save();

    // Scanlines
    ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
    for (let y = 0; y < h; y += 3) {
      ctx.fillRect(0, y, w, 1);
    }

    // Vignette
    const vigGrad = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.7);
    vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
    vigGrad.addColorStop(1, nightVision ? 'rgba(0, 20, 5, 0.7)' : 'rgba(0,0,0,0.65)');
    ctx.fillStyle = vigGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.restore();
  }
}
