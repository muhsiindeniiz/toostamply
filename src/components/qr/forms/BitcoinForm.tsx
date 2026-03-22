import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function BitcoinForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="btc-addr">Bitcoin Address</Label>
        <Input id="btc-addr" placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa" value={state.bitcoinAddress} onChange={(e) => update({ bitcoinAddress: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="btc-amt">Amount (BTC)</Label>
        <Input id="btc-amt" type="number" step="0.00000001" placeholder="0.001" value={state.bitcoinAmount} onChange={(e) => update({ bitcoinAmount: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="btc-msg">Message (optional)</Label>
        <Input id="btc-msg" value={state.bitcoinMessage} onChange={(e) => update({ bitcoinMessage: e.target.value })} />
      </div>
    </div>
  );
}
