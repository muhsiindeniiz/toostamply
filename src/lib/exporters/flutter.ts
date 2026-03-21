import type { ExtractedColor } from '@/types/palette';

function hexToFlutterColor(hex: string): string {
  const h = hex.replace('#', '');
  return `Color(0xFF${h.toUpperCase()})`;
}

function hexToInt(hex: string): string {
  const h = hex.replace('#', '');
  return `0xFF${h.toUpperCase()}`;
}

function findByRole(colors: ExtractedColor[], role: string): ExtractedColor | undefined {
  return colors.find((c) => c.role === role);
}

export function exportFlutter(colors: ExtractedColor[]): string {
  const lines: string[] = [];

  lines.push("import 'package:flutter/material.dart';");
  lines.push('');
  lines.push('class AppColors {');
  lines.push('  AppColors._();');
  lines.push('');

  for (const color of colors) {
    lines.push(`  /// ${color.name} - ${color.role}`);
    lines.push(`  static const Color ${color.role} = ${hexToFlutterColor(color.hex)};`);
    lines.push('');
  }

  const primary = findByRole(colors, 'primary');
  if (primary) {
    const shadeKeys = Object.keys(primary.shades)
      .map(Number)
      .sort((a, b) => a - b);

    lines.push('  /// Primary color swatch for MaterialApp');
    lines.push('  static const MaterialColor primarySwatch = MaterialColor(');
    lines.push(`    ${hexToInt(primary.hex)},`);
    lines.push('    <int, Color>{');

    for (const shade of shadeKeys) {
      lines.push(`      ${shade}: ${hexToFlutterColor(primary.shades[shade])},`);
    }

    lines.push('    },');
    lines.push('  );');
    lines.push('');
  }

  const background = findByRole(colors, 'background');
  const surface = findByRole(colors, 'surface');
  const text = findByRole(colors, 'text');

  lines.push('  /// App ThemeData');
  lines.push('  static ThemeData get theme => ThemeData(');
  if (primary) {
    lines.push('    primarySwatch: primarySwatch,');
    lines.push(`    primaryColor: ${hexToFlutterColor(primary.hex)},`);
  }
  if (background) {
    lines.push(`    scaffoldBackgroundColor: ${hexToFlutterColor(background.hex)},`);
  }
  if (surface || background) {
    const cardColor = surface ?? background;
    lines.push(`    cardColor: ${hexToFlutterColor(cardColor!.hex)},`);
  }
  if (text) {
    lines.push('    textTheme: const TextTheme(');
    lines.push(`      bodyLarge: TextStyle(color: ${hexToFlutterColor(text.hex)}),`);
    lines.push(`      bodyMedium: TextStyle(color: ${hexToFlutterColor(text.hex)}),`);
    lines.push('    ),');
  }
  lines.push('  );');

  lines.push('}');
  lines.push('');

  return lines.join('\n');
}
