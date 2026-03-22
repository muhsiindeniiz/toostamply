import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function PhoneForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="phone-num">Phone Number</Label>
        <Input id="phone-num" type="tel" placeholder="+1 555 000 0000" value={state.phoneNumber} onChange={(e) => update({ phoneNumber: e.target.value })} />
      </div>
    </div>
  );
}
