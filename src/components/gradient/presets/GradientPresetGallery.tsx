import { useState, useMemo } from 'react';
import { gradientPresets } from '@/lib/gradientPresets';
import type { GradientPreset, GradientState, ColorStop } from '@/types/gradient';
import { defaultGradientState } from '@/types/gradient';

interface GradientPresetGalleryProps {
  onLoad: (state: Partial<GradientState>) => void;
}

const categories = ['All', 'Linear', 'Radial', 'Conic', 'Mesh', 'Dark', 'Pastel', 'Neon', 'Sunset', 'Ocean', 'Brand'];

function presetToCSS(preset: GradientPreset): string {
  const stops = preset.stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
  if (preset.type === 'radial') {
    return `radial-gradient(circle at ${preset.radialX ?? 50}% ${preset.radialY ?? 50}%, ${stops})`;
  }
  if (preset.type === 'conic') {
    const degStops = preset.stops.map((s) => `${s.hex} ${Math.round(s.position * 3.6)}deg`).join(', ');
    return `conic-gradient(from ${preset.angle}deg, ${degStops})`;
  }
  return `linear-gradient(${preset.angle}deg, ${stops})`;
}

function presetToState(preset: GradientPreset): Partial<GradientState> {
  const stops: ColorStop[] = preset.stops.map((s) => ({
    id: crypto.randomUUID(),
    hex: s.hex,
    position: s.position,
    opacity: 100,
    easing: 'linear' as const,
    bezierP1: { x: 0.42, y: 0 },
    bezierP2: { x: 0.58, y: 1 },
  }));
  return {
    ...defaultGradientState,
    type: preset.type,
    stops,
    angle: preset.angle,
    colorSpace: preset.colorSpace,
    radialShape: preset.radialShape,
    radialX: preset.radialX ?? 50,
    radialY: preset.radialY ?? 50,
  };
}

export function GradientPresetGallery({ onLoad }: GradientPresetGalleryProps) {
  const [active, setActive] = useState('All');

  const filtered = useMemo(() => {
    if (active === 'All') return gradientPresets;
    const tag = active.toLowerCase();
    if (['linear', 'radial', 'conic', 'mesh'].includes(tag)) {
      return gradientPresets.filter((p) => p.type === tag);
    }
    return gradientPresets.filter((p) => p.tags.includes(tag));
  }, [active]);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Presets</p>
        <span className="text-[10px] bg-muted text-muted-foreground rounded-full px-1.5 py-0.5">{gradientPresets.length}</span>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-2 py-0.5 rounded-full text-xs whitespace-nowrap cursor-pointer ${
              active === cat ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        {filtered.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onLoad(presetToState(preset))}
            className="group relative aspect-square rounded-lg overflow-hidden border hover:ring-2 hover:ring-primary/50 transition-all cursor-pointer"
            style={{ background: presetToCSS(preset) }}
          >
            <span className="absolute bottom-0 inset-x-0 bg-black/40 text-white text-[9px] px-1.5 py-1 truncate opacity-0 group-hover:opacity-100 transition-opacity">
              {preset.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
