import { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { buildQROptions } from '@/lib/qrBuilder';
import { buildQRData } from '@/lib/qrDataBuilder';
import type { QRState, ShapeBorderStyle, ShapeCenterStyle } from '@/types/qrCode';

interface Props {
  state: QRState;
  previewRef: React.MutableRefObject<QRCodeStyling | null>;
}

function getBorderCSS(style: ShapeBorderStyle, color: string, width: number): React.CSSProperties {
  switch (style) {
    case 'none':
      return {};
    case 'solid':
      return { border: `${width}px solid ${color}` };
    case 'dashed':
      return { border: `${width}px dashed ${color}` };
    case 'dotted':
      return { border: `${width}px dotted ${color}` };
    case 'double':
      return { border: `${Math.max(3, width)}px double ${color}` };
    case 'groove':
      return { border: `${width}px groove ${color}` };
    case 'ridge':
      return { border: `${width}px ridge ${color}` };
    case 'shadow':
      return {
        border: `${width}px solid ${color}`,
        boxShadow: `4px 4px 0px ${color}40`,
      };
    case 'glow':
      return {
        border: `${width}px solid ${color}`,
        boxShadow: `0 0 8px 2px ${color}50, 0 0 16px 4px ${color}25`,
      };
    case 'gradient-border':
      return {
        border: `${width}px solid transparent`,
        outline: `${width}px solid ${color}`,
        outlineOffset: `${width}px`,
      };
    default:
      return {};
  }
}

function getCenterClipPath(style: ShapeCenterStyle): string | undefined {
  switch (style) {
    case 'default':
      return undefined;
    case 'circle':
      return 'circle(50% at 50% 50%)';
    case 'rounded-square':
      return 'inset(0 round 12%)';
    case 'diamond':
      return 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
    case 'hexagon':
      return 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';
    case 'star':
      return 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
    case 'heart':
      return undefined; // heart clip-path doesn't work reliably via CSS polygon
    case 'shield':
      return 'polygon(50% 0%, 100% 15%, 100% 60%, 50% 100%, 0% 60%, 0% 15%)';
    case 'cloud':
      return 'inset(5% round 20%)';
    case 'cross':
      return 'polygon(33% 0%, 67% 0%, 67% 33%, 100% 33%, 100% 67%, 67% 67%, 67% 100%, 33% 100%, 33% 67%, 0% 67%, 0% 33%, 33% 33%)';
    default:
      return undefined;
  }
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
  const hasCta = showFrame && state.frameStyle !== 'border' && state.frameCtaText;

  // Shape border + center styles
  const borderStyles = getBorderCSS(
    state.shapeBorderStyle,
    state.shapeBorderColor,
    state.shapeBorderWidth
  );
  const clipPath = getCenterClipPath(state.shapeCenterStyle);

  const getFramePadding = () => {
    if (!showFrame) return '';
    switch (state.frameStyle) {
      case 'border': return 'p-2';
      case 'badge': return 'p-4 pt-5';
      case 'banner': return 'p-2 pb-0';
      case 'market-bag': return 'p-3 pt-2 pb-0';
      case 'ticket': return 'p-3 pb-0';
      case 'stamp': return 'p-5 pb-0';
      case 'ribbon': return 'p-2 pb-0';
      case 'circle': return 'p-6 pb-1';
      case 'chat-bubble': return 'p-3 pb-0';
      case 'arrow': return 'p-2 pb-0';
      case 'tag': return 'p-3 pt-8 pb-0';
      default: return 'p-2';
    }
  };

  const getFrameRadius = (): string => {
    if (!showFrame) return '0';
    switch (state.frameStyle) {
      case 'circle': return '50%';
      case 'badge': return '16px';
      case 'market-bag': return '0 0 12px 12px';
      case 'chat-bubble': return '16px';
      case 'arrow': return '8px 8px 0 0';
      case 'tag': return '8px 8px 0 0';
      case 'stamp': return '4px';
      default: return '8px';
    }
  };

  return (
    <div className="rounded-xl bg-muted/50 p-6 shadow-sm">
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center w-full" style={{ maxWidth: 340 }}>

          {/* Market bag handles */}
          {showFrame && state.frameStyle === 'market-bag' && (
            <svg width="120" height="40" viewBox="0 0 120 40" className="-mb-px">
              <path
                d="M25 38 Q25 6 60 6 Q95 6 95 38"
                fill="none"
                stroke={state.frameColor}
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          )}

          {/* Tag hole */}
          {showFrame && state.frameStyle === 'tag' && (
            <div className="relative z-10 -mb-3">
              <div
                className="w-6 h-6 rounded-full border-4"
                style={{ borderColor: state.frameColor, backgroundColor: 'transparent' }}
              />
            </div>
          )}

          {/* Main frame wrapper */}
          <div
            className="relative inline-block w-full overflow-visible"
            style={{
              backgroundColor: showFrame ? state.frameColor : 'transparent',
              borderRadius: getFrameRadius(),
              ...(showFrame && state.frameStyle === 'circle'
                ? { aspectRatio: '1', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center' }
                : {}),
              ...(showFrame && state.frameStyle === 'stamp'
                ? { outline: `3px dashed ${state.frameColor}`, outlineOffset: '4px' }
                : {}),
            }}
          >
            {/* QR content area */}
            <div className={getFramePadding()}>
              <div
                ref={containerRef}
                className="w-full mx-auto [&>svg]:w-full [&>svg]:h-auto overflow-hidden"
                style={{
                  maxWidth: 300,
                  ...borderStyles,
                  ...(clipPath ? { clipPath, WebkitClipPath: clipPath } : {}),
                }}
              />
            </div>

            {/* CTA text */}
            {hasCta && (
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

            {/* Ticket notches - positioned absolute within relative parent */}
            {showFrame && state.frameStyle === 'ticket' && (
              <>
                <div
                  className="absolute w-5 h-5 rounded-full"
                  style={{ left: -10, top: '55%', backgroundColor: 'var(--color-muted, #f1f5f9)', opacity: 0.7 }}
                />
                <div
                  className="absolute w-5 h-5 rounded-full"
                  style={{ right: -10, top: '55%', backgroundColor: 'var(--color-muted, #f1f5f9)', opacity: 0.7 }}
                />
              </>
            )}
          </div>

          {/* Chat bubble tail */}
          {showFrame && state.frameStyle === 'chat-bubble' && (
            <svg width="48" height="24" viewBox="0 0 48 24" className="-mt-px block">
              <path d="M12 0 L24 22 L36 0" fill={state.frameColor} />
            </svg>
          )}

          {/* Arrow pointer */}
          {showFrame && state.frameStyle === 'arrow' && (
            <svg width="80" height="32" viewBox="0 0 80 32" className="-mt-px block">
              <path d="M16 0 L40 30 L64 0" fill={state.frameColor} />
            </svg>
          )}

          {/* Tag point */}
          {showFrame && state.frameStyle === 'tag' && (
            <svg viewBox="0 0 200 32" className="-mt-px block w-full" preserveAspectRatio="none">
              <path d="M0 0 L100 30 L200 0" fill={state.frameColor} />
            </svg>
          )}

          {/* Ribbon tails */}
          {showFrame && state.frameStyle === 'ribbon' && (
            <svg viewBox="0 0 120 14" className="-mt-px block" style={{ width: 'calc(100% + 16px)' }}>
              <path d="M0 0 L6 12 L6 0 L114 0 L114 12 L120 0" fill={state.frameColor} opacity={0.85} />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
