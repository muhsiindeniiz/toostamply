import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ColorPickerPopover } from './ColorPickerPopover';
import type { QRState, GradientDirection } from '@/types/qrCode';

const DOT_PRESETS = [
  '#000000', '#1e293b', '#0f172a', '#1d4ed8',
  '#7c3aed', '#db2777', '#dc2626', '#d97706',
  '#059669', '#0891b2', '#374151', '#18181b',
];

const BG_PRESETS = [
  '#ffffff', '#f8fafc', '#f1f5f9', '#f0f9ff',
  '#f0fdf4', '#fefce8', '#fff1f2', '#fdf4ff',
  '#0f172a', '#1e1b4b', '#064e3b', '#1c1917',
];

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

const GRADIENT_DIRS: { value: GradientDirection; label: string }[] = [
  { value: 'horizontal', label: '→' },
  { value: 'vertical', label: '↓' },
  { value: 'diagonal', label: '↘' },
  { value: 'radial', label: '◎' },
];

export function ColorSection({ state, update }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border rounded-lg">
      <button
        className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        Colors
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`} />
      </button>
      <div
        className="grid transition-all"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
        <div className="px-3 pb-3 space-y-4">
          <ColorPickerPopover
            label="Dot Color"
            color={state.dotColor}
            onChange={(c) => update({ dotColor: c })}
            presets={DOT_PRESETS}
          />

          <ColorPickerPopover
            label="Background"
            color={state.bgColor}
            onChange={(c) => update({ bgColor: c })}
            presets={BG_PRESETS}
            disabled={state.transparentBg}
          />

          <div className="flex items-center gap-2">
            <Switch
              checked={state.gradientEnabled}
              onCheckedChange={(v) => update({ gradientEnabled: !!v })}
            />
            <Label className="text-sm font-normal">Use gradient dots</Label>
          </div>

          {state.gradientEnabled && (
            <div className="space-y-3 pl-1">
              <ColorPickerPopover
                label="Gradient end"
                color={state.gradientColor2}
                onChange={(c) => update({ gradientColor2: c })}
                presets={DOT_PRESETS}
              />
              <div className="flex items-center gap-1">
                {GRADIENT_DIRS.map((d) => (
                  <Button
                    key={d.value}
                    variant={state.gradientDirection === d.value ? 'default' : 'ghost'}
                    size="icon"
                    className="h-8 w-8 text-sm"
                    onClick={() => update({ gradientDirection: d.value })}
                  >
                    {d.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Switch
              checked={state.transparentBg}
              onCheckedChange={(v) => update({ transparentBg: !!v })}
            />
            <Label className="text-sm font-normal">Transparent background</Label>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
