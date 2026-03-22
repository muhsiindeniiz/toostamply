export type GradientType = 'linear' | 'radial' | 'conic' | 'mesh' | 'animated';
export type ColorSpace = 'srgb' | 'hsl' | 'oklab' | 'oklch' | 'lch' | 'lab';
export type HuePath = 'shorter' | 'longer' | 'increasing' | 'decreasing';
export type EasingType = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'custom-bezier';
export type RadialShape = 'circle' | 'ellipse';
export type RadialSize = 'farthest-corner' | 'closest-corner' | 'farthest-side' | 'closest-side';
export type AnimationType = 'position-shift' | 'color-cycle' | 'angle-rotation' | 'full-morph';
export type MeshGridSize = '2x2' | '3x3' | '4x4';
export type PreviewTab = 'fullscreen' | 'ui' | 'browser' | 'device';
export type ExportTab = 'css' | 'tailwind-v3' | 'tailwind-v4' | 'scss' | 'svg' | 'png' | 'html';

export interface ColorStop {
  id: string;
  hex: string;
  position: number;
  opacity: number;
  easing: EasingType;
  bezierP1: { x: number; y: number };
  bezierP2: { x: number; y: number };
}

export interface MeshPoint {
  id: string;
  x: number;
  y: number;
  color: string;
}

export interface GradientState {
  type: GradientType;
  stops: ColorStop[];
  colorSpace: ColorSpace;
  huePath: HuePath;
  steps: number;
  useNativeColorMix: boolean;
  angle: number;
  radialShape: RadialShape;
  radialSize: RadialSize;
  radialX: number;
  radialY: number;
  repeating: boolean;
  repeatSize: number;
  meshPoints: MeshPoint[];
  meshGridSize: MeshGridSize;
  meshBlur: number;
  meshNoise: boolean;
  meshNoiseIntensity: number;
  animationType: AnimationType;
  animationDuration: number;
  animationTimingFunction: string;
  animationIterations: number | 'infinite';
  animationDirection: 'normal' | 'alternate';
  previewAspectRatio: string;
  exportSize: { w: number; h: number };
  activePreviewTab: PreviewTab;
  activeExportTab: ExportTab;
}

export interface GradientPreset {
  id: string;
  name: string;
  type: GradientType;
  stops: { hex: string; position: number }[];
  angle: number;
  colorSpace: ColorSpace;
  tags: string[];
  radialShape?: RadialShape;
  radialX?: number;
  radialY?: number;
  meshPoints?: MeshPoint[];
  meshBlur?: number;
}

export interface GradientHistoryEntry {
  id: string;
  timestamp: number;
  state: GradientState;
}

// Sub-tool types
export interface UIGradientItem {
  name: string;
  colors: string[];
  deg?: number;
}

export interface WebGradientItem {
  name: string;
  colors: { hex: string; pos: number }[];
  deg: number;
  description?: string;
}

export interface CoolHueItem {
  id: number;
  colors: string[];
  deg: number;
}

export interface GradientButtonItem {
  name: string;
  colors: string[];
}

function makeStop(hex: string, position: number): ColorStop {
  return {
    id: crypto.randomUUID(),
    hex,
    position,
    opacity: 100,
    easing: 'linear',
    bezierP1: { x: 0.42, y: 0 },
    bezierP2: { x: 0.58, y: 1 },
  };
}

export const defaultGradientState: GradientState = {
  type: 'linear',
  stops: [makeStop('#6366f1', 0), makeStop('#ec4899', 100)],
  colorSpace: 'oklch',
  huePath: 'shorter',
  steps: 12,
  useNativeColorMix: false,
  angle: 135,
  radialShape: 'circle',
  radialSize: 'farthest-corner',
  radialX: 50,
  radialY: 50,
  repeating: false,
  repeatSize: 20,
  meshPoints: [],
  meshGridSize: '3x3',
  meshBlur: 60,
  meshNoise: false,
  meshNoiseIntensity: 8,
  animationType: 'position-shift',
  animationDuration: 6,
  animationTimingFunction: 'ease',
  animationIterations: 'infinite',
  animationDirection: 'alternate',
  previewAspectRatio: '16:9',
  exportSize: { w: 1920, h: 1080 },
  activePreviewTab: 'fullscreen',
  activeExportTab: 'css',
};
