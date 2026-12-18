import { DEMO_BAYS } from '../data/demoData';
import type { AnalysisResult, ParkingBay, PipelineStage } from '../types';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];

export function validateParkingImage(file: File, maxSizeMb: number): ValidationResult {
  if (!ALLOWED_MIME_TYPES.includes(file.type.toLowerCase())) {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['jpg', 'jpeg', 'png'].includes(ext)) {
      return {
        valid: false,
        error: 'Unsupported file format. Please upload a JPG, JPEG, or PNG image.',
      };
    }
  }

  const maxBytes = maxSizeMb * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File size exceeds the ${maxSizeMb} MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB).`,
    };
  }

  return { valid: true };
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Generates deterministic simulated bay classifications for frontend prototyping.
 * Clearly tagged as `sourceMode: 'simulated'` until connected to Flask + OpenCV.
 */
export async function runSimulatedParkingAnalysis(
  imageUrl: string,
  imageName: string,
  totalSpaces: number,
  bayPrefix: string
): Promise<AnalysisResult> {
  // Simulate realistic async processing latency
  await new Promise((resolve) => setTimeout(resolve, 650));

  const seed = hashString(imageName);
  const count = Math.max(4, Math.min(24, totalSpaces));
  const cols = Math.ceil(count / 2);
  const bays: ParkingBay[] = [];

  for (let i = 0; i < count; i++) {
    const row = i < cols ? 0 : 1;
    const col = row === 0 ? i : i - cols;
    const colWidth = 84 / cols;
    const gap = 1.5;
    const x = 8 + col * colWidth;
    const y = row === 0 ? 14 : 56;
    const width = colWidth - gap;
    const height = 30;

    // Deterministic pseudo-random occupancy based on filename + bay index
    const factor = ((seed + (i + 1) * 17) % 100) / 100;
    const isOccupied = imageName.startsWith('demo_')
      ? DEMO_BAYS[i]?.status === 'occupied'
      : factor > 0.42;

    const foregroundRatio = isOccupied
      ? Number((0.52 + (factor % 0.28)).toFixed(2))
      : Number((0.05 + (factor % 0.11)).toFixed(2));
    const edgeDensity = isOccupied
      ? Number((0.18 + (factor % 0.14)).toFixed(2))
      : Number((0.03 + (factor % 0.05)).toFixed(2));
    const confidence = Number((0.84 + (factor % 0.13)).toFixed(2));

    bays.push({
      id: `sim-bay-${i + 1}`,
      label: `${bayPrefix}${String(i + 1).padStart(2, '0')}`,
      status: isOccupied ? 'occupied' : 'available',
      roi: { x, y, width, height },
      foregroundRatio,
      edgeDensity,
      confidence,
    });
  }

  const occupiedSpaces = bays.filter((b) => b.status === 'occupied').length;
  const availableSpaces = bays.length - occupiedSpaces;
  const occupancyRate = Number(((occupiedSpaces / bays.length) * 100).toFixed(1));

  return {
    id: `SIM-${Date.now().toString().slice(-5)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    imageName,
    imageUrl,
    sourceMode: 'simulated',
    totalSpaces: bays.length,
    occupiedSpaces,
    availableSpaces,
    occupancyRate,
    processingTimeMs: 120 + (seed % 55),
    bays,
    notes:
      'Simulated frontend output using predefined ROI grid. Connect Flask/OpenCV backend for pixel-level DIP classification.',
  };
}

/**
 * Integration stub for the future Python Flask + OpenCV backend.
 * Expected endpoint: POST /api/process with multipart/form-data field `image`.
 */
export async function submitToOpenCvBackend(
  file: File,
  backendUrl: string
): Promise<AnalysisResult> {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(backendUrl, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Backend responded with HTTP ${response.status}`);
  }

  const data = (await response.json()) as AnalysisResult;
  return { ...data, sourceMode: 'opencv_backend' };
}

/**
 * Produces lightweight HTML5 canvas visual approximations for DIP pipeline inspection.
 * Explicitly labelled in the UI as frontend canvas approximations, not OpenCV outputs.
 */
export async function renderStagePreviewCanvas(
  imageUrl: string,
  stageKey: PipelineStage['key'],
  bays: ParkingBay[]
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = 640;
      const h = Math.round((img.height / img.width) * w) || 360;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(imageUrl);
        return;
      }

      if (stageKey === 'gaussian') {
        ctx.filter = 'grayscale(100%) blur(1.8px)';
        ctx.drawImage(img, 0, 0, w, h);
        ctx.filter = 'none';
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      if (stageKey === 'clahe') {
        ctx.filter = 'grayscale(100%) contrast(155%) brightness(105%)';
        ctx.drawImage(img, 0, 0, w, h);
        ctx.filter = 'none';
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);

      if (stageKey === 'original') {
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      const frame = ctx.getImageData(0, 0, w, h);
      const data = frame.data;

      if (stageKey === 'grayscale') {
        for (let i = 0; i < data.length; i += 4) {
          const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          data[i] = data[i + 1] = data[i + 2] = lum;
        }
        ctx.putImageData(frame, 0, 0);
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      if (stageKey === 'threshold' || stageKey === 'morphology') {
        for (let i = 0; i < data.length; i += 4) {
          const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          const val = lum > 112 ? 245 : 18;
          data[i] = data[i + 1] = data[i + 2] = val;
        }
        ctx.putImageData(frame, 0, 0);
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      if (stageKey === 'canny') {
        const gray = new Uint8ClampedArray(w * h);
        for (let i = 0; i < w * h; i++) {
          const idx = i * 4;
          gray[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        }
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const p = y * w + x;
            const gx = Math.abs(gray[p + 1] - gray[p - 1]);
            const gy = Math.abs(gray[p + w] - gray[p - w]);
            const edge = gx + gy > 32 ? 240 : 12;
            const idx = p * 4;
            data[idx] = data[idx + 1] = data[idx + 2] = edge;
          }
        }
        ctx.putImageData(frame, 0, 0);
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      if (stageKey === 'roi' || stageKey === 'features' || stageKey === 'classification') {
        bays.forEach((bay) => {
          const bx = (bay.roi.x / 100) * w;
          const by = (bay.roi.y / 100) * h;
          const bw = (bay.roi.width / 100) * w;
          const bh = (bay.roi.height / 100) * h;

          const isOccupied = bay.status === 'occupied';
          if (stageKey === 'classification') {
            ctx.fillStyle = isOccupied ? 'rgba(217, 83, 79, 0.24)' : 'rgba(46, 139, 87, 0.24)';
            ctx.fillRect(bx, by, bw, bh);
            ctx.strokeStyle = isOccupied ? '#D9534F' : '#2E8B57';
          } else {
            ctx.strokeStyle = '#38BDF8';
          }
          ctx.lineWidth = 2;
          ctx.strokeRect(bx, by, bw, bh);

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '600 11px Inter, sans-serif';
          ctx.fillText(bay.label, bx + 5, by + 15);
        });
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(imageUrl);
    img.src = imageUrl;
  });
}
