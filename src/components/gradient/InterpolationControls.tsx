import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import type { ColorSpace, HuePath, GradientState } from '@/types/gradient';

interface InterpolationControlsProps {
  state: GradientState;
  update: (partial: Partial<GradientState>) => void;
  srgbCSS: string;
  selectedCSS: string;
}

const colorSpaces: { value: ColorSpace; label: string }[] = [
  { value: 'srgb', label: 'sRGB' },
  { value: 'hsl', label: 'HSL' },
  { value: 'oklab', label: 'OKLab' },
  { value: 'oklch', label: 'OKLCH' },
  { value: 'lch', label: 'LCH' },
  { value: 'lab', label: 'LAB' },
];

const huePaths: { value: HuePath; label: string }[] = [
  { value: 'shorter', label: 'Shorter' },
  { value: 'longer', label: 'Longer' },
  { value: 'increasing', label: 'Increasing' },
  { value: 'decreasing', label: 'Decreasing' },
];

export function InterpolationControls({ state, update, srgbCSS, selectedCSS }: InterpolationControlsProps) {
  const showHuePath = ['oklch', 'lch', 'hsl'].includes(state.colorSpace);

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Interpolation</p>

      {/* Color space comparison strip */}
      <div className="space-y-1">
        <div className="flex gap-2">
          <div className="flex-1">
            <div className="h-6 rounded" style={{ background: srgbCSS }} />
            <span className="text-[10px] text-muted-foreground">sRGB</span>
          </div>
          <div className="flex-1">
            <div className="h-6 rounded" style={{ background: selectedCSS }} />
            <span className="text-[10px] text-muted-foreground">{state.colorSpace.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Color space select */}
      <div>
        <Label className="text-xs">Interpolate in</Label>
        <select
          value={state.colorSpace}
          onChange={(e) => update({ colorSpace: e.target.value as ColorSpace })}
          className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm mt-1"
        >
          {colorSpaces.map((cs) => (
            <option key={cs.value} value={cs.value}>{cs.label}</option>
          ))}
        </select>
      </div>

      {/* Hue path */}
      {showHuePath && (
        <div>
          <Label className="text-xs">Hue path</Label>
          <div className="flex gap-1 mt-1">
            {huePaths.map((hp) => (
              <button
                key={hp.value}
                onClick={() => update({ huePath: hp.value })}
                className={`px-2 py-0.5 rounded text-xs cursor-pointer transition-colors ${
                  state.huePath === hp.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {hp.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Steps */}
      <div>
        <Label className="text-xs">Steps</Label>
        <Input
          type="number"
          value={state.steps}
          onChange={(e) => update({ steps: Math.max(2, Math.min(24, parseInt(e.target.value) || 12)) })}
          className="h-8 w-20 text-sm mt-1"
          min={2}
          max={24}
        />
      </div>

      {/* Native color-mix toggle */}
      {(state.colorSpace === 'oklch' || state.colorSpace === 'oklab') && (
        <div className="flex items-center gap-2">
          <Switch
            id="native-mix"
            checked={state.useNativeColorMix}
            onCheckedChange={(c) => update({ useNativeColorMix: c })}
          />
          <Label htmlFor="native-mix" className="text-xs text-muted-foreground">
            Use native CSS color-mix()
          </Label>
        </div>
      )}
    </div>
  );
}
