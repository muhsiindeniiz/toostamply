import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import type { GradientState } from '@/types/gradient';

interface ConicControlsProps {
  state: GradientState;
  update: (partial: Partial<GradientState>) => void;
}

const val = (v: number | readonly number[]) => (Array.isArray(v) ? v[0] : v) as number;

export function ConicControls({ state, update }: ConicControlsProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Conic Settings</p>

      <div>
        <Label className="text-xs">Start Angle</Label>
        <Input
          type="number"
          value={state.angle}
          onChange={(e) => update({ angle: ((parseInt(e.target.value) || 0) % 360 + 360) % 360 })}
          className="h-8 w-20 text-sm mt-1"
          min={0}
          max={360}
        />
      </div>

      <div>
        <Label className="text-xs">X Position: {state.radialX}%</Label>
        <Slider value={[state.radialX]} onValueChange={(v) => update({ radialX: val(v) })} min={0} max={100} step={1} className="mt-1" />
      </div>
      <div>
        <Label className="text-xs">Y Position: {state.radialY}%</Label>
        <Slider value={[state.radialY]} onValueChange={(v) => update({ radialY: val(v) })} min={0} max={100} step={1} className="mt-1" />
      </div>

      <div className="flex items-center gap-2">
        <Switch checked={state.repeating} onCheckedChange={(c) => update({ repeating: c })} />
        <Label className="text-xs text-muted-foreground">Repeating gradient</Label>
      </div>
    </div>
  );
}
