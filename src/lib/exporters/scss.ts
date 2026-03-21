import type { ExtractedColor } from '@/types/palette';

const SHADE_ROLES = new Set(['primary', 'secondary', 'accent']);

export function exportScss(colors: ExtractedColor[]): string {
  const variableLines: string[] = [];
  const mapLines: string[] = [];
  const cssVarLines: string[] = [];

  for (const color of colors) {
    variableLines.push(`$color-${color.role}: ${color.hex};`);

    if (SHADE_ROLES.has(color.role)) {
      const shadeEntries: string[] = [];
      const shadeKeys = Object.keys(color.shades)
        .map(Number)
        .sort((a, b) => a - b);

      for (const shade of shadeKeys) {
        const shadeHex = color.shades[shade];
        variableLines.push(`$color-${color.role}-${shade}: ${shadeHex};`);
        shadeEntries.push(`  ${shade}: ${shadeHex}`);
      }

      mapLines.push(
        `$${color.role}-shades: (\n${shadeEntries.join(',\n')}\n);`
      );
    }
  }

  cssVarLines.push(':root {');
  for (const color of colors) {
    cssVarLines.push(`  --color-#{$color-${color.role}}: $color-${color.role};`);
  }
  cssVarLines.push('');

  for (const color of colors) {
    if (SHADE_ROLES.has(color.role)) {
      cssVarLines.push(`  @each $shade, $value in $${color.role}-shades {`);
      cssVarLines.push(`    --color-${color.role}-#{$shade}: #{$value};`);
      cssVarLines.push('  }');
      cssVarLines.push('');
    }
  }

  cssVarLines.push('}');

  return `// ============================================
// Color Variables
// ============================================

${variableLines.join('\n')}

// ============================================
// Shade Maps
// ============================================

${mapLines.join('\n\n')}

// ============================================
// CSS Custom Properties
// ============================================

${cssVarLines.join('\n')}
`;
}
