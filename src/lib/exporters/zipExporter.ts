import type { ExtractedColor } from '@/types/palette';
import JSZip from 'jszip';
import { exportTailwindV3 } from './tailwindV3';
import { exportTailwindV4 } from './tailwindV4';
import { exportCssVars } from './cssVars';
import { exportScss } from './scss';
import { exportBootstrap } from './bootstrap';
import { exportFlutter } from './flutter';
import { exportReactNative } from './reactNative';
import { exportSwift } from './swift';
import { exportJson } from './jsonExport';
import { generatePalettePng } from './paletteImage';

export async function exportZip(colors: ExtractedColor[]): Promise<Blob> {
  const zip = new JSZip();

  zip.file('tailwind-v3.config.js', exportTailwindV3(colors));
  zip.file('tailwind-v4.css', exportTailwindV4(colors));
  zip.file('css-variables.css', exportCssVars(colors));
  zip.file('_colors.scss', exportScss(colors));
  zip.file('bootstrap-override.scss', exportBootstrap(colors));
  zip.file('colors.dart', exportFlutter(colors));
  zip.file('colors.js', exportReactNative(colors));
  zip.file('ColorPalette.swift', exportSwift(colors));
  zip.file('palette.json', exportJson(colors));

  const pngBlob = await generatePalettePng(colors);
  zip.file('palette.png', pngBlob);

  return zip.generateAsync({ type: 'blob' });
}
