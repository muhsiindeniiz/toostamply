import { useState } from 'react';
import { Download, Copy, Share2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import QRCodeStyling from 'qr-code-styling';
import { buildQROptions } from '@/lib/qrBuilder';
import { buildQRData } from '@/lib/qrDataBuilder';
import { exportWithFrame } from '@/lib/qrFrameExport';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  previewRef: React.MutableRefObject<QRCodeStyling | null>;
}

export function ExportButtons({ state, previewRef }: Props) {
  const [copied, setCopied] = useState(false);

  const downloadPng = async () => {
    try {
      if (state.frameEnabled && state.frameStyle !== 'none') {
        const blob = await exportWithFrame(state);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qr-toostamply.png';
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const data = buildQRData(state);
        const options = buildQROptions(state, data, state.exportSize, 'canvas');
        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'fixed';
        tempDiv.style.left = '-9999px';
        document.body.appendChild(tempDiv);

        const instance = new QRCodeStyling(options);
        instance.append(tempDiv);

        await new Promise((r) => setTimeout(r, 200));
        instance.download({ name: 'qr-toostamply', extension: 'png' });

        setTimeout(() => document.body.removeChild(tempDiv), 500);
      }
    } catch {
      toast.error('PNG export failed. Please try again.');
    }
  };

  const downloadSvg = async () => {
    try {
      if (previewRef.current) {
        previewRef.current.download({ name: 'qr-toostamply', extension: 'svg' });
      }
    } catch {
      toast.error('SVG export failed.');
    }
  };

  const copyData = async () => {
    const data = buildQRData(state);
    await navigator.clipboard.writeText(data);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const shareLink = async () => {
    const params = new URLSearchParams();
    const exclude = ['logoFile', 'logoDataUrl', 'batchText'];
    for (const [key, value] of Object.entries(state)) {
      if (exclude.includes(key)) continue;
      if (value === null || value === undefined) continue;
      params.set(key, String(value));
    }
    const url = `${window.location.origin}/qr?${params.toString()}`;
    await navigator.clipboard.writeText(url);
    toast.success('Link copied — share this URL to let others open your QR design.');
  };

  return (
    <div className="space-y-2">
      <Button className="w-full" onClick={downloadPng}>
        <Download className="h-4 w-4 mr-2" />
        Download PNG
      </Button>

      <Button variant="secondary" className="w-full" onClick={downloadSvg}>
        <Download className="h-4 w-4 mr-2" />
        Download SVG
      </Button>
      <p className="text-[11px] text-muted-foreground text-center">
        SVG does not include frame. Vector format for print.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Button variant="ghost" className="w-full" onClick={copyData}>
          {copied ? <Check className="h-4 w-4 mr-2 text-green-500" /> : <Copy className="h-4 w-4 mr-2" />}
          Copy Data
        </Button>
        <Button variant="ghost" className="w-full" onClick={shareLink}>
          <Share2 className="h-4 w-4 mr-2" />
          Share Link
        </Button>
      </div>
    </div>
  );
}
