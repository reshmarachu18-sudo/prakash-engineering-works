export const FACE_IDLE_SRC = "/workshop/face-idle.webp";

export interface FaceTrackerOptions {
  isMobile?: boolean;
  onReady?: () => void;
  onError?: (error: Error) => void;
}

export interface EyeTrackingParams {
  /** Damped horizontal gaze [-1, 1]. */
  eyeX: number;
  /** Damped vertical gaze [-1, 1]. */
  eyeY: number;
  /** Natural eyelid blink closure [0, 1]. */
  blink: number;
}

interface CalibratedEyeSpec {
  cx: number;
  cy: number;
  yMid: number;
  rx: number;
  ry: number;
}

interface EyeOffscreenBuffers {
  spec: CalibratedEyeSpec;
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  scleraCanvas: HTMLCanvasElement;
  irisCanvas: HTMLCanvasElement;
  maskCanvas: HTMLCanvasElement;
  workCanvas: HTMLCanvasElement;
  workCtx: CanvasRenderingContext2D | null;
}

const REFERENCE_WIDTH = 1672;
const REFERENCE_HEIGHT = 941;

/** Calibrated directly from face-idle.webp (1672x941). */
const CALIBRATED_EYES: readonly CalibratedEyeSpec[] = [
  { cx: 981, cy: 303.5, yMid: 304.5, rx: 23, ry: 6.4 },
  { cx: 1089, cy: 314.5, yMid: 315.5, rx: 23, ry: 6.4 },
];

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";

    const finish = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(() => resolve(img))
          .catch(() => resolve(img));
      } else {
        resolve(img);
      }
    };

    img.onload = finish;
    img.onerror = () => reject(new Error(`Failed to load portrait: ${src}`));
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      finish();
    }
  });
}

function sampleAverageRgb(
  data: Uint8ClampedArray,
  imgW: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const idx = (y * imgW + x) * 4;
      r += data[idx];
      g += data[idx + 1];
      b += data[idx + 2];
      count++;
    }
  }
  if (count === 0) return [205, 200, 198];
  return [r / count, g / count, b / count];
}

