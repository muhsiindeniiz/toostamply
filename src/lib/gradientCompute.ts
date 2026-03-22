import chroma from 'chroma-js';
import type { ColorStop, GradientState, MeshPoint } from '@/types/gradient';

// ── Color interpolation ──
export function computeInterpolatedStops(
  stops: ColorStop[],
  colorSpace: string,
  _huePath: string,
  steps: number,
): string[] {
  if (stops.length < 2) return stops.map((s) => s.hex);
  const sorted = [...stops].sort((a, b) => a.position - b.position);
  const colors = sorted.map((s) => s.hex);
  const positions = sorted.map((s) => s.position / 100);

  // Map our color space to chroma-js mode
  const modeMap: Record<string, string> = {
    srgb: 'rgb',
    hsl: 'hsl',
    oklab: 'oklab',
    oklch: 'oklch',
    lch: 'lch',
    lab: 'lab',
  };
  const mode = modeMap[colorSpace] || 'oklch';

  try {
    const scale = chroma.scale(colors).domain(positions).mode(mode as 'rgb');
    const result: string[] = [];
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      result.push(scale(t).hex());
    }
    return result;
  } catch {
    // Fallback to simple lerp
    return stops.map((s) => s.hex);
  }
}

// ── CSS generators ──
function stopsToCSS(computedStops: string[]): string {
  return computedStops
    .map((hex, i) => {
      const pos = Math.round((i / (computedStops.length - 1)) * 100);
      return `${hex} ${pos}%`;
    })
    .join(', ');
}

export function generateLinearCSS(state: GradientState, computedStops: string[]): string {
  const prefix = state.repeating ? 'repeating-' : '';
  const angle = `${state.angle}deg`;
  return `${prefix}linear-gradient(${angle}, ${stopsToCSS(computedStops)})`;
}

export function generateRadialCSS(state: GradientState, computedStops: string[]): string {
  const prefix = state.repeating ? 'repeating-' : '';
  const shape = `${state.radialShape} ${state.radialSize}`;
  const pos = `at ${state.radialX}% ${state.radialY}%`;
  return `${prefix}radial-gradient(${shape} ${pos}, ${stopsToCSS(computedStops)})`;
}

export function generateConicCSS(state: GradientState, computedStops: string[]): string {
  const prefix = state.repeating ? 'repeating-' : '';
  const from = `from ${state.angle}deg`;
  const pos = `at ${state.radialX}% ${state.radialY}%`;
  const stopsStr = computedStops
    .map((hex, i) => {
      const deg = Math.round((i / (computedStops.length - 1)) * 360);
      return `${hex} ${deg}deg`;
    })
    .join(', ');
  return `${prefix}conic-gradient(${from} ${pos}, ${stopsStr})`;
}

export function generateGradientCSS(state: GradientState, computedStops: string[]): string {
  switch (state.type) {
    case 'linear':
    case 'animated':
      return generateLinearCSS(state, computedStops);
    case 'radial':
      return generateRadialCSS(state, computedStops);
    case 'conic':
      return generateConicCSS(state, computedStops);
    case 'mesh':
      return generateMeshCSS(state.meshPoints);
    default:
      return generateLinearCSS(state, computedStops);
  }
}

export function generateAnimatedCSS(state: GradientState): { keyframes: string; element: string } {
  const dur = state.animationDuration;
  const tf = state.animationTimingFunction;
  const iter = state.animationIterations;
  const dir = state.animationDirection;

  let kf = '';
  if (state.animationType === 'angle-rotation') {
    kf = `@keyframes gradientRotate {\n  0% { --angle: 0deg; }\n  100% { --angle: 360deg; }\n}`;
  } else {
    kf = `@keyframes gradientShift {\n  0% { background-position: 0% 50%; }\n  50% { background-position: 100% 50%; }\n  100% { background-position: 0% 50%; }\n}`;
  }

  const anim = state.animationType === 'angle-rotation'
    ? `animation: gradientRotate ${dur}s ${tf} ${iter} ${dir};\nbackground-size: 100% 100%;`
    : `animation: gradientShift ${dur}s ${tf} ${iter} ${dir};\nbackground-size: 200% 200%;`;

  return { keyframes: kf, element: anim };
}

