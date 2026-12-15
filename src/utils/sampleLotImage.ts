import type { ParkingBay } from '../types';

/**
 * Generates a clean, realistic fixed-viewpoint parking lot demonstration image
 * on an offscreen HTML5 canvas so users can inspect the monitoring & DIP pipeline
 * immediately before uploading their own JPG/PNG images.
 */
export function generateSampleParkingLotDataUrl(bays: ParkingBay[]): string {
  const width = 960;
  const height = 540;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Asphalt background
  ctx.fillStyle = '#3B4248';
  ctx.fillRect(0, 0, width, height);

  // Subtle asphalt grain
  ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
  for (let i = 0; i < 650; i++) {
    const gx = (i * 73) % width;
    const gy = (i * 137) % height;
    ctx.fillRect(gx, gy, 2, 2);
  }

  // Central driving lane markings
  ctx.fillStyle = '#4B535A';
  ctx.fillRect(0, height * 0.45, width, height * 0.1);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(24, height * 0.5);
  ctx.lineTo(width - 24, height * 0.5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Curb / perimeter line
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, width - 36, height - 36);

  const carPalette = ['#CFD8DC', '#37474F', '#607D8B', '#B0BEC5', '#455A64', '#78909C', '#263238'];

  bays.forEach((bay, idx) => {
    const bx = (bay.roi.x / 100) * width;
    const by = (bay.roi.y / 100) * height;
    const bw = (bay.roi.width / 100) * width;
    const bh = (bay.roi.height / 100) * height;

    // Painted white bay lines
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, bw, bh);

    // Subtle painted bay number on pavement
    ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(bay.label, bx + bw / 2, by + bh - 10);

    if (bay.status === 'occupied') {
      const padX = bw * 0.16;
      const padY = bh * 0.13;
      const cx = bx + padX;
      const cy = by + padY;
      const cw = bw - padX * 2;
      const ch = bh - padY * 2;

      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      ctx.beginPath();
      ctx.roundRect(cx + 4, cy + 5, cw, ch, 8);
      ctx.fill();

      // Vehicle body
      ctx.fillStyle = carPalette[idx % carPalette.length];
      ctx.beginPath();
      ctx.roundRect(cx, cy, cw, ch, 8);
      ctx.fill();

      // Vehicle cabin / windshield
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(cx + cw * 0.14, cy + ch * 0.22, cw * 0.72, ch * 0.52, 5);
      ctx.fill();

      // Roof panel
      ctx.fillStyle = carPalette[idx % carPalette.length];
      ctx.beginPath();
      ctx.roundRect(cx + cw * 0.2, cy + ch * 0.34, cw * 0.6, ch * 0.28, 3);
      ctx.fill();
    }
  });

  return canvas.toDataURL('image/png');
}
