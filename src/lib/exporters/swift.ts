import type { ExtractedColor } from '@/types/palette';

export function exportSwift(colors: ExtractedColor[]): string {
  const lines: string[] = [];

  lines.push('import SwiftUI');
  lines.push('');

  // Hex initializer extension
  lines.push('// MARK: - Hex Initializer');
  lines.push('extension Color {');
  lines.push('    init(hex: String) {');
  lines.push('        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)');
  lines.push('        var int: UInt64 = 0');
  lines.push('        Scanner(string: hex).scanHexInt64(&int)');
  lines.push('        let r, g, b: UInt64');
  lines.push('        (r, g, b) = (int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)');
  lines.push('        self.init(');
  lines.push('            .sRGB,');
  lines.push('            red: Double(r) / 255,');
  lines.push('            green: Double(g) / 255,');
  lines.push('            blue: Double(b) / 255,');
  lines.push('            opacity: 1');
  lines.push('        )');
  lines.push('    }');
  lines.push('}');
  lines.push('');

  // Color palette extension
  lines.push('// MARK: - Color Palette');
  lines.push('extension Color {');

  for (const color of colors) {
    lines.push(`    /// ${color.name} - ${color.role}`);
    lines.push(`    static let ${color.role} = Color(hex: "${color.hex}")`);
    lines.push('');
  }

  lines.push('}');
  lines.push('');

  return lines.join('\n');
}
