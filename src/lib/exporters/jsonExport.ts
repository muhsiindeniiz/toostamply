import type { ExtractedColor } from '@/types/palette';

function getLuminance(hex: string): number {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrast(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getLevel(ratio: number): string {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}

export function exportJson(colors: ExtractedColor[]): string {
  const colorsObj: Record<string, unknown> = {};

  for (const color of colors) {
    const contrastWhite = Math.round(getContrast(color.hex, '#FFFFFF') * 100) / 100;
    const contrastBlack = Math.round(getContrast(color.hex, '#000000') * 100) / 100;

    colorsObj[color.role] = {
      hex: color.hex,
      name: color.name,
      role: color.role,
      rgb: color.rgb,
      hsl: color.hsl,
      shades: color.shades,
      wcag: {
        contrastWhite: {
          ratio: contrastWhite,
          level: getLevel(contrastWhite),
        },
        contrastBlack: {
          ratio: contrastBlack,
          level: getLevel(contrastBlack),
        },
      },
    };
  }

  const output = {
    version: '1.0.0',
    meta: {
      generator: 'TooStamply Color Palette Generator',
      url: 'https://www.toostamply.com',
      exportedAt: new Date().toISOString(),
    },
    colors: colorsObj,
  };

  return JSON.stringify(output, null, 2) + '\n';
}
