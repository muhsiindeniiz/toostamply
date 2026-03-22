import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import type { GradientState, AnimationType } from '@/types/gradient';

interface AnimatedControlsProps {
  state: GradientState;
  update: (partial: Partial<GradientState>) => void;
}

const val = (v: number | readonly number[]) => (Array.isArray(v) ? v[0] : v) as number;

const animTypes: { value: AnimationType; label: string }[] = [
  { value: 'position-shift', label: 'Position shift' },
  { value: 'color-cycle', label: 'Color cycle' },
  { value: 'angle-rotation', label: 'Angle rotation' },
  { value: 'full-morph', label: 'Full morph' },
];

const timings = ['linear', 'ease', 'ease-in-out', 'steps(5)'];

export function AnimatedControls({ state, update }: AnimatedControlsProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Animation Settings</p>

      <div>
        <Label className="text-xs">Type</Label>
        <div className="flex flex-wrap gap-1 mt-1">
          {animTypes.map((t) => (
            <button
              key={t.value}
              onClick={() => update({ animationType: t.value })}
              className={`px-2 py-1 rounded text-xs cursor-pointer ${
                state.animationType === t.value ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-xs">Duration: {state.animationDuration}s</Label>
        <Slider value={[state.animationDuration]} onValueChange={(v) => update({ animationDuration: val(v) })} min={1} max={20} step={0.5} className="mt-1" />
      </div>

      <div>
        <Label className="text-xs">Timing</Label>
        <select
          value={state.animationTimingFunction}
          onChange={(e) => update({ animationTimingFunction: e.target.value })}
          className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm mt-1"
        >
          {timings.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div>
        <Label className="text-xs">Direction</Label>
        <div className="flex gap-1 mt-1">
          {(['normal', 'alternate'] as const).map((d) => (
            <button
              key={d}
              onClick={() => update({ animationDirection: d })}
              className={`px-3 py-1 rounded text-xs capitalize cursor-pointer ${
                state.animationDirection === d ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
