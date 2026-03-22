import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function TextForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="text-content">Text</Label>
        <Textarea
          id="text-content"
          rows={5}
          maxLength={500}
          placeholder="Enter any text up to 500 characters"
          value={state.textContent}
          onChange={(e) => update({ textContent: e.target.value })}
        />
        <p className="text-xs text-muted-foreground mt-1">
          {state.textContent.length} / 500 characters
        </p>
      </div>
    </div>
  );
}
