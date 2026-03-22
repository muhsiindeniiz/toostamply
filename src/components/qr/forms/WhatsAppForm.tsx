import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function WhatsAppForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="wa-phone">Phone Number (with country code)</Label>
        <Input id="wa-phone" type="tel" placeholder="+1 555 000 0000" value={state.whatsappPhone} onChange={(e) => update({ whatsappPhone: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="wa-msg">Pre-filled Message (optional)</Label>
        <Textarea id="wa-msg" rows={2} value={state.whatsappMessage} onChange={(e) => update({ whatsappMessage: e.target.value })} />
      </div>
    </div>
  );
}
