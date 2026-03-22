import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function VCardForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="vc-fn">First Name</Label>
          <Input id="vc-fn" value={state.vcardFirstName} onChange={(e) => update({ vcardFirstName: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="vc-ln">Last Name</Label>
          <Input id="vc-ln" value={state.vcardLastName} onChange={(e) => update({ vcardLastName: e.target.value })} />
        </div>
      </div>
      <div>
        <Label htmlFor="vc-pm">Phone (Mobile)</Label>
        <Input id="vc-pm" type="tel" value={state.vcardPhoneMobile} onChange={(e) => update({ vcardPhoneMobile: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="vc-pw">Phone (Work)</Label>
        <Input id="vc-pw" type="tel" value={state.vcardPhoneWork} onChange={(e) => update({ vcardPhoneWork: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="vc-email">Email</Label>
        <Input id="vc-email" type="email" value={state.vcardEmail} onChange={(e) => update({ vcardEmail: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="vc-company">Company</Label>
        <Input id="vc-company" value={state.vcardCompany} onChange={(e) => update({ vcardCompany: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="vc-title">Job Title</Label>
        <Input id="vc-title" value={state.vcardJobTitle} onChange={(e) => update({ vcardJobTitle: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="vc-web">Website</Label>
        <Input id="vc-web" type="url" value={state.vcardWebsite} onChange={(e) => update({ vcardWebsite: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="vc-addr">Address</Label>
        <Input id="vc-addr" value={state.vcardAddress} onChange={(e) => update({ vcardAddress: e.target.value })} />
      </div>
    </div>
  );
}
