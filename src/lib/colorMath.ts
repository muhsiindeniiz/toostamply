/**
 * Color conversion + harmony helpers for the /color/:hex utility pages.
 * Builds on existing helpers in shadeGenerator (hexToHsl/hslToHex) and
 * colorExtractor (hexToRgb). Pure functions, no DOM — safe at build time.
 */
import { hexToHsl, hslToHex } from '@/lib/shadeGenerator';
import { hexToRgb } from '@/lib/colorExtractor';

export function normalizeHex(input: string): string | null {
  let h = input.trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{3}$/.test(h)) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/.test(h)) return null;
  return h;
}

export function rgbString(hex: string): string {
  const { r, g, b } = hexToRgb('#' + hex.replace(/^#/, ''));
  return `rgb(${r}, ${g}, ${b})`;
}

export function hslString(hex: string): string {
  const { h, s, l } = hexToHsl('#' + hex.replace(/^#/, ''));
  return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}

/** CMYK approximation from RGB (print reference). */
export function cmykString(hex: string): string {
  const { r, g, b } = hexToRgb('#' + hex.replace(/^#/, ''));
  const rr = r / 255, gg = g / 255, bb = b / 255;
  const k = 1 - Math.max(rr, gg, bb);
  if (k === 1) return 'cmyk(0%, 0%, 0%, 100%)';
  const c = (1 - rr - k) / (1 - k);
  const m = (1 - gg - k) / (1 - k);
  const y = (1 - bb - k) / (1 - k);
  return `cmyk(${Math.round(c * 100)}%, ${Math.round(m * 100)}%, ${Math.round(y * 100)}%, ${Math.round(k * 100)}%)`;
}

function rotate(hex: string, deg: number): string {
  const { h, s, l } = hexToHsl('#' + hex.replace(/^#/, ''));
  return hslToHex((h + deg + 360) % 360, s, l).replace(/^#/, '');
}

export interface Harmonies {
  complementary: string[];
  analogous: string[];
  triadic: string[];
  splitComplementary: string[];
  tetradic: string[];
  monochromatic: string[];
}

export function getHarmonies(hex: string): Harmonies {
  const base = hex.replace(/^#/, '');
  const { h, s, l } = hexToHsl('#' + base);
  const mono = (dl: number) => hslToHex(h, s, Math.max(0, Math.min(100, l + dl))).replace(/^#/, '');
  return {
    complementary: [base, rotate(base, 180)],
    analogous: [rotate(base, -30), base, rotate(base, 30)],
    triadic: [base, rotate(base, 120), rotate(base, 240)],
    splitComplementary: [base, rotate(base, 150), rotate(base, 210)],
    tetradic: [base, rotate(base, 90), rotate(base, 180), rotate(base, 270)],
    monochromatic: [mono(-30), mono(-15), base, mono(15), mono(30)],
  };
}

/** Choose black or white text for best contrast on a given background. */
export function readableTextColor(hex: string): '#000000' | '#ffffff' {
  const { r, g, b } = hexToRgb('#' + hex.replace(/^#/, ''));
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.55 ? '#000000' : '#ffffff';
}
