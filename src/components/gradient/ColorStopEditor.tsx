import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { ColorStop } from '@/types/gradient';

interface ColorStopEditorProps {
  stop: ColorStop;
  onUpdate: (partial: Partial<ColorStop>) => void;
}

export function ColorStopEditor({ stop, onUpdate }: ColorStopEditorProps) {
  return (
    <div className="flex items-end gap-3 flex-wrap">
      {/* Color swatch + hex input */}
      <div className="space-y-1">
        <Label className="text-xs">Color</Label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={stop.hex}
            onChange={(e) => onUpdate({ hex: e.target.value })}
            className="w-10 h-8 rounded border cursor-pointer"
          />
          <Input
            value={stop.hex}
            onChange={(e) => {
              const v = e.target.value;
              if (/^#[0-9a-fA-F]{0,6}$/.test(v)) onUpdate({ hex: v });
            }}
            className="h-8 w-24 font-mono text-xs"
            placeholder="#000000"
          />
        </div>
      </div>

      {/* Position */}
      <div className="space-y-1">
        <Label className="text-xs">Position</Label>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={stop.position}
            onChange={(e) => onUpdate({ position: Math.max(0, Math.min(100, parseInt(e.target.value) || 0)) })}
            className="h-8 w-16 text-xs"
            min={0}
            max={100}
          />
          <span className="text-xs text-muted-foreground">%</span>
        </div>
      </div>

      {/* Opacity */}
      <div className="space-y-1">
        <Label className="text-xs">Opacity</Label>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={stop.opacity}
            onChange={(e) => onUpdate({ opacity: Math.max(0, Math.min(100, parseInt(e.target.value) || 0)) })}
            className="h-8 w-16 text-xs"
            min={0}
            max={100}
          />
          <span className="text-xs text-muted-foreground">%</span>
        </div>
      </div>
    </div>
  );
}
