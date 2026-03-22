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
  { value: 'none', label: 'None', desc: 'No frame' },
  { value: 'border', label: 'Border', desc: 'Solid border' },
  { value: 'banner', label: 'Banner', desc: 'Bottom bar' },
  { value: 'badge', label: 'Badge', desc: 'Rounded badge' },
  { value: 'market-bag', label: 'Market Bag', desc: 'Bag shape' },
  { value: 'ticket', label: 'Ticket', desc: 'Ticket stub' },
  { value: 'stamp', label: 'Stamp', desc: 'Postage stamp' },
  { value: 'ribbon', label: 'Ribbon', desc: 'Ribbon banner' },
  { value: 'circle', label: 'Circle', desc: 'Round frame' },
  { value: 'chat-bubble', label: 'Chat', desc: 'Speech bubble' },
  { value: 'arrow', label: 'Arrow', desc: 'Arrow pointer' },
  { value: 'tag', label: 'Tag', desc: 'Price tag' },
];

function FramePreview({ type, color }: { type: FrameStyle; color: string }) {
  const w = 48;
  const h = 56;

  const qrPlaceholder = (
    <g>
      <rect x="16" y="12" width="16" height="16" rx="1" fill={color} opacity={0.15} />
      <rect x="18" y="14" width="4" height="4" rx="0.5" fill={color} opacity={0.5} />
      <rect x="26" y="14" width="4" height="4" rx="0.5" fill={color} opacity={0.5} />
      <rect x="18" y="22" width="4" height="4" rx="0.5" fill={color} opacity={0.5} />
      <rect x="22" y="18" width="4" height="4" rx="0.5" fill={color} opacity={0.3} />
    </g>
  );

  let frame: React.ReactNode;

  switch (type) {
    case 'none':
      frame = (
        <g>
          <rect x="12" y="10" width="24" height="24" rx="2" fill="none" stroke={color} strokeWidth="0.5" strokeDasharray="2 1" />
          {qrPlaceholder}
        </g>
      );
      break;
    case 'border':
      frame = (
        <g>
          <rect x="8" y="6" width="32" height="32" rx="3" fill="none" stroke={color} strokeWidth="2" />
          {qrPlaceholder}
        </g>
      );
      break;
    case 'banner':
      frame = (
        <g>
          <rect x="8" y="6" width="32" height="38" rx="3" fill={color} opacity={0.1} />
          <rect x="8" y="6" width="32" height="38" rx="3" fill="none" stroke={color} strokeWidth="1.5" />
          {qrPlaceholder}
          <rect x="8" y="34" width="32" height="10" rx="0 0 3 3" fill={color} opacity={0.8} />
          <line x1="14" y1="39" x2="34" y2="39" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
      break;
    case 'badge':
      frame = (
        <g>
          <rect x="6" y="4" width="36" height="44" rx="6" fill={color} opacity={0.1} />
          <rect x="6" y="4" width="36" height="44" rx="6" fill="none" stroke={color} strokeWidth="1.5" />
          {qrPlaceholder}
          <line x1="14" y1="38" x2="34" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'market-bag':
      frame = (
        <g>
          {/* Bag body */}
          <path d="M10 18 L10 44 Q10 48 14 48 L34 48 Q38 48 38 44 L38 18 Z" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {/* Bag handles */}
          <path d="M16 18 Q16 8 24 8 Q32 8 32 18" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          {/* Bag top fold */}
          <path d="M10 18 L38 18" stroke={color} strokeWidth="1.5" />
          {/* QR inside bag */}
          <rect x="16" y="22" width="16" height="16" rx="1" fill={color} opacity={0.15} />
          <rect x="18" y="24" width="4" height="4" rx="0.5" fill={color} opacity={0.5} />
          <rect x="26" y="24" width="4" height="4" rx="0.5" fill={color} opacity={0.5} />
          <rect x="18" y="32" width="4" height="4" rx="0.5" fill={color} opacity={0.5} />
          <rect x="22" y="28" width="4" height="4" rx="0.5" fill={color} opacity={0.3} />
          {/* CTA text line */}
          <line x1="16" y1="42" x2="32" y2="42" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'ticket':
      frame = (
        <g>
          <rect x="6" y="6" width="36" height="42" rx="3" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {/* Ticket notches */}
          <circle cx="6" cy="34" r="3" fill="white" stroke={color} strokeWidth="1" />
          <circle cx="42" cy="34" r="3" fill="white" stroke={color} strokeWidth="1" />
          {/* Perforated line */}
          <line x1="10" y1="34" x2="38" y2="34" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" opacity={0.5} />
          {qrPlaceholder}
          <line x1="14" y1="40" x2="34" y2="40" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'stamp':
      frame = (
        <g>
          {/* Stamp outer with wave edges */}
          <rect x="6" y="4" width="36" height="44" rx="2" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {/* Stamp perforations - top */}
          {[10, 14, 18, 22, 26, 30, 34, 38].map((x) => (
            <circle key={`t${x}`} cx={x} cy="4" r="1.5" fill="white" />
          ))}
          {/* Stamp perforations - bottom */}
          {[10, 14, 18, 22, 26, 30, 34, 38].map((x) => (
            <circle key={`b${x}`} cx={x} cy="48" r="1.5" fill="white" />
          ))}
          {/* Stamp perforations - left */}
          {[8, 12, 16, 20, 24, 28, 32, 36, 40, 44].map((y) => (
            <circle key={`l${y}`} cx="6" cy={y} r="1.5" fill="white" />
          ))}
          {/* Stamp perforations - right */}
          {[8, 12, 16, 20, 24, 28, 32, 36, 40, 44].map((y) => (
            <circle key={`r${y}`} cx="42" cy={y} r="1.5" fill="white" />
          ))}
          {qrPlaceholder}
          <line x1="14" y1="38" x2="34" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'ribbon':
      frame = (
        <g>
          <rect x="8" y="8" width="32" height="32" rx="3" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {qrPlaceholder}
          {/* Ribbon banner at bottom */}
          <path d="M4 40 L8 44 L8 40 L40 40 L40 44 L44 40 L44 36 L4 36 Z" fill={color} opacity={0.85} />
          <line x1="14" y1="38" x2="34" y2="38" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
      break;
    case 'circle':
      frame = (
        <g>
          <circle cx="24" cy="24" r="22" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {qrPlaceholder}
          <line x1="14" y1="36" x2="34" y2="36" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'chat-bubble':
      frame = (
        <g>
          <path d="M8 6 Q8 4 10 4 L38 4 Q40 4 40 6 L40 38 Q40 40 38 40 L28 40 L24 48 L20 40 L10 40 Q8 40 8 38 Z" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {qrPlaceholder}
          <line x1="14" y1="34" x2="34" y2="34" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'arrow':
      frame = (
        <g>
          <rect x="8" y="4" width="32" height="36" rx="3" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {qrPlaceholder}
          {/* Arrow pointer at bottom */}
          <path d="M14 40 L24 50 L34 40" fill={color} opacity={0.85} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="14" y1="34" x2="34" y2="34" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case 'tag':
      frame = (
        <g>
          {/* Tag body */}
          <path d="M10 4 L38 4 Q40 4 40 6 L40 44 L24 50 L8 44 L8 6 Q8 4 10 4 Z" fill={color} opacity={0.1} stroke={color} strokeWidth="1.5" />
          {/* Tag hole */}
          <circle cx="24" cy="9" r="2.5" fill="white" stroke={color} strokeWidth="1" />
          {qrPlaceholder}
          <line x1="14" y1="38" x2="34" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
  }

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="mx-auto">
      {frame}
    </svg>
  );
}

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
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-0.5">
            {FRAME_STYLES.map((f) => (
              <button
                key={f.value}
                onClick={() => update({ frameStyle: f.value })}
                className={`p-2 rounded-lg border text-center cursor-pointer text-xs transition-all ${
                  state.frameStyle === f.value
                    ? 'ring-2 ring-primary border-primary'
                    : 'hover:border-primary/50'
                }`}
              >
                <FramePreview type={f.value} color={state.frameColor} />
                <span className="font-medium block mt-1">{f.label}</span>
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
