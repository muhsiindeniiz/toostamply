import type { ExtractedColor } from '@/types/palette';

const SHADE_ROLES = new Set(['primary', 'secondary', 'accent']);

function hexToRgbChannels(hex: string): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function exportCssVars(colors: ExtractedColor[]): string {
  const lines: string[] = [];

  for (const color of colors) {
    if (SHADE_ROLES.has(color.role)) {
      const shadeKeys = Object.keys(color.shades)
        .map(Number)
        .sort((a, b) => a - b);

      for (const shade of shadeKeys) {
        const shadeHex = color.shades[shade];
        lines.push(`  --color-${color.role}-${shade}: ${shadeHex};`);
        lines.push(`  --color-${color.role}-${shade}-rgb: ${hexToRgbChannels(shadeHex)};`);
      }

      lines.push(`  --color-${color.role}: ${color.hex};`);
      lines.push(`  --color-${color.role}-rgb: ${hexToRgbChannels(color.hex)};`);
    } else {
      lines.push(`  --color-${color.role}: ${color.hex};`);
      lines.push(`  --color-${color.role}-rgb: ${hexToRgbChannels(color.hex)};`);
    }

    lines.push('');
  }

  return `:root {
${lines.join('\n').trimEnd()}
}
`;
}
