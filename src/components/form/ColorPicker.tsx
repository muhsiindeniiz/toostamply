import { COLOR_PRESETS } from '@/types/signature';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {COLOR_PRESETS.map((color) => (
          <button
            key={color}
            type="button"
            className="rounded-full transition-all"
            style={{
              width: 28,
              height: 28,
              backgroundColor: color,
              outline: value === color ? '2px solid currentColor' : 'none',
              outlineOffset: 2,
            }}
            onClick={() => onChange(color)}
            aria-label={`Select color ${color}`}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Label htmlFor="customColor" className="text-xs text-muted-foreground shrink-0">
          Custom
        </Label>
        <Input
          id="customColor"
          className="h-8 w-28 font-mono text-xs"
          placeholder="#000000"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <div
          className="h-8 w-8 shrink-0 rounded border"
          style={{ backgroundColor: value }}
        />
      </div>
    </div>
  );
}
