import type { ExtractedColor } from '@/types/palette';

const SHADE_ROLES = new Set(['primary', 'secondary', 'accent']);

export function exportTailwindV4(colors: ExtractedColor[]): string {
  const lines: string[] = [];

  for (const color of colors) {
    if (SHADE_ROLES.has(color.role)) {
      const shadeKeys = Object.keys(color.shades)
        .map(Number)
        .sort((a, b) => a - b);

      for (const shade of shadeKeys) {
        lines.push(`  --color-${color.role}-${shade}: ${color.shades[shade]};`);
      }

      lines.push(`  --color-${color.role}: ${color.hex};`);
    } else {
      lines.push(`  --color-${color.role}: ${color.hex};`);
    }

    lines.push('');
  }

  return `@import "tailwindcss";

@theme {
${lines.join('\n').trimEnd()}
}
`;
}
