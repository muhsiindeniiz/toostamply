import { AlertTriangle, CheckCircle, Info, ShieldCheck, ZoomIn, Contrast } from 'lucide-react';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
}

interface Check {
  id: string;
  type: 'pass' | 'warn' | 'error' | 'info';
  icon: typeof CheckCircle;
  label: string;
  message: string;
}

function hexToRelativeLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = hexToRelativeLuminance(hex1);
  const l2 = hexToRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function ScannabilityBar({ state }: Props) {
  const checks: Check[] = [];

  // ── 1. Contrast ratio (WCAG-style, adapted for QR scanning) ──────────────
  const bgColor = state.transparentBg ? '#ffffff' : state.bgColor;
  const ratio = contrastRatio(state.dotColor, bgColor);

  if (ratio >= 4) {
    checks.push({
      id: 'contrast',
      type: 'pass',
      icon: Contrast,
      label: 'Contrast',
      message: `Good contrast ratio (${ratio.toFixed(1)}:1) — scans reliably.`,
    });
  } else if (ratio >= 2.5) {
    checks.push({
      id: 'contrast',
      type: 'warn',
      icon: Contrast,
      label: 'Contrast',
      message: `Moderate contrast (${ratio.toFixed(1)}:1) — test before printing.`,
    });
  } else {
    checks.push({
      id: 'contrast',
      type: 'error',
      icon: Contrast,
      label: 'Contrast',
      message: `Low contrast (${ratio.toFixed(1)}:1) — use darker dots or lighter background.`,
    });
  }

  // ── 2. Logo size ──────────────────────────────────────────────────────────
  if (state.logoDataUrl) {
    if (state.logoSize <= 28) {
      checks.push({
        id: 'logo',
        type: 'pass',
        icon: ShieldCheck,
        label: 'Logo size',
        message: `Logo at ${state.logoSize}% — safe for reliable scanning.`,
      });
    } else if (state.logoSize <= 35) {
      checks.push({
        id: 'logo',
        type: 'warn',
        icon: ShieldCheck,
        label: 'Logo size',
        message: `Logo at ${state.logoSize}% — approaching the 35% safe limit. Test scanning.`,
      });
    } else {
      checks.push({
        id: 'logo',
        type: 'error',
        icon: ShieldCheck,
        label: 'Logo size',
        message: `Logo at ${state.logoSize}% exceeds 35% — reduce size for reliable scanning.`,
      });
    }
  }

  // ── 3. Minimum print size recommendation ─────────────────────────────────
  const exportSize = state.exportSize ?? 512;
  if (exportSize >= 1024) {
    checks.push({
      id: 'size',
      type: 'pass',
      icon: ZoomIn,
      label: 'Export size',
      message: `${exportSize}px — suitable for print and digital use.`,
    });
  } else {
    checks.push({
      id: 'size',
      type: 'info',
      icon: ZoomIn,
      label: 'Export size',
      message: `${exportSize}px is good for digital use. Use 1024px+ or SVG for print.`,
    });
  }

  // ── 4. Gradient warning ───────────────────────────────────────────────────
  if (state.gradientEnabled) {
    const gradientRatio = contrastRatio(state.gradientColor2 ?? state.dotColor, bgColor);
    if (gradientRatio < 2.5) {
      checks.push({
        id: 'gradient',
        type: 'warn',
        icon: Info,
        label: 'Gradient',
        message: `Gradient end color has low contrast (${gradientRatio.toFixed(1)}:1) — scanners may struggle at the fade end.`,
      });
    } else {
      checks.push({
        id: 'gradient',
        type: 'info',
        icon: Info,
        label: 'Gradient',
        message: 'Gradient QR codes scan reliably when both colors contrast well with the background.',
      });
    }
  }

  // ── 5. Transparent background on dark surface risk ────────────────────────
  if (state.transparentBg) {
    checks.push({
      id: 'transparent',
      type: 'info',
      icon: Info,
      label: 'Transparent BG',
      message: 'Transparent background: ensure the surface you place this on has enough contrast with the dots.',
    });
  }

  // ── Score summary ─────────────────────────────────────────────────────────
  const errors = checks.filter((c) => c.type === 'error').length;
  const warnings = checks.filter((c) => c.type === 'warn').length;
  const passes = checks.filter((c) => c.type === 'pass').length;

  const score = errors > 0 ? 'poor' : warnings > 0 ? 'ok' : 'great';
  const scoreLabel = { poor: 'Issues found', ok: 'Looks OK', great: 'Ready to scan' }[score];
  const scoreBg = { poor: 'bg-red-50 border-red-200', ok: 'bg-yellow-50 border-yellow-200', great: 'bg-green-50 border-green-200' }[score];
  const scoreText = { poor: 'text-red-700', ok: 'text-yellow-700', great: 'text-green-700' }[score];
  const ScoreIcon = score === 'great' ? CheckCircle : score === 'ok' ? AlertTriangle : AlertTriangle;

  const typeColor: Record<Check['type'], string> = {
    pass: 'text-green-600 bg-green-50',
    warn: 'text-yellow-700 bg-yellow-50',
    error: 'text-red-700 bg-red-50',
    info: 'text-muted-foreground bg-muted/50',
  };

  // Compact view when all good
  if (score === 'great' && checks.length <= 2) {
    return (
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 rounded-lg px-3 py-2 border border-green-200">
        <CheckCircle className="h-4 w-4 shrink-0" />
        <span>Accessibility check passed — ready to download.</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Score header */}
      <div className={`flex items-center justify-between rounded-lg px-3 py-2 border text-sm font-medium ${scoreBg} ${scoreText}`}>
        <div className="flex items-center gap-2">
          <ScoreIcon className="h-4 w-4 shrink-0" />
          <span>Accessibility: {scoreLabel}</span>
        </div>
        <span className="text-xs font-normal opacity-80">
          {passes} pass · {warnings} warn · {errors} error
        </span>
      </div>

      {/* Individual checks */}
      {checks.map((check) => (
        <div
          key={check.id}
          className={`flex items-start gap-2 text-xs rounded-lg px-3 py-2 ${typeColor[check.type]}`}
        >
          <check.icon className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          <div>
            <span className="font-medium">{check.label}: </span>
            {check.message}
          </div>
        </div>
      ))}
    </div>
  );
}
