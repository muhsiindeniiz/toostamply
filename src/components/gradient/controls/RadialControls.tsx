import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import type { GradientState, RadialShape, RadialSize } from '@/types/gradient';

interface RadialControlsProps {
  state: GradientState;
  update: (partial: Partial<GradientState>) => void;
}

const val = (v: number | readonly number[]) => (Array.isArray(v) ? v[0] : v) as number;

const sizes: RadialSize[] = ['farthest-corner', 'closest-corner', 'farthest-side', 'closest-side'];

export function RadialControls({ state, update }: RadialControlsProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Radial Settings</p>

      {/* Shape */}
      <div>
        <Label className="text-xs">Shape</Label>
        <div className="flex gap-1 mt-1">
          {(['circle', 'ellipse'] as RadialShape[]).map((s) => (
            <button
              key={s}
              onClick={() => update({ radialShape: s })}
              className={`px-3 py-1 rounded text-xs capitalize cursor-pointer ${
                state.radialShape === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <Label className="text-xs">Size</Label>
        <select
          value={state.radialSize}
          onChange={(e) => update({ radialSize: e.target.value as RadialSize })}
          className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm mt-1"
        >
          {sizes.map((s) => <option key={s} value={s}>{s.replace(/-/g, ' ')}</option>)}
        </select>
      </div>

      {/* Position */}
      <div>
        <Label className="text-xs">X Position: {state.radialX}%</Label>
        <Slider value={[state.radialX]} onValueChange={(v) => update({ radialX: val(v) })} min={0} max={100} step={1} className="mt-1" />
      </div>
      <div>
        <Label className="text-xs">Y Position: {state.radialY}%</Label>
        <Slider value={[state.radialY]} onValueChange={(v) => update({ radialY: val(v) })} min={0} max={100} step={1} className="mt-1" />
      </div>

      {/* Repeating */}
      <div className="flex items-center gap-2">
        <Switch checked={state.repeating} onCheckedChange={(c) => update({ repeating: c })} />
        <Label className="text-xs text-muted-foreground">Repeating gradient</Label>
      </div>
    </div>
  );
}
