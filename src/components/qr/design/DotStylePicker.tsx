import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ColorPickerPopover } from '@/components/qr/design/ColorPickerPopover';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import type {
  QRState,
  ShapePreset,
  ShapeBorderStyle,
  ShapeCenterStyle,
  DotStyle,
  CornerSquareStyle,
  CornerDotStyle,
} from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

/** Each preset maps to a unique dot + cornerSquare + cornerDot combo */
interface PresetConfig {
  value: ShapePreset;
  label: string;
  dot: DotStyle;
  cornerSquare: CornerSquareStyle;
  cornerDot: CornerDotStyle;
}

const SHAPE_PRESETS: PresetConfig[] = [
  { value: 'classic',  label: 'Classic',  dot: 'square',         cornerSquare: 'square',        cornerDot: 'square' },
  { value: 'modern',   label: 'Modern',   dot: 'rounded',        cornerSquare: 'extra-rounded', cornerDot: 'dot' },
  { value: 'bubble',   label: 'Bubble',   dot: 'dots',           cornerSquare: 'dot',           cornerDot: 'dot' },
  { value: 'elegant',  label: 'Elegant',  dot: 'classy',         cornerSquare: 'square',        cornerDot: 'dot' },
  { value: 'luxury',   label: 'Luxury',   dot: 'classy-rounded', cornerSquare: 'extra-rounded', cornerDot: 'dot' },
  { value: 'soft',     label: 'Soft',     dot: 'extra-rounded',  cornerSquare: 'dot',           cornerDot: 'dot' },
  { value: 'retro',    label: 'Retro',    dot: 'classy',         cornerSquare: 'extra-rounded', cornerDot: 'square' },
  { value: 'minimal',  label: 'Minimal',  dot: 'square',         cornerSquare: 'dot',           cornerDot: 'dot' },
  { value: 'bold',     label: 'Bold',     dot: 'rounded',        cornerSquare: 'square',        cornerDot: 'square' },
  { value: 'tech',     label: 'Tech',     dot: 'extra-rounded',  cornerSquare: 'extra-rounded', cornerDot: 'extra-rounded' },
];

const BORDER_STYLES: { value: ShapeBorderStyle; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'solid', label: 'Solid' },
  { value: 'dashed', label: 'Dashed' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'double', label: 'Double' },
  { value: 'groove', label: 'Groove' },
  { value: 'ridge', label: 'Ridge' },
  { value: 'shadow', label: 'Shadow' },
  { value: 'glow', label: 'Glow' },
  { value: 'gradient-border', label: 'Gradient' },
];

const CENTER_STYLES: { value: ShapeCenterStyle; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'circle', label: 'Circle' },
  { value: 'rounded-square', label: 'Rounded Sq.' },
  { value: 'diamond', label: 'Diamond' },
  { value: 'hexagon', label: 'Hexagon' },
  { value: 'star', label: 'Star' },
  { value: 'heart', label: 'Heart' },
  { value: 'shield', label: 'Shield' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'cross', label: 'Cross' },
];

/* ── SVG Previews ── */

