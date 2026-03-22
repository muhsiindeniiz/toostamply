import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { QRState, DotStyle } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

const DOT_STYLES: { value: DotStyle; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'dots', label: 'Dots' },
  { value: 'classy', label: 'Classy' },
  { value: 'classy-rounded', label: 'Classy Rounded' },
  { value: 'extra-rounded', label: 'Extra Rounded' },
];

function DotPreview({ type, active }: { type: DotStyle; active: boolean }) {
  const cls = active ? 'ring-2 ring-primary' : 'ring-1 ring-border';
  let dots: React.ReactNode;

  switch (type) {
    case 'square':
      dots = (
        <>
          <rect x="4" y="4" width="10" height="10" fill="currentColor" />
          <rect x="18" y="4" width="10" height="10" fill="currentColor" />
          <rect x="4" y="18" width="10" height="10" fill="currentColor" />
          <rect x="18" y="18" width="10" height="10" fill="currentColor" />
        </>
      );
      break;
    case 'rounded':
      dots = (
        <>
          <rect x="4" y="4" width="10" height="10" rx="3" fill="currentColor" />
          <rect x="18" y="4" width="10" height="10" rx="3" fill="currentColor" />
          <rect x="4" y="18" width="10" height="10" rx="3" fill="currentColor" />
          <rect x="18" y="18" width="10" height="10" rx="3" fill="currentColor" />
        </>
      );
      break;
    case 'dots':
      dots = (
        <>
          <circle cx="9" cy="9" r="5" fill="currentColor" />
          <circle cx="23" cy="9" r="5" fill="currentColor" />
          <circle cx="9" cy="23" r="5" fill="currentColor" />
          <circle cx="23" cy="23" r="5" fill="currentColor" />
        </>
      );
      break;
    case 'classy':
      dots = (
        <>
          <path d="M4 4h10v10H4z" fill="currentColor" />
          <path d="M18 4l10 0v10l-10 0z" fill="currentColor" />
          <path d="M4 28V18h10v10z" fill="currentColor" />
          <path d="M18 18h10v10H18z" fill="currentColor" />
        </>
      );
      break;
    case 'classy-rounded':
      dots = (
        <>
          <path d="M4 4h7a3 3 0 0 1 3 3v7H4z" fill="currentColor" />
          <path d="M18 4h10v10h-7a3 3 0 0 1-3-3z" fill="currentColor" />
          <path d="M4 18h10v7a3 3 0 0 1-3 3H4z" fill="currentColor" />
          <path d="M18 18h10v10h-10V21a3 3 0 0 1 0 0z" fill="currentColor" />
        </>
      );
      break;
    case 'extra-rounded':
      dots = (
        <>
          <rect x="4" y="4" width="10" height="10" rx="5" fill="currentColor" />
          <rect x="18" y="4" width="10" height="10" rx="5" fill="currentColor" />
          <rect x="4" y="18" width="10" height="10" rx="5" fill="currentColor" />
          <rect x="18" y="18" width="10" height="10" rx="5" fill="currentColor" />
        </>
      );
      break;
  }

  return (
    <div className={`flex flex-col items-center gap-1 p-2 rounded-lg cursor-pointer ${cls}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" className="text-foreground">
        {dots}
      </svg>
    </div>
  );
}

export function DotStylePicker({ state, update }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border rounded-lg">
      <button
        className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        Dot Style
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`} />
      </button>
      <div
        className="grid transition-all"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
        <div className="px-3 pb-3">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-0.5">
            {DOT_STYLES.map((s) => (
              <button
                key={s.value}
                onClick={() => update({ dotStyle: s.value })}
                className="text-center"
              >
                <DotPreview type={s.value} active={state.dotStyle === s.value} />
                <span className="text-[11px] text-muted-foreground">{s.label}</span>
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
