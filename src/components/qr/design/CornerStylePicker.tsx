import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { QRState, CornerSquareStyle, CornerDotStyle } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

const CORNER_SQUARE_STYLES: { value: CornerSquareStyle; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'extra-rounded', label: 'Rounded' },
  { value: 'dot', label: 'Dot' },
];

const CORNER_DOT_STYLES: { value: CornerDotStyle; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'extra-rounded', label: 'Rounded' },
  { value: 'dot', label: 'Dot' },
];

function CornerPreview({ type, variant, active }: { type: string; variant: 'square' | 'dot'; active: boolean }) {
  const cls = active ? 'ring-2 ring-primary' : 'ring-1 ring-border';

  let shape: React.ReactNode;
  if (variant === 'square') {
    switch (type) {
      case 'square':
        shape = <rect x="4" y="4" width="24" height="24" stroke="currentColor" strokeWidth="4" fill="none" />;
        break;
      case 'extra-rounded':
        shape = <rect x="4" y="4" width="24" height="24" rx="8" stroke="currentColor" strokeWidth="4" fill="none" />;
        break;
      case 'dot':
        shape = <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="4" fill="none" />;
        break;
    }
  } else {
    switch (type) {
      case 'square':
        shape = <rect x="10" y="10" width="12" height="12" fill="currentColor" />;
        break;
      case 'extra-rounded':
        shape = <rect x="10" y="10" width="12" height="12" rx="4" fill="currentColor" />;
        break;
      case 'dot':
        shape = <circle cx="16" cy="16" r="6" fill="currentColor" />;
        break;
    }
  }

  return (
    <div className={`flex flex-col items-center gap-1 p-2 rounded-lg cursor-pointer ${cls}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" className="text-foreground">
        {shape}
      </svg>
    </div>
  );
}

export function CornerStylePicker({ state, update }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border rounded-lg">
      <button
        className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        Corner Style
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`} />
      </button>
      <div
        className="grid transition-all"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
        <div className="px-3 pb-3 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-2">Corner square</p>
            <div className="grid grid-cols-3 gap-2 p-0.5">
              {CORNER_SQUARE_STYLES.map((s) => (
                <button
                  key={s.value}
                  onClick={() => update({ cornerSquareStyle: s.value })}
                  className="text-center"
                >
                  <CornerPreview type={s.value} variant="square" active={state.cornerSquareStyle === s.value} />
                  <span className="text-[11px] text-muted-foreground">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-2">Corner dot</p>
            <div className="grid grid-cols-3 gap-2 p-0.5">
              {CORNER_DOT_STYLES.map((s) => (
                <button
                  key={s.value}
                  onClick={() => update({ cornerDotStyle: s.value })}
                  className="text-center"
                >
                  <CornerPreview type={s.value} variant="dot" active={state.cornerDotStyle === s.value} />
                  <span className="text-[11px] text-muted-foreground">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
