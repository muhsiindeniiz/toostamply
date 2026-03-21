import type { ExtractedColor } from '@/types/palette';

const SHADE_ROLES = new Set(['primary', 'secondary', 'accent']);

export function exportReactNative(colors: ExtractedColor[]): string {
  const lines: string[] = [];

  lines.push('export const Colors = {');

  for (const color of colors) {
    lines.push(`  /** ${color.name} */`);
    lines.push(`  ${color.role}: '${color.hex}',`);
    lines.push('');
  }

  for (const color of colors) {
    if (SHADE_ROLES.has(color.role)) {
      const shadeKeys = Object.keys(color.shades)
        .map(Number)
        .sort((a, b) => a - b);

      lines.push(`  ${color.role}Shades: {`);
      for (const shade of shadeKeys) {
        lines.push(`    ${shade}: '${color.shades[shade]}',`);
      }
      lines.push('  },');
      lines.push('');
    }
  }

  lines.push('};');
  lines.push('');

  return lines.join('\n');
}
