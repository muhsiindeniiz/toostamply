import type { DotStyle, CornerSquareStyle, CornerDotStyle } from '@/types/qrCode';

export interface QRTemplate {
  name: string;
  dotColor: string;
  bgColor: string;
  dotStyle: DotStyle;
  cornerSquare: CornerSquareStyle;
  cornerDot: CornerDotStyle;
  gradientEnabled: boolean;
  gradientColor2?: string;
  gradientDirection?: 'horizontal' | 'vertical' | 'diagonal' | 'radial';
}

export const qrTemplates: QRTemplate[] = [
  {
    name: 'Classic',
    dotColor: '#000000',
    bgColor: '#ffffff',
    dotStyle: 'square',
    cornerSquare: 'square',
    cornerDot: 'square',
    gradientEnabled: false,
  },
  {
    name: 'Ocean',
    dotColor: '#0369a1',
    bgColor: '#f0f9ff',
    dotStyle: 'rounded',
    cornerSquare: 'extra-rounded',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
  {
    name: 'Forest',
    dotColor: '#166534',
    bgColor: '#f0fdf4',
    dotStyle: 'dots',
    cornerSquare: 'dot',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
  {
    name: 'Midnight',
    dotColor: '#ffffff',
    bgColor: '#0f172a',
    dotStyle: 'rounded',
    cornerSquare: 'extra-rounded',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
  {
    name: 'Sunset',
    dotColor: '#f97316',
    bgColor: '#fff7ed',
    dotStyle: 'extra-rounded',
    cornerSquare: 'dot',
    cornerDot: 'dot',
    gradientEnabled: true,
    gradientColor2: '#db2777',
    gradientDirection: 'diagonal',
  },
  {
    name: 'Royal',
    dotColor: '#7c3aed',
    bgColor: '#fdf4ff',
    dotStyle: 'classy-rounded',
    cornerSquare: 'extra-rounded',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
  {
    name: 'Mono',
    dotColor: '#18181b',
    bgColor: '#fafafa',
    dotStyle: 'classy',
    cornerSquare: 'square',
    cornerDot: 'square',
    gradientEnabled: false,
  },
  {
    name: 'Coral',
    dotColor: '#e11d48',
    bgColor: '#fff1f2',
    dotStyle: 'dots',
    cornerSquare: 'dot',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
  {
    name: 'Slate',
    dotColor: '#334155',
    bgColor: '#f8fafc',
    dotStyle: 'rounded',
    cornerSquare: 'extra-rounded',
    cornerDot: 'dot',
    gradientEnabled: true,
    gradientColor2: '#0891b2',
    gradientDirection: 'diagonal',
  },
  {
    name: 'Gold',
    dotColor: '#92400e',
    bgColor: '#fffbeb',
    dotStyle: 'classy-rounded',
    cornerSquare: 'extra-rounded',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
  {
    name: 'Neon',
    dotColor: '#06b6d4',
    bgColor: '#0f172a',
    dotStyle: 'extra-rounded',
    cornerSquare: 'dot',
    cornerDot: 'dot',
    gradientEnabled: true,
    gradientColor2: '#8b5cf6',
    gradientDirection: 'diagonal',
  },
  {
    name: 'Brand',
    dotColor: '#18181b',
    bgColor: '#ffffff',
    dotStyle: 'rounded',
    cornerSquare: 'extra-rounded',
    cornerDot: 'dot',
    gradientEnabled: false,
  },
];