// ── Mesh gradient ──
export function generateMeshSVG(points: MeshPoint[], blur: number, w = 1200, h = 630): string {
  const circles = points
    .map((p) => {
      const cx = Math.round((p.x / 100) * w);
      const cy = Math.round((p.y / 100) * h);
      const r = Math.max(w, h) * 0.4;
      return `    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.color}" opacity="0.8"/>`;
    })
    .join('\n');
  const blurVal = Math.round(blur * 1.5);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
  <defs>
    <filter id="blur">
      <feGaussianBlur stdDeviation="${blurVal}"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="${points[0]?.color || '#000'}"/>
  <g filter="url(#blur)">
${circles}
  </g>
</svg>`;
}

export function generateMeshCSS(points: MeshPoint[]): string {
  if (points.length === 0) return 'background: #1a1a2e;';
  const layers = points
    .map((p) => `radial-gradient(at ${p.x}% ${p.y}%, ${p.color} 0%, transparent 60%)`)
    .join(',\n    ');
  return `background:\n    ${layers};`;
}

// ── Full CSS export with fallback ──
export function generateFullCSS(state: GradientState, computedStops: string[]): string {
  if (state.type === 'mesh') {
    return `/* Mesh gradient (CSS radial approximation) */\n${generateMeshCSS(state.meshPoints)}`;
  }
  const main = generateGradientCSS(state, computedStops);
  const lines = [`background: ${main};`];

  if (state.useNativeColorMix && (state.colorSpace === 'oklch' || state.colorSpace === 'oklab')) {
    const sorted = [...state.stops].sort((a, b) => a.position - b.position);
    const nativeStops = sorted.map((s) => `${s.hex} ${s.position}%`).join(', ');
    const native = state.type === 'linear'
      ? `linear-gradient(in ${state.colorSpace}, ${state.angle}deg, ${nativeStops})`
      : state.type === 'radial'
        ? `radial-gradient(in ${state.colorSpace}, ${state.radialShape} ${state.radialSize} at ${state.radialX}% ${state.radialY}%, ${nativeStops})`
        : main;
    lines.unshift(`/* Modern browsers with ${state.colorSpace.toUpperCase()} support */\nbackground: ${native};\n\n/* Universal fallback */`);
  }

  if (state.type === 'animated') {
    const anim = generateAnimatedCSS(state);
    return `${anim.keyframes}\n\n.gradient {\n  ${lines.join('\n  ')}\n  ${anim.element}\n}`;
  }

  return lines.join('\n');
}

// ── Export helpers ──
export function generateTailwindV3(state: GradientState, computedStops: string[]): string {
  const css = generateGradientCSS(state, computedStops);
  return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      backgroundImage: {\n        'gradient-custom': '${css}',\n      },\n    },\n  },\n}\n\n// Usage: <div className="bg-gradient-custom" />`;
}

export function generateTailwindV4(state: GradientState, computedStops: string[]): string {
  const css = generateGradientCSS(state, computedStops);
  return `@import "tailwindcss";\n\n@theme {\n  --gradient-custom: ${css};\n}\n\n/* Usage: bg-[var(--gradient-custom)] */`;
}

export function generateSCSS(state: GradientState, computedStops: string[]): string {
  const sorted = [...state.stops].sort((a, b) => a.position - b.position);
  const vars = sorted.map((s, i) => `$gradient-color-${i + 1}: ${s.hex};`).join('\n');
  const css = generateGradientCSS(state, computedStops);
  return `${vars}\n\n@mixin gradient-custom() {\n  background: ${css};\n}\n\n.element {\n  @include gradient-custom();\n}`;
}

export function generateSVGExport(state: GradientState, computedStops: string[], w = 1200, h = 630): string {
  if (state.type === 'mesh') return generateMeshSVG(state.meshPoints, state.meshBlur, w, h);

  const stops = computedStops
    .map((hex, i) => {
      const offset = Math.round((i / (computedStops.length - 1)) * 100);
      return `      <stop offset="${offset}%" stop-color="${hex}"/>`;
    })
    .join('\n');

  if (state.type === 'radial') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">\n  <defs>\n    <radialGradient id="g" cx="${state.radialX}%" cy="${state.radialY}%">\n${stops}\n    </radialGradient>\n  </defs>\n  <rect width="${w}" height="${h}" fill="url(#g)"/>\n</svg>`;
  }

  const rad = (state.angle * Math.PI) / 180;
  const x2 = Math.round(50 + Math.cos(rad) * 50);
  const y2 = Math.round(50 + Math.sin(rad) * 50);
  const x1 = 100 - x2;
  const y1 = 100 - y2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">\n  <defs>\n    <linearGradient id="g" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">\n${stops}\n    </linearGradient>\n  </defs>\n  <rect width="${w}" height="${h}" fill="url(#g)"/>\n</svg>`;
}

export function generateHTMLExport(state: GradientState, computedStops: string[]): string {
  const css = generateGradientCSS(state, computedStops);
  let style = `width: 100%; height: 100%; background: ${css};`;
  let extra = '';
  if (state.type === 'animated') {
    const anim = generateAnimatedCSS(state);
    extra = `\n    ${anim.keyframes}\n    .gradient { ${anim.element} }`;
    style += ` background-size: 200% 200%; animation: gradientShift ${state.animationDuration}s ${state.animationTimingFunction} ${state.animationIterations} ${state.animationDirection};`;
  }
  return `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>CSS Gradient — TooStamply</title>\n  <style>\n    body { margin: 0; height: 100vh; }${extra}\n  </style>\n</head>\n<body>\n  <div class="gradient" style="${style}"></div>\n</body>\n</html>`;
}
