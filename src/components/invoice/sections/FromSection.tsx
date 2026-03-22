import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { LogoUpload } from '@/components/invoice/LogoUpload';
import { CountrySelect } from '@/components/invoice/CountrySelect';
import type { InvoiceState } from '@/types/invoice';

interface FromSectionProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
  saveBusiness: () => void;
}

export function FromSection({ state, update, saveBusiness }: FromSectionProps) {
  const handleSaveToggle = (checked: boolean) => {
    if (checked) saveBusiness();
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">From (Your Business)</p>

      <LogoUpload logoDataUrl={state.logoDataUrl} onChange={(v) => update({ logoDataUrl: v })} />

      <div className="space-y-2">
        <div>
          <Label className="text-xs">Business name</Label>
          <Input
            value={state.businessName}
            onChange={(e) => update({ businessName: e.target.value })}
            placeholder="Your Business Name"
            className="h-8 text-sm"
          />
        </div>
        <div>
          <Label className="text-xs">Your name</Label>
          <Input
            value={state.yourName}
            onChange={(e) => update({ yourName: e.target.value })}
            placeholder="John Smith"
            className="h-8 text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs">Email</Label>
            <Input
              type="email"
              value={state.email}
              onChange={(e) => update({ email: e.target.value })}
              placeholder="you@yourbusiness.com"
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Phone</Label>
            <Input
              value={state.phone}
              onChange={(e) => update({ phone: e.target.value })}
              placeholder="+1 555 000 0000"
              className="h-8 text-sm"
            />
          </div>
        </div>
        <div>
          <Label className="text-xs">Address line 1</Label>
          <Input
            value={state.addressLine1}
            onChange={(e) => update({ addressLine1: e.target.value })}
            placeholder="123 Main Street"
            className="h-8 text-sm"
          />
        </div>
        <div>
          <Label className="text-xs">Address line 2</Label>
          <Input
            value={state.addressLine2}
            onChange={(e) => update({ addressLine2: e.target.value })}
            placeholder="Suite 400 (optional)"
            className="h-8 text-sm"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <Label className="text-xs">City</Label>
            <Input
              value={state.city}
              onChange={(e) => update({ city: e.target.value })}
              placeholder="San Francisco"
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">State / Province</Label>
            <Input
              value={state.state}
              onChange={(e) => update({ state: e.target.value })}
              placeholder="CA"
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Postal code</Label>
            <Input
              value={state.postalCode}
              onChange={(e) => update({ postalCode: e.target.value })}
              placeholder="94102"
              className="h-8 text-sm"
            />
          </div>
        </div>
        <div>
          <Label className="text-xs">Country</Label>
          <CountrySelect value={state.country} onChange={(v) => update({ country: v })} />
        </div>
        <div>
          <Label className="text-xs">Website</Label>
          <Input
            value={state.website}
            onChange={(e) => update({ website: e.target.value })}
            placeholder="www.yourbusiness.com (optional)"
            className="h-8 text-sm"
          />
        </div>
        <div>
          <Label className="text-xs">Tax ID / VAT number</Label>
          <Input
            value={state.taxId}
            onChange={(e) => update({ taxId: e.target.value })}
            placeholder="VAT123456789 (optional)"
            className="h-8 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <Switch id="save-biz" defaultChecked onCheckedChange={handleSaveToggle} />
        <Label htmlFor="save-biz" className="text-xs text-muted-foreground">
          Save my business details
        </Label>
      </div>
    </div>
  );
}
