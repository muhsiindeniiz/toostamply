/**
 * QR Code A/B Test Generator
 *
 * Renders two QR codes side by side — same content, different designs.
 * Each variant gets its own UTM-tagged URL so scan comparisons
 * can be tracked in Google Analytics (or any analytics platform)
 * without a dynamic QR subscription.
 *
 * Usage: drop into QRPage alongside BatchGenerator.
 */

import { useRef, useEffect, useState } from 'react';
import { FlaskConical, ChevronDown, Download, Link2, Copy, CheckCircle, Info } from 'lucide-react';
import QRCodeStyling from 'qr-code-styling';
import { Button } from '@/components/ui/button';
import { buildQROptions } from '@/lib/qrBuilder';
import { buildQRData } from '@/lib/qrDataBuilder';
import { toast } from 'sonner';
import type { QRState } from '@/types/qrCode';

// ── Preset variant configurations ────────────────────────────────────────────

const VARIANT_PRESETS: Array<{ label: string; patch: Partial<QRState> }> = [
  {
    label: 'Variant A — Classic',
    patch: {
      dotStyle: 'square',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'square',
      gradientEnabled: false,
    },
  },
  {
    label: 'Variant B — Modern',
    patch: {
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      gradientEnabled: false,
    },
  },
];

interface Props {
  state: QRState;
}

// ── Per-variant QR preview ────────────────────────────────────────────────────

function VariantPreview({
  state,
  patch,
  label,
  utmSuffix,
}: {
  state: QRState;
  patch: Partial<QRState>;
  label: string;
  utmSuffix: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<QRCodeStyling | null>(null);
  const [copied, setCopied] = useState(false);

  // Merge base state with variant patch
  const variantState: QRState = { ...state, ...patch };

  // For URL-type QR codes, append UTM tag to the data so analytics can differentiate
  const rawData = buildQRData(variantState);
  const utmData =
    variantState.activeType === 'website' && variantState.url
      ? rawData.includes('?')
        ? `${rawData}&utm_content=${utmSuffix}`
        : `${rawData}?utm_content=${utmSuffix}`
      : rawData;

  useEffect(() => {
    if (!containerRef.current) return;
    const options = buildQROptions(variantState, utmData, 300, 'canvas');
    if (!instanceRef.current) {
      instanceRef.current = new QRCodeStyling(options);
      instanceRef.current.append(containerRef.current);
    } else {
      instanceRef.current.update(options);
    }
  });

  const handleDownload = async () => {
    if (!instanceRef.current) return;
    try {
      await instanceRef.current.download({ name: `qr-ab-${utmSuffix}`, extension: 'png' });
      toast.success(`${label} downloaded!`);
    } catch {
      toast.error('Download failed. Try again.');
    }
  };

  const handleCopyLink = () => {
    if (variantState.activeType !== 'website') {
      toast.info('UTM tracking is only available for URL-type QR codes.');
      return;
    }
    navigator.clipboard.writeText(utmData).then(() => {
      setCopied(true);
      toast.success('UTM-tagged URL copied!');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-4">
      <p className="text-sm font-semibold text-center">{label}</p>

      {/* QR preview */}
      <div
        ref={containerRef}
        className="rounded-lg overflow-hidden border bg-white"
        style={{ width: 200, height: 200, minWidth: 200 }}
      />

      {/* UTM badge */}
      {variantState.activeType === 'website' && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/50 rounded-full px-2.5 py-1">
          <Link2 className="h-3 w-3" />
          utm_content={utmSuffix}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full" onClick={handleDownload}>
          <Download className="h-3.5 w-3.5" />
          Download PNG
        </Button>
        {variantState.activeType === 'website' && (
          <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full" onClick={handleCopyLink}>
            {copied ? <CheckCircle className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy URL'}
          </Button>
        )}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function ABTestGenerator({ state }: Props) {
  const [open, setOpen] = useState(false);

  const isUrl = state.activeType === 'website';

  return (
    <div className="border rounded-xl overflow-hidden">
      {/* Header toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-muted/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-primary" />
          <span>A/B Test — Compare Two Designs</span>
          <span className="hidden sm:inline text-xs font-normal text-muted-foreground ml-1">
            Same content, different styles
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 border-t">
          {/* Explanation */}
          <div className="flex items-start gap-2 rounded-lg bg-primary/5 border border-primary/20 p-3 mt-4 mb-4">
            <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">How A/B testing QR codes works</p>
              <p>
                Both QR codes encode the same content with different visual designs.{' '}
                {isUrl
                  ? 'For URL QR codes, each variant automatically gets a unique UTM tag (utm_content=variant-a / variant-b) so you can compare scan-through rates in Google Analytics — no paid dynamic QR platform needed.'
                  : 'Print both versions in different locations and compare which design gets more scans using a QR scanner app or by observing engagement.'}
              </p>
            </div>
          </div>

          {/* Side-by-side previews */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VARIANT_PRESETS.map((preset, i) => (
              <VariantPreview
                key={i}
                state={state}
                patch={preset.patch}
                label={preset.label}
                utmSuffix={i === 0 ? 'variant-a' : 'variant-b'}
              />
            ))}
          </div>

          {/* Analytics tip */}
          {isUrl && (
            <div className="mt-4 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Track results in Google Analytics</p>
              <p>
                Go to <strong>Reports → Acquisition → Traffic acquisition</strong> and filter by{' '}
                <code className="bg-muted px-1 py-0.5 rounded">utm_content</code>. Compare{' '}
                <code className="bg-muted px-1 py-0.5 rounded">variant-a</code> vs{' '}
                <code className="bg-muted px-1 py-0.5 rounded">variant-b</code> sessions to see which design drives more scans.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