function ShapePreview({ preset, active }: { preset: PresetConfig; active: boolean }) {
  const cls = active ? 'ring-2 ring-primary' : 'ring-1 ring-border';

  // Draw 4 dots in preset style
  function dotAt(x: number, y: number, size: number): React.ReactNode {
    switch (preset.dot) {
      case 'square':
        return <rect x={x} y={y} width={size} height={size} fill="currentColor" />;
      case 'rounded':
        return <rect x={x} y={y} width={size} height={size} rx={size * 0.3} fill="currentColor" />;
      case 'dots':
        return <circle cx={x + size / 2} cy={y + size / 2} r={size / 2} fill="currentColor" />;
      case 'classy':
        return <rect x={x} y={y} width={size} height={size} fill="currentColor" />;
      case 'classy-rounded':
        return <path d={`M${x} ${y}h${size * 0.7}a${size * 0.3} ${size * 0.3} 0 0 1 ${size * 0.3} ${size * 0.3}v${size * 0.7}H${x}z`} fill="currentColor" />;
      case 'extra-rounded':
        return <rect x={x} y={y} width={size} height={size} rx={size / 2} fill="currentColor" />;
    }
  }

  // Draw corner square
  function cornerAt(x: number, y: number, size: number): React.ReactNode {
    const sw = 2;
    switch (preset.cornerSquare) {
      case 'square':
        return <rect x={x} y={y} width={size} height={size} stroke="currentColor" strokeWidth={sw} fill="none" />;
      case 'extra-rounded':
        return <rect x={x} y={y} width={size} height={size} rx={size * 0.35} stroke="currentColor" strokeWidth={sw} fill="none" />;
      case 'dot':
        return <circle cx={x + size / 2} cy={y + size / 2} r={size / 2} stroke="currentColor" strokeWidth={sw} fill="none" />;
    }
  }

  // Draw corner dot
  function cornerDotAt(x: number, y: number, size: number): React.ReactNode {
    switch (preset.cornerDot) {
      case 'square':
        return <rect x={x} y={y} width={size} height={size} fill="currentColor" />;
      case 'extra-rounded':
        return <rect x={x} y={y} width={size} height={size} rx={size * 0.35} fill="currentColor" />;
      case 'dot':
        return <circle cx={x + size / 2} cy={y + size / 2} r={size / 2} fill="currentColor" />;
    }
  }

  return (
    <div className={`flex flex-col items-center gap-1 p-1.5 rounded-lg cursor-pointer ${cls}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" className="text-foreground">
        {/* Top-left finder: corner square + corner dot */}
        {cornerAt(2, 2, 12)}
        {cornerDotAt(5, 5, 6)}
        {/* Data dots */}
        {dotAt(17, 3, 5)}
        {dotAt(24, 3, 5)}
        {dotAt(17, 10, 5)}
        {dotAt(24, 10, 5)}
        {dotAt(3, 17, 5)}
        {dotAt(10, 17, 5)}
        {dotAt(17, 17, 5)}
        {dotAt(24, 17, 5)}
        {dotAt(3, 24, 5)}
        {dotAt(10, 24, 5)}
        {dotAt(17, 24, 5)}
        {dotAt(24, 24, 5)}
        {dotAt(31, 17, 4)}
        {dotAt(31, 24, 4)}
      </svg>
    </div>
  );
}

function BorderPreview({ type, active }: { type: ShapeBorderStyle; active: boolean }) {
  const cls = active ? 'ring-2 ring-primary' : 'ring-1 ring-border';

  let inner: React.ReactNode;
  switch (type) {
    case 'none':
      inner = <rect x="6" y="6" width="20" height="20" rx="3" fill="currentColor" opacity={0.15} />;
      break;
    case 'solid':
      inner = <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />;
      break;
    case 'dashed':
      inner = <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />;
      break;
    case 'dotted':
      inner = <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="1.5 2" strokeLinecap="round" />;
      break;
    case 'double':
      inner = (
        <>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="8" y="8" width="16" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </>
      );
      break;
    case 'groove':
      inner = (
        <>
          <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" opacity={0.3} />
          <rect x="5" y="5" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity={0.8} />
        </>
      );
      break;
    case 'ridge':
      inner = (
        <>
          <rect x="5" y="5" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity={0.4} />
          <rect x="7" y="7" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2" opacity={0.9} />
        </>
      );
      break;
    case 'shadow':
      inner = (
        <>
          <rect x="8" y="8" width="20" height="20" rx="3" fill="currentColor" opacity={0.15} />
          <rect x="5" y="5" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        </>
      );
      break;
    case 'glow':
      inner = (
        <>
          <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="3" opacity={0.2} />
          <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={0.8} />
        </>
      );
      break;
    case 'gradient-border':
      inner = (
        <>
          <defs>
            <linearGradient id="gb-prev" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity={1} />
              <stop offset="100%" stopColor="currentColor" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="url(#gb-prev)" strokeWidth="2.5" />
        </>
      );
      break;
  }

  return (
    <div className={`flex flex-col items-center gap-1 p-1.5 rounded-lg cursor-pointer ${cls}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" className="text-foreground">
        {inner}
      </svg>
    </div>
  );
}

function CenterPreview({ type, active }: { type: ShapeCenterStyle; active: boolean }) {
  const cls = active ? 'ring-2 ring-primary' : 'ring-1 ring-border';

  let shape: React.ReactNode;
  switch (type) {
    case 'default':
      shape = <rect x="8" y="8" width="16" height="16" rx="2" fill="currentColor" />;
      break;
    case 'circle':
      shape = <circle cx="16" cy="16" r="8" fill="currentColor" />;
      break;
    case 'rounded-square':
      shape = <rect x="8" y="8" width="16" height="16" rx="5" fill="currentColor" />;
      break;
    case 'diamond':
      shape = <path d="M16 6 L26 16 L16 26 L6 16 Z" fill="currentColor" />;
      break;
    case 'hexagon':
      shape = <path d={hexPath(16, 16, 10)} fill="currentColor" />;
      break;
    case 'star':
      shape = <path d={starPath(16, 16, 5, 10)} fill="currentColor" />;
      break;
    case 'heart':
      shape = <path d={heartPath(16, 17, 9)} fill="currentColor" />;
      break;
    case 'shield':
      shape = <path d="M16 5 L26 10 L26 18 Q26 26 16 28 Q6 26 6 18 L6 10 Z" fill="currentColor" />;
      break;
    case 'cloud':
      shape = (
        <>
          <circle cx="13" cy="18" r="6" fill="currentColor" />
          <circle cx="20" cy="18" r="5" fill="currentColor" />
          <circle cx="16" cy="13" r="5" fill="currentColor" />
          <circle cx="10" cy="16" r="4" fill="currentColor" />
          <circle cx="22" cy="16" r="4" fill="currentColor" />
        </>
      );
      break;
    case 'cross':
      shape = <path d="M12 6 H20 V12 H26 V20 H20 V26 H12 V20 H6 V12 H12 Z" fill="currentColor" />;
      break;
  }

  return (
    <div className={`flex flex-col items-center gap-1 p-1.5 rounded-lg cursor-pointer ${cls}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" className="text-foreground">
        {shape}
      </svg>
    </div>
  );
}

/* ── Helpers ── */

function starPath(cx: number, cy: number, innerR: number, outerR: number): string {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)} `;
  }
  return d + 'Z';
}

function heartPath(cx: number, cy: number, size: number): string {
  const s = size / 5;
  return `M${cx} ${cy + s * 3} Q${cx - s * 5} ${cy - s} ${cx} ${cy - s * 2} Q${cx + s * 5} ${cy - s} ${cx} ${cy + s * 3}Z`;
}

function hexPath(cx: number, cy: number, r: number): string {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)} `;
  }
  return d + 'Z';
}

/* ── Main Component ── */

export function DotStylePicker({ state, update }: Props) {
  const [openShape, setOpenShape] = useState(true);
  const [openBorder, setOpenBorder] = useState(false);
  const [openCenter, setOpenCenter] = useState(false);

  const applyPreset = (p: PresetConfig) => {
    update({
      activeShapePreset: p.value,
      dotStyle: p.dot,
      cornerSquareStyle: p.cornerSquare,
      cornerDotStyle: p.cornerDot,
    });
  };

  return (
    <div className="space-y-2">
      {/* Shape Presets */}
      <div className="border rounded-lg">
        <button
          className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
          onClick={() => setOpenShape(!openShape)}
        >
          Shape
          <ChevronDown className={`h-4 w-4 transition-transform ${openShape ? '' : '-rotate-90'}`} />
        </button>
        <div className="grid transition-all" style={{ gridTemplateRows: openShape ? '1fr' : '0fr' }}>
          <div className="overflow-hidden">
            <div className="px-3 pb-3">
              <div className="grid grid-cols-5 gap-2 p-0.5">
                {SHAPE_PRESETS.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => applyPreset(p)}
                    className="text-center"
                  >
                    <ShapePreview preset={p} active={state.activeShapePreset === p.value} />
                    <span className="text-[10px] text-muted-foreground leading-tight block mt-0.5">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shape Border */}
      <div className="border rounded-lg">
        <button
          className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
          onClick={() => setOpenBorder(!openBorder)}
        >
          Shape Border
          <ChevronDown className={`h-4 w-4 transition-transform ${openBorder ? '' : '-rotate-90'}`} />
        </button>
        <div className="grid transition-all" style={{ gridTemplateRows: openBorder ? '1fr' : '0fr' }}>
          <div className="overflow-hidden">
            <div className="px-3 pb-3 space-y-3">
              <div className="grid grid-cols-5 gap-2 p-0.5">
                {BORDER_STYLES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => update({ shapeBorderStyle: s.value })}
                    className="text-center"
                  >
                    <BorderPreview type={s.value} active={state.shapeBorderStyle === s.value} />
                    <span className="text-[10px] text-muted-foreground leading-tight block mt-0.5">{s.label}</span>
                  </button>
                ))}
              </div>

              {state.shapeBorderStyle !== 'none' && (
                <>
                  <ColorPickerPopover
                    label="Border color"
                    color={state.shapeBorderColor}
                    onChange={(c) => update({ shapeBorderColor: c })}
                    presets={['#000000', '#1e293b', '#1d4ed8', '#7c3aed', '#db2777', '#dc2626', '#d97706', '#059669', '#0891b2', '#374151', '#ffffff', '#18181b']}
                  />
                  <div>
                    <Label className="text-sm">Border width ({state.shapeBorderWidth}px)</Label>
                    <Slider
                      min={1}
                      max={6}
                      step={1}
                      value={[state.shapeBorderWidth]}
                      onValueChange={(v) => update({ shapeBorderWidth: Array.isArray(v) ? v[0] : v })}
                      className="mt-1"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Center Style */}
      <div className="border rounded-lg">
        <button
          className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
          onClick={() => setOpenCenter(!openCenter)}
        >
          Center Style
          <ChevronDown className={`h-4 w-4 transition-transform ${openCenter ? '' : '-rotate-90'}`} />
        </button>
        <div className="grid transition-all" style={{ gridTemplateRows: openCenter ? '1fr' : '0fr' }}>
          <div className="overflow-hidden">
            <div className="px-3 pb-3">
              <div className="grid grid-cols-5 gap-2 p-0.5">
                {CENTER_STYLES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => update({ shapeCenterStyle: s.value })}
                    className="text-center"
                  >
                    <CenterPreview type={s.value} active={state.shapeCenterStyle === s.value} />
                    <span className="text-[10px] text-muted-foreground leading-tight block mt-0.5">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
