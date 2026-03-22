import type { QRState, ExportSize } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

const SIZES: { value: ExportSize; label: string }[] = [
  { value: 512, label: '512px' },
  { value: 1024, label: '1024px' },
  { value: 2048, label: '2048px print' },
];

export function SizeSelector({ state, update }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted-foreground shrink-0">Export size</span>
      <div className="flex rounded-lg border overflow-hidden shrink-0">
        {SIZES.map((s) => (
          <button
            key={s.value}
            onClick={() => update({ exportSize: s.value })}
            className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
              state.exportSize === s.value
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
