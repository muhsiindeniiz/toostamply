export function getColorName(hsl: { h: number; s: number; l: number }): string {
  const { h, s, l } = hsl;

  // Achromatic colors (saturation < 10%)
  if (s < 10) {
    if (l > 95) return 'White';
    if (l > 90) return 'Snow';
    if (l > 75) return 'Silver';
    if (l > 50) return 'Gray';
    if (l > 25) return 'Charcoal';
    if (l > 10) return 'Onyx';
    return 'Black';
  }

  // Near-neutral colors (saturation 10-25%)
  if (s < 25) {
    if (l > 90) return 'Ivory';
    if (l > 80) return 'Cream';
    if (h >= 30 && h < 90) return 'Stone';
    if (h >= 90 && h < 210) return 'Cool Gray';
    if (h >= 210 && h < 270) return 'Slate';
    if (h >= 270 && h < 330) return 'Ash';
    return 'Warm Gray';
  }

  // Chromatic colors (saturation > 25%)
  const baseName = getHueBaseName(h);
  const prefix = getLightnessPrefix(l);

  if (prefix) {
    return `${prefix} ${baseName}`;
  }
  return baseName;
}

function getLightnessPrefix(l: number): string | null {
  if (l < 30) return 'Deep';
  if (l < 40) return 'Dark';
  if (l >= 40 && l <= 60) return null;
  if (l <= 75) return 'Light';
  if (l <= 90) return 'Pale';
  return 'Pastel';
}

function getHueBaseName(h: number): string {
  // Normalize hue to 0-360
  const hue = ((h % 360) + 360) % 360;

  // Red range: 0-15 and 345-360
  if (hue < 15 || hue >= 345) {
    const variants = ['Crimson', 'Ruby', 'Coral', 'Rose'];
    const pos = hue < 15 ? hue : hue - 345;
    const range = 30; // 15 + 15
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Orange range: 15-45
  if (hue < 45) {
    const variants = ['Amber', 'Tangerine', 'Burnt Orange', 'Peach'];
    const pos = hue - 15;
    const range = 30;
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Yellow range: 45-75
  if (hue < 75) {
    const variants = ['Golden', 'Saffron', 'Lemon', 'Honey'];
    const pos = hue - 45;
    const range = 30;
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Green range: 75-150
  if (hue < 150) {
    const variants = ['Lime', 'Sage', 'Emerald', 'Forest', 'Mint'];
    const pos = hue - 75;
    const range = 75;
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Cyan range: 150-195
  if (hue < 195) {
    const variants = ['Teal', 'Seafoam', 'Aqua', 'Cyan'];
    const pos = hue - 150;
    const range = 45;
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Blue range: 195-255
  if (hue < 255) {
    const variants = ['Ocean', 'Azure', 'Cobalt', 'Sky', 'Steel Blue'];
    const pos = hue - 195;
    const range = 60;
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Purple range: 255-290
  if (hue < 290) {
    const variants = ['Violet', 'Indigo', 'Royal Purple', 'Amethyst'];
    const pos = hue - 255;
    const range = 35;
    return variants[Math.floor((pos / range) * variants.length) % variants.length];
  }

  // Magenta range: 290-345
  const variants = ['Plum', 'Magenta', 'Fuchsia', 'Berry', 'Mauve'];
  const pos = hue - 290;
  const range = 55;
  return variants[Math.floor((pos / range) * variants.length) % variants.length];
}
