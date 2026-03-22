import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
}

function hexToLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function ScannabilityBar({ state }: Props) {
  const warnings: { type: 'error' | 'warn' | 'info'; message: string }[] = [];

  // Check contrast
  const dotLum = hexToLuminance(state.dotColor);
  const bgLum = state.transparentBg ? 1 : hexToLuminance(state.bgColor);
  if (Math.abs(dotLum - bgLum) < 0.3) {
    warnings.push({
      type: 'error',
      message: 'Low contrast — may not scan. Use darker dots or lighter background.',
    });
  }

  // Check logo size
  if (state.logoDataUrl && state.logoSize > 38) {
    warnings.push({
      type: 'warn',
      message: 'Logo too large — reduce to under 35% for reliable scanning.',
    });
  }

  // Check gradient
  if (state.gradientEnabled) {
    warnings.push({
      type: 'info',
      message: 'Gradient QR codes scan reliably but test before printing.',
    });
  }

  if (warnings.length === 0) {
    return (
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 rounded-lg px-3 py-2">
        <CheckCircle className="h-4 w-4 shrink-0" />
        Looks great — ready to download.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {warnings.map((w, i) => (
        <div
          key={i}
          className={`flex items-center gap-2 text-sm rounded-lg px-3 py-2 ${
            w.type === 'error'
              ? 'text-red-700 bg-red-50'
              : w.type === 'warn'
                ? 'text-yellow-700 bg-yellow-50'
                : 'text-muted-foreground bg-muted/50'
          }`}
        >
          {w.type === 'error' ? (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          ) : w.type === 'warn' ? (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          ) : (
            <Info className="h-4 w-4 shrink-0" />
          )}
          {w.message}
        </div>
      ))}
    </div>
  );
}
