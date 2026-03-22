import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ColorPickerPopover } from '@/components/qr/design/ColorPickerPopover';
import type { QRState, FrameStyle } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

const FRAME_STYLES: { value: FrameStyle; label: string; desc: string }[] = [
  { value: 'none', label: 'None', desc: 'Thin border' },
  { value: 'border', label: 'Border', desc: 'Solid border' },
  { value: 'banner', label: 'Banner', desc: 'Bottom bar' },
  { value: 'badge', label: 'Badge', desc: 'Rounded badge' },
];

const FRAME_COLOR_PRESETS = [
  '#000000', '#1e293b', '#0f172a', '#1d4ed8',
  '#7c3aed', '#db2777', '#dc2626', '#d97706',
  '#059669', '#0891b2', '#374151', '#18181b',
];

export function FrameSection({ state, update }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Switch
          checked={state.frameEnabled}
          onCheckedChange={(v) => update({ frameEnabled: !!v })}
        />
        <Label className="text-sm font-medium">Add frame</Label>
      </div>

      {state.frameEnabled && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-0.5">
            {FRAME_STYLES.map((f) => (
              <button
                key={f.value}
                onClick={() => update({ frameStyle: f.value })}
                className={`p-2 rounded-lg border text-center cursor-pointer text-xs ${
                  state.frameStyle === f.value
                    ? 'ring-2 ring-primary border-primary'
                    : 'hover:border-primary/50'
                }`}
              >
                <span className="font-medium">{f.label}</span>
                <br />
                <span className="text-muted-foreground text-[10px]">{f.desc}</span>
              </button>
            ))}
          </div>

          {state.frameStyle !== 'none' && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="cta-text" className="text-sm">CTA Text</Label>
                <Input
                  id="cta-text"
                  maxLength={20}
                  placeholder="SCAN ME"
                  value={state.frameCtaText}
                  onChange={(e) => update({ frameCtaText: e.target.value })}
                />
              </div>

              <ColorPickerPopover
                label="Frame color"
                color={state.frameColor}
                onChange={(c) => update({ frameColor: c })}
                presets={FRAME_COLOR_PRESETS}
              />

              <ColorPickerPopover
                label="Text color"
                color={state.frameCtaTextColor}
                onChange={(c) => update({ frameCtaTextColor: c })}
                presets={['#ffffff', '#000000', '#f8fafc', '#0f172a', '#1d4ed8', '#dc2626', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2', '#18181b']}
              />

              <div>
                <Label className="text-sm">Font</Label>
                <Select
                  value={state.frameCtaFont}
                  onValueChange={(v) => v && update({ frameCtaFont: v })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Inter">Inter</SelectItem>
                    <SelectItem value="Roboto">Roboto</SelectItem>
                    <SelectItem value="Montserrat">Montserrat</SelectItem>
                    <SelectItem value="Playfair Display">Playfair Display</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
