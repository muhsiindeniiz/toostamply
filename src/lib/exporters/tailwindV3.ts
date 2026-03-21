import type { ExtractedColor } from '@/types/palette';

const SHADE_ROLES = new Set(['primary', 'secondary', 'accent']);

export function exportTailwindV3(colors: ExtractedColor[]): string {
  const colorEntries: string[] = [];

  for (const color of colors) {
    if (SHADE_ROLES.has(color.role)) {
      const shadeLines: string[] = [];
      const shadeKeys = Object.keys(color.shades)
        .map(Number)
        .sort((a, b) => a - b);

      for (const shade of shadeKeys) {
        shadeLines.push(`          ${shade}: '${color.shades[shade]}',`);
      }

      shadeLines.push(`          DEFAULT: '${color.hex}',`);

      colorEntries.push(
        `        '${color.role}': {\n${shadeLines.join('\n')}\n        },`
      );
    } else {
      colorEntries.push(`        '${color.role}': '${color.hex}',`);
    }
  }

  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
${colorEntries.join('\n')}
      },
    },
  },
};
`;
}
