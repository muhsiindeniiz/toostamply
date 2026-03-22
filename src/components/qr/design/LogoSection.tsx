import { useCallback, useState } from 'react';
import { ChevronDown, Upload, X } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function LogoSection({ state, update }: Props) {
  const [open, setOpen] = useState(true);

  const handleFile = useCallback(
    (file: File) => {
      if (file.size > 2 * 1024 * 1024) return;
      const reader = new FileReader();
      reader.onload = () => {
        update({
          logoFile: file,
          logoDataUrl: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    },
    [update]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const removeLogo = () => {
    update({ logoFile: null, logoDataUrl: null });
  };

  return (
    <div className="border rounded-lg">
      <button
        className="flex w-full items-center justify-between p-3 text-sm font-medium cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        Logo
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`} />
      </button>
      <div
        className="grid transition-all"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
        <div className="px-3 pb-3 space-y-4">
          {!state.logoDataUrl ? (
            <label
              className="flex flex-col items-center justify-center h-24 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <Upload className="h-5 w-5 text-muted-foreground mb-1" />
              <span className="text-sm text-muted-foreground">Upload your logo</span>
              <span className="text-xs text-muted-foreground/70">PNG, SVG, JPG up to 2MB</span>
              <input
                type="file"
                className="hidden"
                accept="image/png,image/jpeg,image/svg+xml"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
            </label>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <img
                  src={state.logoDataUrl}
                  alt="Logo"
                  className="h-16 w-16 rounded-md border object-contain"
                />
                <Button variant="ghost" size="icon" onClick={removeLogo}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label className="text-sm">Logo size</Label>
                    <span className="text-xs text-muted-foreground">{state.logoSize}%</span>
                  </div>
                  <Slider
                    value={[state.logoSize]}
                    onValueChange={(v) => update({ logoSize: Array.isArray(v) ? v[0] : v })}
                    min={20}
                    max={40}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label className="text-sm">Logo padding</Label>
                    <span className="text-xs text-muted-foreground">{state.logoMargin}px</span>
                  </div>
                  <Slider
                    value={[state.logoMargin]}
                    onValueChange={(v) => update({ logoMargin: Array.isArray(v) ? v[0] : v })}
                    min={0}
                    max={16}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    checked={state.logoWhiteBg}
                    onCheckedChange={(v) => update({ logoWhiteBg: !!v })}
                  />
                  <Label className="text-sm font-normal">White background behind logo</Label>
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    checked={state.removeBgBehindLogo}
                    onCheckedChange={(v) => update({ removeBgBehindLogo: !!v })}
                  />
                  <Label className="text-sm font-normal">Remove background behind logo dots</Label>
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    checked={state.logoAsBackground}
                    onCheckedChange={(v) => update({ logoAsBackground: !!v })}
                  />
                  <Label className="text-sm font-normal">Use logo as background</Label>
                </div>

                {state.logoAsBackground && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <Label className="text-sm">Background opacity</Label>
                      <span className="text-xs text-muted-foreground">{state.logoBgOpacity}%</span>
                    </div>
                    <Slider
                      value={[state.logoBgOpacity]}
                      onValueChange={(v) => update({ logoBgOpacity: Array.isArray(v) ? v[0] : v })}
                      min={10}
                      max={60}
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <p className="text-xs text-muted-foreground">
            Error correction is automatically set for best scannability.
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
