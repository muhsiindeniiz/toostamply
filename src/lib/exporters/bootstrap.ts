import type { ExtractedColor } from '@/types/palette';

function findByRole(colors: ExtractedColor[], role: string): ExtractedColor | undefined {
  return colors.find((c) => c.role === role);
}

export function exportBootstrap(colors: ExtractedColor[]): string {
  const lines: string[] = [];

  lines.push('// Bootstrap 5 SCSS Variable Overrides');
  lines.push('// Import this file before Bootstrap\'s SCSS');
  lines.push('');

  const primary = findByRole(colors, 'primary');
  const secondary = findByRole(colors, 'secondary');
  const accent = findByRole(colors, 'accent');
  const background = findByRole(colors, 'background');
  const surface = findByRole(colors, 'surface');
  const text = findByRole(colors, 'text');
  const muted = findByRole(colors, 'muted');
  const neutral = findByRole(colors, 'neutral');

  lines.push('// Core color overrides');
  if (primary) lines.push(`$primary: ${primary.hex};`);
  if (secondary) lines.push(`$secondary: ${secondary.hex};`);
  if (accent) lines.push(`$info: ${accent.hex};`);
  lines.push('');

  lines.push('// Body overrides');
  if (background) lines.push(`$body-bg: ${background.hex};`);
  if (text) lines.push(`$body-color: ${text.hex};`);
  lines.push('');

  lines.push('// Component overrides');
  if (surface) lines.push(`$card-bg: ${surface.hex};`);
  if (muted) lines.push(`$text-muted: ${muted.hex};`);
  if (neutral) lines.push(`$border-color: ${neutral.hex};`);
  lines.push('');

  const themeEntries: string[] = [];
  if (primary) themeEntries.push(`  "primary": $primary`);
  if (secondary) themeEntries.push(`  "secondary": $secondary`);
  if (accent) themeEntries.push(`  "info": $info`);

  if (themeEntries.length > 0) {
    lines.push('// Theme colors map');
    lines.push(`$theme-colors: (`);
    lines.push(themeEntries.join(',\n'));
    lines.push(');');
    lines.push('');
  }

  lines.push('// Import Bootstrap');
  lines.push('@import "bootstrap/scss/bootstrap";');
  lines.push('');

  return lines.join('\n');
}
