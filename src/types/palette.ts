export interface ExtractedColor {
  id: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
  name: string;
  role: ColorRole;
  population: number;
  locked: boolean;
  shades: Record<number, string>;
}

export type ColorRole =
  | 'primary' | 'secondary' | 'accent'
  | 'background' | 'surface' | 'text'
  | 'muted' | 'neutral';

export const COLOR_ROLES: ColorRole[] = [
  'primary', 'secondary', 'accent', 'background',
  'surface', 'text', 'muted', 'neutral'
];

export type ExportFormat =
  | 'tailwind-v3' | 'tailwind-v4' | 'css-vars'
  | 'scss' | 'bootstrap' | 'flutter'
  | 'react-native' | 'swift' | 'json';

export type Algorithm = 'dominant' | 'vibrant' | 'muted' | 'all';

export type MockupView = 'dashboard' | 'landing' | 'cards';
export type MockupDevice = 'mobile' | 'tablet' | 'desktop';

export interface PaletteState {
  imageSource: string | null;
  imageName: string | null;
  imageDimensions: { w: number; h: number } | null;
  colors: ExtractedColor[];
  colorCount: 5 | 6 | 8 | 10;
  algorithm: Algorithm;
  activeFormat: ExportFormat;
  mockupView: MockupView;
  mockupDevice: MockupDevice;
  isExtracting: boolean;
}

export const defaultPaletteState: PaletteState = {
  imageSource: null,
  imageName: null,
  imageDimensions: null,
  colors: [],
  colorCount: 8,
  algorithm: 'dominant',
  activeFormat: 'tailwind-v3',
  mockupView: 'dashboard',
  mockupDevice: 'desktop',
  isExtracting: false,
};
