import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Shuffle } from 'lucide-react';
import type { GradientState, MeshGridSize, MeshPoint } from '@/types/gradient';

interface MeshControlsProps {
  state: GradientState;
  update: (partial: Partial<GradientState>) => void;
}

const val = (v: number | readonly number[]) => (Array.isArray(v) ? v[0] : v) as number;

const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

function generateGrid(size: MeshGridSize): MeshPoint[] {
  const n = size === '2x2' ? 2 : size === '3x3' ? 3 : 4;
  const points: MeshPoint[] = [];
  const palette = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ef4444', '#84cc16',
    '#f97316', '#14b8a6', '#a855f7', '#e879f9', '#22d3ee', '#4ade80', '#fbbf24', '#fb7185'];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      points.push({
        id: crypto.randomUUID(),
        x: Math.round((c / (n - 1)) * 100),
        y: Math.round((r / (n - 1)) * 100),
        color: palette[(r * n + c) % palette.length],
      });
    }
  }
  return points;
}

export function MeshControls({ state, update }: MeshControlsProps) {
  const handleGridChange = (size: MeshGridSize) => {
    update({ meshGridSize: size, meshPoints: generateGrid(size) });
  };

  const handleRandomize = () => {
    update({
      meshPoints: state.meshPoints.map((p) => ({ ...p, color: randomColor() })),
    });
  };

  // Initialize mesh points if empty
  if (state.meshPoints.length === 0) {
    handleGridChange(state.meshGridSize);
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Mesh Settings</p>

      <div>
        <Label className="text-xs">Grid size</Label>
        <div className="flex gap-1 mt-1">
          {(['2x2', '3x3', '4x4'] as MeshGridSize[]).map((s) => (
            <button
              key={s}
              onClick={() => handleGridChange(s)}
              className={`px-3 py-1 rounded text-xs cursor-pointer ${
                state.meshGridSize === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-xs">Blur: {state.meshBlur}</Label>
        <Slider value={[state.meshBlur]} onValueChange={(v) => update({ meshBlur: val(v) })} min={0} max={100} step={1} className="mt-1" />
      </div>

      <div className="flex items-center gap-2">
        <Switch checked={state.meshNoise} onCheckedChange={(c) => update({ meshNoise: c })} />
        <Label className="text-xs text-muted-foreground">Add grain texture</Label>
      </div>
      {state.meshNoise && (
        <div>
          <Label className="text-xs">Noise: {state.meshNoiseIntensity}</Label>
          <Slider value={[state.meshNoiseIntensity]} onValueChange={(v) => update({ meshNoiseIntensity: val(v) })} min={0} max={30} step={1} className="mt-1" />
        </div>
      )}

      <Button variant="outline" size="sm" onClick={handleRandomize} className="w-full">
        <Shuffle className="h-3.5 w-3.5 mr-1" /> Randomize colors
      </Button>
    </div>
  );
}