function buildEyeBuffers(
  baseImg: HTMLImageElement,
  spec: CalibratedEyeSpec
): EyeOffscreenBuffers {
  const boxW = 56;
  const boxH = 28;
  const boxX = Math.round(spec.cx - boxW * 0.5);
  const boxY = Math.round(spec.cy - boxH * 0.5);

  // Extract pixel array from source ROI for clean sclera inpainting & pure iris extraction
  const tmpCanvas = document.createElement("canvas");
  tmpCanvas.width = REFERENCE_WIDTH;
  tmpCanvas.height = REFERENCE_HEIGHT;
  const tmpCtx = tmpCanvas.getContext("2d");

  const scleraCanvas = document.createElement("canvas");
  scleraCanvas.width = boxW;
  scleraCanvas.height = boxH;
  const sCtx = scleraCanvas.getContext("2d");

  const irisSize = 23;
  const irisRadius = 11;
  const irisCanvas = document.createElement("canvas");
  irisCanvas.width = irisSize;
  irisCanvas.height = irisSize;
  const iCtx = irisCanvas.getContext("2d");

  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = boxW;
  maskCanvas.height = boxH;
  const mCtx = maskCanvas.getContext("2d");

  const workCanvas = document.createElement("canvas");
  workCanvas.width = boxW;
  workCanvas.height = boxH;
  const workCtx = workCanvas.getContext("2d");

  if (tmpCtx && sCtx && iCtx && mCtx) {
    tmpCtx.drawImage(baseImg, 0, 0, REFERENCE_WIDTH, REFERENCE_HEIGHT);
    const fullData = tmpCtx.getImageData(0, 0, REFERENCE_WIDTH, REFERENCE_HEIGHT).data;

    // 1. Build almond eye-opening alpha mask
    const maskImgData = mCtx.createImageData(boxW, boxH);
    const mData = maskImgData.data;

    // Sample clean sclera colors adjacent to the iris inside the opening
    const sclLeft = sampleAverageRgb(
      fullData,
      REFERENCE_WIDTH,
      Math.round(spec.cx - 17),
      Math.round(spec.cy - 1),
      Math.round(spec.cx - 13),
      Math.round(spec.cy + 2)
    );
    const sclRight = sampleAverageRgb(
      fullData,
      REFERENCE_WIDTH,
      Math.round(spec.cx + 13),
      Math.round(spec.cy - 1),
      Math.round(spec.cx + 17),
      Math.round(spec.cy + 2)
    );
    const brightSclera: [number, number, number] = [
      Math.max(sclLeft[0], sclRight[0]),
      Math.max(sclLeft[1], sclRight[1]),
      Math.max(sclLeft[2], sclRight[2]),
    ];

    // 2. Build clean stationary sclera canvas (with original iris smoothly inpainted)
    const sclImgData = sCtx.createImageData(boxW, boxH);
    const sData = sclImgData.data;

    for (let ly = 0; ly < boxH; ly++) {
      for (let lx = 0; lx < boxW; lx++) {
        const gx = boxX + lx;
        const gy = boxY + ly;
        const srcIdx = (gy * REFERENCE_WIDTH + gx) * 4;
        const outIdx = (ly * boxW + lx) * 4;

        const nx = (gx - spec.cx) / spec.rx;
        const ny = (gy - spec.yMid) / spec.ry;
        const almond = nx * nx + Math.pow(ny / Math.max(0.15, 1 - 0.65 * nx * nx), 2);
        const eyeMask = clamp((1 - almond) * 2.5, 0, 1);

        mData[outIdx] = 255;
        mData[outIdx + 1] = 255;
        mData[outIdx + 2] = 255;
        mData[outIdx + 3] = Math.round(eyeMask * 255);

        const dOld = Math.hypot(gx - spec.cx, gy - spec.cy);
        const inpaintW = clamp((11.6 - dOld) / 1.8, 0, 1) * eyeMask;

        const tLr = clamp((gx - (spec.cx - 15)) / 30, 0, 1);
        const lidAo = clamp(0.76 + 0.24 * ((gy - (spec.cy - 4)) / 7), 0.74, 1);
        const fillR = (sclLeft[0] * (1 - tLr) + brightSclera[0] * tLr) * lidAo;
        const fillG = (sclLeft[1] * (1 - tLr) + brightSclera[1] * tLr) * lidAo;
        const fillB = (sclLeft[2] * (1 - tLr) + brightSclera[2] * tLr) * lidAo;

        sData[outIdx] = Math.round(fullData[srcIdx] * (1 - inpaintW) + fillR * inpaintW);
        sData[outIdx + 1] = Math.round(fullData[srcIdx + 1] * (1 - inpaintW) + fillG * inpaintW);
        sData[outIdx + 2] = Math.round(fullData[srcIdx + 2] * (1 - inpaintW) + fillB * inpaintW);
        sData[outIdx + 3] = 255;
      }
    }

    mCtx.putImageData(maskImgData, 0, 0);
    sCtx.putImageData(sclImgData, 0, 0);

    // 3. Build pure circular photographic iris patch (clamped strictly inside 7.4px inner iris)
    const irisImgData = iCtx.createImageData(irisSize, irisSize);
    const iData = irisImgData.data;

    for (let py = 0; py < irisSize; py++) {
      for (let px = 0; px < irisSize; px++) {
        const dx = px - irisRadius;
        const dy = py - irisRadius;
        const r = Math.hypot(dx, dy);
        const scale = r > 7.4 ? 7.4 / r : 1;
        const sx = clamp(Math.round(spec.cx + dx * scale), 0, REFERENCE_WIDTH - 1);
        const sy = clamp(Math.round(spec.cy + dy * scale), 0, REFERENCE_HEIGHT - 1);

        const srcIdx = (sy * REFERENCE_WIDTH + sx) * 4;
        const outIdx = (py * irisSize + px) * 4;
        const limbal = clamp((r - 7.6) / 2.2, 0, 1) * 0.32;
        const alpha = clamp((10.1 - r) / 1.6, 0, 1);

        iData[outIdx] = Math.round(fullData[srcIdx] * (1 - limbal));
        iData[outIdx + 1] = Math.round(fullData[srcIdx + 1] * (1 - limbal));
        iData[outIdx + 2] = Math.round(fullData[srcIdx + 2] * (1 - limbal));
        iData[outIdx + 3] = Math.round(alpha * 255);
      }
    }

    iCtx.putImageData(irisImgData, 0, 0);
  }

  return {
    spec,
    boxX,
    boxY,
    boxW,
    boxH,
    scleraCanvas,
    irisCanvas,
    maskCanvas,
    workCanvas,
    workCtx,
  };
}

/**
 * Renders `face-idle.webp` as the permanent stationary base portrait and animates ONLY
 * the welder's real eyes and subtle upper-eyelid blinks inside calibrated almond masks.
 * All pixels outside the two eye openings remain 100% unchanged.
 */
