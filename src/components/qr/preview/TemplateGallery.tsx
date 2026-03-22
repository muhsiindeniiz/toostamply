import { qrTemplates } from '@/lib/qrTemplates';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function TemplateGallery({ state, update }: Props) {
  const applyTemplate = (index: number) => {
    const t = qrTemplates[index];
    update({
      activeTemplate: index,
      dotColor: t.dotColor,
      bgColor: t.bgColor,
      dotStyle: t.dotStyle,
      cornerSquareStyle: t.cornerSquare,
      cornerDotStyle: t.cornerDot,
      gradientEnabled: t.gradientEnabled,
      ...(t.gradientColor2 ? { gradientColor2: t.gradientColor2 } : {}),
      ...(t.gradientDirection ? { gradientDirection: t.gradientDirection } : {}),
    });
  };

  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground mb-2">Presets</p>
      <div className="flex gap-2 overflow-x-auto py-1 px-1 -mx-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {qrTemplates.map((t, i) => (
          <button
            key={t.name}
            onClick={() => applyTemplate(i)}
            className={`flex-shrink-0 w-20 rounded-lg border p-2 text-center transition-all cursor-pointer ${
              state.activeTemplate === i
                ? 'ring-2 ring-primary border-primary'
                : 'hover:border-primary/50'
            }`}
          >
            <div
              className="w-full aspect-square rounded-md mb-1 flex items-center justify-center"
              style={{ backgroundColor: t.bgColor }}
            >
              <svg width="32" height="32" viewBox="0 0 32 32">
                <rect x="2" y="2" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.dotColor} />
                <rect x="12" y="2" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.gradientEnabled && t.gradientColor2 ? t.gradientColor2 : t.dotColor} />
                <rect x="22" y="2" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.dotColor} />
                <rect x="2" y="12" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.gradientEnabled && t.gradientColor2 ? t.gradientColor2 : t.dotColor} />
                <rect x="12" y="12" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.dotColor} />
                <rect x="22" y="12" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.dotColor} />
                <rect x="2" y="22" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.dotColor} />
                <rect x="12" y="22" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.dotColor} />
                <rect x="22" y="22" width="8" height="8" rx={t.dotStyle === 'dots' ? 4 : t.dotStyle === 'rounded' ? 2 : 0} fill={t.gradientEnabled && t.gradientColor2 ? t.gradientColor2 : t.dotColor} />
              </svg>
            </div>
            <span className="text-[11px] text-muted-foreground leading-none">{t.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
