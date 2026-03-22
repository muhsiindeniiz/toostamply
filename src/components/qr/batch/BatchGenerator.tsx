import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import QRCodeStyling from 'qr-code-styling';
import { buildQROptions } from '@/lib/qrBuilder';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function BatchGenerator({ state, update }: Props) {
  const [open, setOpen] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState('');

  const lines = state.batchText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const handleGenerate = async () => {
    if (lines.length === 0) return;
    const items = lines.slice(0, 50);
    setGenerating(true);

    try {
      // Dynamically load JSZip
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      const indexLines: string[] = [];

      for (let i = 0; i < items.length; i++) {
        setProgress(`Generating ${i + 1} of ${items.length}...`);
        const data = items[i];
        const options = buildQROptions(state, data, state.exportSize, 'canvas');

        const blob = await new Promise<Blob>((resolve, reject) => {
          const tempDiv = document.createElement('div');
          tempDiv.style.position = 'fixed';
          tempDiv.style.left = '-9999px';
          document.body.appendChild(tempDiv);

          const instance = new QRCodeStyling(options);
          instance.append(tempDiv);

          setTimeout(() => {
            const canvas = tempDiv.querySelector('canvas');
            if (canvas) {
              canvas.toBlob(
                (b) => {
                  document.body.removeChild(tempDiv);
                  b ? resolve(b) : reject(new Error('toBlob failed'));
                },
                'image/png'
              );
            } else {
              document.body.removeChild(tempDiv);
              reject(new Error('No canvas found'));
            }
          }, 300);
        });

        const safeName = data.slice(0, 20).replace(/[^a-zA-Z0-9-_]/g, '-');
        const filename = `qr-${i + 1}-${safeName}.png`;
        zip.file(filename, blob);
        indexLines.push(`${filename}\t${data}`);
      }

      zip.file('index.txt', indexLines.join('\n'));
      const zipBlob = await zip.generateAsync({ type: 'blob' });

      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'qr-batch-toostamply.zip';
      a.click();
      URL.revokeObjectURL(url);

      toast.success(`Generated ${items.length} QR codes.`);
    } catch (err) {
      toast.error('Batch generation failed. Please try again.');
      console.error(err);
    } finally {
      setGenerating(false);
      setProgress('');
    }
  };

  return (
    <div className="border rounded-lg">
      <button
        className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span>
          Batch — generate multiple QR codes at once
          {lines.length > 0 && (
            <span className="ml-2 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] h-5 w-5">
              {lines.length}
            </span>
          )}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`} />
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-3">
          <Textarea
            rows={6}
            placeholder={`Paste one URL or data item per line, max 50 items, for example:\nhttps://site1.com\nhttps://site2.com\nhttps://store.example.com/product-1`}
            value={state.batchText}
            onChange={(e) => update({ batchText: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            {lines.length} of 50 items
          </p>
          <Button
            className="w-full"
            disabled={lines.length === 0 || generating}
            onClick={handleGenerate}
          >
            {generating ? progress : 'Generate and download ZIP'}
          </Button>
        </div>
      )}
    </div>
  );
}