export class FaceTrackerRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private isMobile: boolean;
  private onReady?: () => void;
  private onError?: (error: Error) => void;

  private baseImage: HTMLImageElement | null = null;
  private eyeBuffers: EyeOffscreenBuffers[] = [];

  private cssWidth = 0;
  private cssHeight = 0;
  private dpr = 1;
  private ready = false;
  private disposed = false;

  private lastParams: EyeTrackingParams = {
    eyeX: 0,
    eyeY: 0,
    blink: 0,
  };

  constructor(canvas: HTMLCanvasElement, options: FaceTrackerOptions = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.isMobile = options.isMobile ?? false;
    this.onReady = options.onReady;
    this.onError = options.onError;

    this.resize();
    void this.preload();
  }

  public isReady(): boolean {
    return this.ready;
  }

  public setMobile(isMobile: boolean): void {
    if (this.isMobile === isMobile) return;
    this.isMobile = isMobile;
    this.resize();
  }

  public resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
    const height = Math.max(
      1,
      Math.round(rect.height || this.canvas.clientHeight || window.innerHeight)
    );
    const maxDpr = this.isMobile ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    if (width === this.cssWidth && height === this.cssHeight && dpr === this.dpr) {
      return;
    }

    this.cssWidth = width;
    this.cssHeight = height;
    this.dpr = dpr;

    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);

    if (this.ready) {
      this.render(this.lastParams);
    }
  }

  private async preload(): Promise<void> {
    try {
      const img = await loadImage(FACE_IDLE_SRC);
      if (this.disposed) return;

      this.baseImage = img;
      this.eyeBuffers = CALIBRATED_EYES.map((spec) => buildEyeBuffers(img, spec));
      this.ready = true;
      this.render(this.lastParams);
      this.onReady?.();
    } catch (err) {
      if (!this.disposed) {
        this.onError?.(err instanceof Error ? err : new Error(String(err)));
      }
    }
  }

  private computeDrawRect(): { x: number; y: number; width: number; height: number } {
    const w = this.cssWidth;
    const h = this.cssHeight;
    const aspect = w / h;

    const scale = Math.max(w / REFERENCE_WIDTH, h / REFERENCE_HEIGHT);
    const drawW = REFERENCE_WIDTH * scale;
    const drawH = REFERENCE_HEIGHT * scale;

    // Keep welder framed on right on desktop and centered in upper-middle on portrait mobile
    const focalX = aspect < 1.05 ? 0.62 : 0.56;
    const focalY = aspect < 1.05 ? 0.34 : 0.44;

    const x = clamp(w * 0.5 - drawW * focalX, w - drawW, 0);
    const y = clamp(h * 0.5 - drawH * focalY, h - drawH, 0);

    return { x, y, width: drawW, height: drawH };
  }

  public render(params: EyeTrackingParams): void {
    this.lastParams = {
      eyeX: clamp(params.eyeX, -1, 1),
      eyeY: clamp(params.eyeY, -1, 1),
      blink: clamp(params.blink, 0, 1),
    };

    const ctx = this.ctx;
    const baseImg = this.baseImage;
    if (!ctx || !baseImg || !this.ready || this.disposed) return;

    const rect = this.computeDrawRect();
    const scaleX = rect.width / REFERENCE_WIDTH;
    const scaleY = rect.height / REFERENCE_HEIGHT;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1. Always render permanent stationary face-idle.webp across the entire canvas
    ctx.globalAlpha = 1;
    ctx.drawImage(baseImg, rect.x, rect.y, rect.width, rect.height);

    const { eyeX, eyeY, blink } = this.lastParams;
    const isNeutral = Math.abs(eyeX) < 0.005 && Math.abs(eyeY) < 0.005 && blink < 0.01;

    // 2. Composite ONLY the two eye sockets when gaze or blink is non-neutral
    if (!isNeutral) {
      const dx = eyeX * 3.1;
      const dy = eyeY * 1.3;

      for (const eye of this.eyeBuffers) {
        const wCtx = eye.workCtx;
        if (!wCtx) continue;

        wCtx.save();
        wCtx.globalCompositeOperation = "source-over";
        wCtx.clearRect(0, 0, eye.boxW, eye.boxH);

        // Draw clean sclera base
        wCtx.drawImage(eye.scleraCanvas, 0, 0);

        // Draw pure real iris shifted smoothly inside eye opening
        const irisDrawX = eye.boxW * 0.5 + dx - eye.irisCanvas.width * 0.5;
        const irisDrawY = eye.boxH * 0.5 + dy - eye.irisCanvas.height * 0.5;
        wCtx.drawImage(eye.irisCanvas, irisDrawX, irisDrawY);

        // Subtle natural upper-eyelid blink using real eyelid skin above the eye
        if (blink > 0.02) {
          const lidH = Math.round(16 * blink);
          wCtx.globalAlpha = clamp(blink * 0.96, 0, 0.96);
          wCtx.drawImage(
            baseImg,
            eye.spec.cx - 22,
            eye.spec.cy - 13,
            44,
            7,
            eye.boxW * 0.5 - 22,
            eye.boxH * 0.5 - 9,
            44,
            6 + lidH
          );
          wCtx.globalAlpha = 1;
        }

        // Clip strictly to stationary almond eye opening mask
        wCtx.globalCompositeOperation = "destination-in";
        wCtx.drawImage(eye.maskCanvas, 0, 0);
        wCtx.restore();

        // Stamp localized eye patch onto stationary base image
        ctx.drawImage(
          eye.workCanvas,
          rect.x + eye.boxX * scaleX,
          rect.y + eye.boxY * scaleY,
          eye.boxW * scaleX,
          eye.boxH * scaleY
        );
      }
    }

    ctx.restore();
  }

  public dispose(): void {
    this.disposed = true;
    this.baseImage = null;
    this.eyeBuffers = [];
    this.ctx = null;
  }
}
