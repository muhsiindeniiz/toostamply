import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function WebsiteForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="url">Website URL</Label>
        <Input
          id="url"
          type="url"
          placeholder="https://your-website.com"
          value={state.url}
          onChange={(e) => update({ url: e.target.value })}
          autoFocus
          className="relative z-10"
        />
        <p className="text-xs text-muted-foreground mt-2">
          {state.url.length} characters
        </p>
      </div>
    </div>
  );
}
