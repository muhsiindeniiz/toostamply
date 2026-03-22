import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function SMSForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="sms-phone">Phone Number</Label>
        <Input id="sms-phone" type="tel" placeholder="+1 555 000 0000" value={state.smsPhone} onChange={(e) => update({ smsPhone: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="sms-msg">Message</Label>
        <Textarea
          id="sms-msg"
          rows={2}
          maxLength={160}
          value={state.smsMessage}
          onChange={(e) => update({ smsMessage: e.target.value })}
        />
        <p className="text-xs text-muted-foreground mt-1">
          {state.smsMessage.length} / 160 characters
        </p>
      </div>
    </div>
  );
}
