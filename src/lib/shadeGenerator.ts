export function generateShades(hex: string): Record<number, string> {
  const { h, s, l } = hexToHsl(hex);

  const lightShadeTargets: Record<number, number> = {
    50: 97,
    100: 93,
    200: 86,
    300: 76,
    400: 64,
  };

  const darkShadeMultipliers: Record<number, number> = {
    600: 0.82,
    700: 0.65,
    800: 0.48,
    900: 0.32,
  };

  const shades: Record<number, string> = {};

  // Shade 500 is the base color
  shades[500] = hex.startsWith('#') ? hex : `#${hex}`;

  // Light shades (50-400): interpolate L toward targets, reduce S slightly
  for (const [shade, targetL] of Object.entries(lightShadeTargets)) {
    const shadeNum = Number(shade);
    const t = (500 - shadeNum) / 500; // how far from base toward lightest
    const newL = l + (targetL - l) * t;
    const newS = s - (s * 0.7) * t; // reduce toward 30% of base S
    shades[shadeNum] = hslToHex(h, Math.max(0, newS), Math.min(100, newL));
  }

  // Dark shades (600-900): interpolate L toward 10%, increase S slightly
  for (const [shade, mult] of Object.entries(darkShadeMultipliers)) {
    const shadeNum = Number(shade);
    const newL = l * mult;
    const t = (shadeNum - 500) / 400; // how far from base toward darkest
    const newS = Math.min(100, s + (s * 0.1) * t); // up to 110% of base S
    shades[shadeNum] = hslToHex(h, newS, Math.max(0, newL));
  }

  return shades;
}

export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const cleaned = hex.replace('#', '');
  const r = parseInt(cleaned.substring(0, 2), 16) / 255;
  const g = parseInt(cleaned.substring(2, 4), 16) / 255;
  const b = parseInt(cleaned.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l: l * 100 };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  if (max === r) {
    h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  } else if (max === g) {
    h = ((b - r) / d + 2) / 6;
  } else {
    h = ((r - g) / d + 4) / 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  const toHex = (val: number) => {
    const hex = Math.round((val + m) * 255).toString(16);
    return hex.length === 1 ? `0${hex}` : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
