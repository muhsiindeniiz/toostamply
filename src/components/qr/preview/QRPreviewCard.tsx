import { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { buildQROptions } from '@/lib/qrBuilder';
import { buildQRData } from '@/lib/qrDataBuilder';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  previewRef: React.MutableRefObject<QRCodeStyling | null>;
}

export function QRPreviewCard({ state, previewRef }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const data = buildQRData(stateRef.current);
    const options = buildQROptions(stateRef.current, data, 300, 'svg');

    const instance = new QRCodeStyling(options);
    previewRef.current = instance;
    container.innerHTML = '';
    instance.append(container);

    return () => {
      previewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!previewRef.current) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (!previewRef.current) return;
      const data = buildQRData(state);
      const options = buildQROptions(state, data, 300, 'svg');
      previewRef.current.update(options);
    }, 80);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  });

  const showFrame = state.frameEnabled && state.frameStyle !== 'none';
  const showCta =
    showFrame &&
    (state.frameStyle === 'banner' || state.frameStyle === 'badge') &&
    state.frameCtaText;

  const framePadding =
    state.frameStyle === 'border'
      ? 'p-2'
      : state.frameStyle === 'badge'
        ? 'p-4 pt-5'
        : 'p-2 pb-0';

  return (
    <div className="rounded-xl bg-muted/50 p-6 shadow-sm">
      <div className="flex flex-col items-center">
        <div
          className="rounded-lg inline-block"
          style={{
            backgroundColor: showFrame ? state.frameColor : 'transparent',
            padding: 0,
          }}
        >
          <div className={showFrame ? framePadding : ''}>
            <div
              ref={containerRef}
              className="max-w-[300px] w-full mx-auto [&>svg]:w-full [&>svg]:h-auto"
            />
          </div>
          {showCta && (
            <div
              className="text-center py-3 px-4 font-bold text-sm"
              style={{
                color: state.frameCtaTextColor,
                fontFamily: `${state.frameCtaFont}, sans-serif`,
              }}
            >
              {state.frameCtaText}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
