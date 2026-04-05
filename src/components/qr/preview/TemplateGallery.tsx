import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { qrTemplates } from '@/lib/qrTemplates';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function TemplateGallery({ state, update }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      ro.disconnect();
    };
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 160 : -160, behavior: 'smooth' });
  };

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
      <div className="relative flex items-center gap-1">
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="shrink-0 flex items-center justify-center h-7 w-7 rounded-md border bg-background shadow-sm hover:bg-muted transition-colors"
          >
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto py-1 px-1 -mx-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {qrTemplates.map((t, i) => (
            <button
              key={t.name}
              onClick={() => applyTemplate(i)}
              className={`shrink-0 w-20 rounded-lg border p-2 text-center transition-all cursor-pointer ${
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
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="shrink-0 flex items-center justify-center h-7 w-7 rounded-md border bg-background shadow-sm hover:bg-muted transition-colors"
          >
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </div>
    </div>
  );
}
