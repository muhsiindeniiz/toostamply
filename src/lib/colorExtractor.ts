import type { ExtractedColor, Algorithm } from '@/types/palette';
import { getColorName } from './colorNamer';
import { assignRoles } from './roleAssigner';
import { generateShades } from './shadeGenerator';

export async function extractColors(
  imageSource: File | string,
  count: number,
  algorithm: Algorithm
): Promise<ExtractedColor[]> {
  const imageData = await loadImageToCanvas(imageSource);
  const pixels = getPixelsFromImageData(imageData, algorithm);
  const quantized = medianCut(pixels, count);

  // Sort by population descending
  quantized.sort((a, b) => b[3] - a[3]);

  // Build ExtractedColor objects
  const colors: ExtractedColor[] = quantized.map(([r, g, b, population]) => {
    const hex = rgbToHex(r, g, b);
    const hsl = rgbToHsl(r, g, b);
    return {
      id: crypto.randomUUID(),
      hex,
      rgb: { r, g, b },
      hsl,
      name: getColorName(hsl),
      role: 'neutral' as const,
      population,
      locked: false,
      shades: generateShades(hex),
    };
  });

  return assignRoles(colors);
}

async function loadImageToCanvas(source: File | string): Promise<ImageData> {
  const img = new Image();
  img.crossOrigin = 'anonymous';

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load image'));
    if (source instanceof File) {
      img.src = URL.createObjectURL(source);
    } else {
      img.src = source;
    }
  });

  const maxSize = 200;
  let width = img.naturalWidth;
  let height = img.naturalHeight;

  if (width > maxSize || height > maxSize) {
    const scale = maxSize / Math.max(width, height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get canvas context');

  ctx.drawImage(img, 0, 0, width, height);

  if (source instanceof File) {
    URL.revokeObjectURL(img.src);
  }

  return ctx.getImageData(0, 0, width, height);
}

function getPixelsFromImageData(
  imageData: ImageData,
  algorithm: Algorithm
): number[][] {
  const { data } = imageData;
  const pixels: number[][] = [];

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    // Skip transparent pixels
    if (a < 128) continue;

    let weight = 1;

    if (algorithm === 'vibrant' || algorithm === 'muted' || algorithm === 'all') {
      const hsl = rgbToHsl(r, g, b);
      const saturation = hsl.s / 100;

      if (algorithm === 'vibrant') {
        weight = saturation * saturation + 0.1;
      } else if (algorithm === 'muted') {
        weight = (1 - saturation) * (1 - saturation) + 0.1;
      } else {
        // 'all': balanced mix
        weight = 0.5 + 0.5 * saturation;
      }
    }

    // Add pixel with weight (repeat to represent weight in quantization)
    // Random jitter on repeats so regenerate produces varied results
    const jitter = Math.random() * 0.6 + 0.7; // 0.7–1.3
    const repeats = Math.max(1, Math.round(weight * 3 * jitter));
    for (let w = 0; w < repeats; w++) {
      pixels.push([r, g, b]);
    }
  }

  return pixels;
}

function medianCut(pixels: number[][], count: number): number[][] {
  if (pixels.length === 0) return [];
  if (count <= 1) return [averageBucket(pixels)];

  let buckets: number[][][] = [pixels];

  while (buckets.length < count) {
    // Find the bucket with the greatest range to split
    let bestBucketIdx = 0;
    let bestRange = -1;
    let bestChannel = 0;

    for (let i = 0; i < buckets.length; i++) {
      const bucket = buckets[i];
      if (bucket.length < 2) continue;

      for (let ch = 0; ch < 3; ch++) {
        let min = 255;
        let max = 0;
        for (const px of bucket) {
          if (px[ch] < min) min = px[ch];
          if (px[ch] > max) max = px[ch];
        }
        const range = max - min;
        if (range > bestRange) {
          bestRange = range;
          bestBucketIdx = i;
          bestChannel = ch;
        }
      }
    }

    if (bestRange <= 0) break;

    const bucketToSplit = buckets[bestBucketIdx];
    bucketToSplit.sort((a, b) => a[bestChannel] - b[bestChannel]);
    const mid = Math.floor(bucketToSplit.length / 2);

    const left = bucketToSplit.slice(0, mid);
    const right = bucketToSplit.slice(mid);

    buckets.splice(bestBucketIdx, 1, left, right);
  }

  return buckets.map(bucket => averageBucket(bucket));
}

function averageBucket(pixels: number[][]): number[] {
  if (pixels.length === 0) return [0, 0, 0, 0];

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;

  for (const px of pixels) {
    rSum += px[0];
    gSum += px[1];
    bSum += px[2];
  }

  const len = pixels.length;
  return [
    Math.round(rSum / len),
    Math.round(gSum / len),
    Math.round(bSum / len),
    len,
  ];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (val: number) => {
    const hex = Math.max(0, Math.min(255, Math.round(val))).toString(16);
    return hex.length === 1 ? `0${hex}` : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl(
  r: number,
  g: number,
  b: number
): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l: l * 100 };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  if (max === rn) {
    h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  } else if (max === gn) {
    h = ((bn - rn) / d + 2) / 6;
  } else {
    h = ((rn - gn) / d + 4) / 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleaned = hex.replace('#', '');
  return {
    r: parseInt(cleaned.substring(0, 2), 16),
    g: parseInt(cleaned.substring(2, 4), 16),
    b: parseInt(cleaned.substring(4, 6), 16),
  };
}
