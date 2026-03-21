import type { SignatureData } from '@/types/signature';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ContactSectionProps {
  data: SignatureData;
  onUpdate: (updates: Partial<SignatureData>) => void;
}

export function ContactSection({ data, onUpdate }: ContactSectionProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="john@acme.com"
          value={data.email}
          onChange={(e) => onUpdate({ email: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={data.phone}
          onChange={(e) => onUpdate({ phone: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mobile">Mobile</Label>
        <Input
          id="mobile"
          type="tel"
          placeholder="+1 (555) 987-6543"
          value={data.mobile}
          onChange={(e) => onUpdate({ mobile: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          type="url"
          placeholder="https://acme.com"
          value={data.website}
          onChange={(e) => onUpdate({ website: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          placeholder="123 Main St, San Francisco, CA"
          value={data.address}
          onChange={(e) => onUpdate({ address: e.target.value })}
        />
      </div>
    </div>
  );
}
