import { useRef, useState } from 'react';
import { ImagePlus, X, AlertTriangle } from 'lucide-react';
import type { SignatureData } from '@/types/signature';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface LogoSectionProps {
  data: SignatureData;
  onUpdate: (updates: Partial<SignatureData>) => void;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;
// Largest logo box any template renders is ~73px tall / ~190px wide; keep 2x for retina
const MAX_WIDTH = 400;
const MAX_HEIGHT = 160;

const SIZE_OPTIONS = [
  { value: 'sm' as const, label: 'Small' },
  { value: 'md' as const, label: 'Medium' },
  { value: 'lg' as const, label: 'Large' },
];

const SHAPE_OPTIONS = [
  { value: 'square' as const, label: 'Square' },
  { value: 'rounded' as const, label: 'Rounded' },
  { value: 'circle' as const, label: 'Circle' },
];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => (typeof reader.result === 'string' ? resolve(reader.result) : reject());
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Downscale an uploaded image so the embedded data URL stays small */
async function fileToLogo(file: File) {
  const img = await loadImage(await readAsDataUrl(file));
  // SVGs without intrinsic size report 0×0
  const natW = img.naturalWidth || MAX_HEIGHT;
  const natH = img.naturalHeight || MAX_HEIGHT;
  const ratio = Math.min(1, MAX_WIDTH / natW, MAX_HEIGHT / natH);
  const width = Math.max(1, Math.round(natW * ratio));
  const height = Math.max(1, Math.round(natH * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d')?.drawImage(img, 0, 0, width, height);
  const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
  return { logoUrl: canvas.toDataURL(type, 0.9), logoWidth: width, logoHeight: height };
}

export function LogoSection({ data, onUpdate }: LogoSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingUrl = useRef('');
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);

  const isEmbedded = data.logoUrl.startsWith('data:');
  const hasLogo = data.logoUrl !== '';

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (PNG, JPG, SVG or WebP).');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('Logo must be under 5MB.');
      return;
    }
    try {
      onUpdate(await fileToLogo(file));
      setError('');
    } catch {
      setError('Could not read that image. Try a PNG or JPG.');
    }
  };

  const handleUrl = (url: string) => {
    const trimmed = url.trim();
    pendingUrl.current = trimmed;
    onUpdate({ logoUrl: trimmed, logoWidth: 0, logoHeight: 0 });
    setError('');
    if (!trimmed) return;
    // Measure the hosted image so templates can emit exact width/height for Outlook
    loadImage(trimmed).then(
      (img) => {
        if (pendingUrl.current === trimmed) onUpdate({ logoWidth: img.naturalWidth, logoHeight: img.naturalHeight });
      },
      () => {
        if (pendingUrl.current === trimmed) setError('Could not load that image. Make sure the URL is public and points directly to an image file.');
      },
    );
  };

  const remove = () => {
    pendingUrl.current = '';
    onUpdate({ logoUrl: '', logoWidth: 0, logoHeight: 0 });
    setError('');
  };

  return (
    <div className="space-y-4">
      {hasLogo ? (
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md border bg-white p-2">
            <img src={data.logoUrl} alt="Logo preview" className="max-h-full max-w-full object-contain" />
          </div>
          <div className="min-w-0 flex-1 text-xs text-muted-foreground">
            <div className="truncate">{isEmbedded ? 'Uploaded image' : data.logoUrl}</div>
            {data.logoWidth > 0 && <div>{data.logoWidth} &times; {data.logoHeight}px</div>}
          </div>
          <Button variant="ghost" size="sm" onClick={remove}>
            <X className="h-4 w-4" />
            Remove
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
          className={`flex w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed py-5 text-sm text-muted-foreground transition-colors ${
            dragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/50'
          }`}
        >
          <ImagePlus className="h-5 w-5" />
          <span className="font-medium">Upload logo</span>
          <span className="text-xs">PNG, JPG, SVG or WebP &middot; drag &amp; drop</span>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          // Reset so the same file can be re-selected
          e.target.value = '';
        }}
      />

      <div className="space-y-2">
        <Label htmlFor="logoUrl">Or paste a hosted image URL</Label>
        <Input
          id="logoUrl"
          type="url"
          placeholder="https://acme.com/logo.png"
          value={isEmbedded ? '' : data.logoUrl}
          onChange={(e) => handleUrl(e.target.value)}
        />
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}

      {isEmbedded && (
        <div className="flex gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Uploaded logos are embedded in the signature. Apple Mail and Outlook display them, but
            Gmail removes embedded images. For Gmail, host the logo (e.g. on your website) and paste its URL above.
          </p>
        </div>
      )}

      {hasLogo && (
        <>
          <div className="space-y-2">
            <Label>Logo Size</Label>
            <div className="flex rounded-lg border overflow-hidden">
              {SIZE_OPTIONS.map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  variant={data.logoSize === opt.value ? 'default' : 'ghost'}
                  size="sm"
                  className="flex-1 rounded-none text-xs"
                  onClick={() => onUpdate({ logoSize: opt.value })}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Logo Shape</Label>
            <div className="flex rounded-lg border overflow-hidden">
              {SHAPE_OPTIONS.map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  variant={data.logoShape === opt.value ? 'default' : 'ghost'}
                  size="sm"
                  className="flex-1 rounded-none text-xs"
                  onClick={() => onUpdate({ logoShape: opt.value })}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
            {data.logoShape === 'circle' && data.logoWidth !== data.logoHeight && data.logoWidth > 0 && (
              <p className="text-xs text-muted-foreground">Circle works best with square logos — wide logos will be squeezed.</p>
            )}
          </div>
        </>
      )}

      {!hasLogo && (
        <p className="text-xs text-muted-foreground">
          No logo? Badge, Halo and Duo templates show your initials instead.
        </p>
      )}
    </div>
  );
}
