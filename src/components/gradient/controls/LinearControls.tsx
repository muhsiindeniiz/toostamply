import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import type { GradientState } from '@/types/gradient';

const presetAngles = [
  { label: '→', deg: 0 }, { label: '↗', deg: 45 }, { label: '↓', deg: 90 },
  { label: '↘', deg: 135 }, { label: '←', deg: 180 }, { label: '↑', deg: 270 },
];

interface LinearControlsProps {
  state: GradientState;
  update: (partial: Partial<GradientState>) => void;
}

export function LinearControls({ state, update }: LinearControlsProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Linear Settings</p>

      {/* Angle */}
      <div>
        <Label className="text-xs">Angle</Label>
        <div className="flex items-center gap-2 mt-1">
          <div
            className="w-20 h-20 rounded-full border-2 border-muted relative cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const cx = rect.left + rect.width / 2;
              const cy = rect.top + rect.height / 2;
              const angle = Math.round(Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 90);
              update({ angle: ((angle % 360) + 360) % 360 });
            }}
          >
            <div
              className="absolute top-1/2 left-1/2 w-0.5 h-8 bg-primary origin-bottom rounded"
              style={{ transform: `translate(-50%, -100%) rotate(${state.angle}deg)` }}
            />
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="number"
              value={state.angle}
              onChange={(e) => update({ angle: ((parseInt(e.target.value) || 0) % 360 + 360) % 360 })}
              className="h-8 w-20 text-sm"
              min={0}
              max={360}
            />
            <span className="text-[10px] text-muted-foreground">degrees</span>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {presetAngles.map((p) => (
            <button
              key={p.deg}
              onClick={() => update({ angle: p.deg })}
              className={`w-8 h-8 rounded text-sm cursor-pointer transition-colors ${
                state.angle === p.deg ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Repeating */}
      <div className="flex items-center gap-2">
        <Switch checked={state.repeating} onCheckedChange={(c) => update({ repeating: c })} />
        <Label className="text-xs text-muted-foreground">Repeating gradient</Label>
      </div>
      {state.repeating && (
        <div>
          <Label className="text-xs">Repeat size (%)</Label>
          <Input
            type="number"
            value={state.repeatSize}
            onChange={(e) => update({ repeatSize: Math.max(5, Math.min(100, parseInt(e.target.value) || 20)) })}
            className="h-8 w-20 text-sm mt-1"
            min={5}
            max={100}
          />
        </div>
      )}
    </div>
  );
}
