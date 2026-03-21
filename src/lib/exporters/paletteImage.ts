import type { ExtractedColor } from '@/types/palette';

const SWATCH_WIDTH = 120;
const SWATCH_HEIGHT = 80;
const LABEL_HEIGHT = 30;
const CANVAS_HEIGHT = SWATCH_HEIGHT + LABEL_HEIGHT;

export function generatePalettePng(colors: ExtractedColor[]): Promise<Blob> {
  const canvasWidth = SWATCH_WIDTH * colors.length;

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = CANVAS_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.reject(new Error('Could not get canvas 2D context'));
  }

  // White background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvasWidth, CANVAS_HEIGHT);

  for (let i = 0; i < colors.length; i++) {
    const color = colors[i];
    const x = i * SWATCH_WIDTH;

    // Draw color swatch
    ctx.fillStyle = color.hex;
    ctx.fillRect(x, 0, SWATCH_WIDTH, SWATCH_HEIGHT);

    // Draw color name
    ctx.fillStyle = '#333333';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      color.name,
      x + SWATCH_WIDTH / 2,
      SWATCH_HEIGHT + 13,
      SWATCH_WIDTH - 8
    );

    // Draw hex value
    ctx.fillStyle = '#888888';
    ctx.font = '10px monospace';
    ctx.fillText(
      color.hex.toUpperCase(),
      x + SWATCH_WIDTH / 2,
      SWATCH_HEIGHT + 26,
      SWATCH_WIDTH - 8
    );
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to generate PNG blob'));
        }
      },
      'image/png'
    );
  });
}
