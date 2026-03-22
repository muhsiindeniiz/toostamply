import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SavedClientSelect } from '@/components/invoice/SavedClientSelect';
import { CountrySelect } from '@/components/invoice/CountrySelect';
import type { InvoiceState, SavedClient } from '@/types/invoice';

interface BillToSectionProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
  savedClients: SavedClient[];
  onLoadClient: (id: string) => void;
  onSaveClient: () => void;
  onRemoveClient: (id: string) => void;
}

export function BillToSection({
  state,
  update,
  savedClients,
  onLoadClient,
  onSaveClient,
  onRemoveClient,
}: BillToSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Bill To (Client)</p>
        <SavedClientSelect
          clients={savedClients}
          onLoad={onLoadClient}
          onSave={onSaveClient}
          onRemove={onRemoveClient}
        />
      </div>

      <div className="space-y-2">
        <div>
          <Label className="text-xs">Client name</Label>
          <Input
            value={state.clientName}
            onChange={(e) => update({ clientName: e.target.value })}
            placeholder="Client Name or Company"
            className="h-8 text-sm"
          />
        </div>
        <div>
          <Label className="text-xs">Contact person</Label>
          <Input
            value={state.contactPerson}
            onChange={(e) => update({ contactPerson: e.target.value })}
            placeholder="Contact Name (optional)"
            className="h-8 text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs">Client email</Label>
            <Input
              type="email"
              value={state.clientEmail}
              onChange={(e) => update({ clientEmail: e.target.value })}
              placeholder="client@company.com"
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Client phone</Label>
            <Input
              value={state.clientPhone}
              onChange={(e) => update({ clientPhone: e.target.value })}
              placeholder="+1 555 000 0001 (optional)"
              className="h-8 text-sm"
            />
          </div>
        </div>
        <div>
          <Label className="text-xs">Address line 1</Label>
          <Input
            value={state.clientAddressLine1}
            onChange={(e) => update({ clientAddressLine1: e.target.value })}
            placeholder="Street address"
            className="h-8 text-sm"
          />
        </div>
        <div>
          <Label className="text-xs">Address line 2</Label>
          <Input
            value={state.clientAddressLine2}
            onChange={(e) => update({ clientAddressLine2: e.target.value })}
            placeholder="Suite, unit, etc. (optional)"
            className="h-8 text-sm"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <Label className="text-xs">City</Label>
            <Input
              value={state.clientCity}
              onChange={(e) => update({ clientCity: e.target.value })}
              placeholder="City"
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">State</Label>
            <Input
              value={state.clientState}
              onChange={(e) => update({ clientState: e.target.value })}
              placeholder="State"
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Postal code</Label>
            <Input
              value={state.clientPostalCode}
              onChange={(e) => update({ clientPostalCode: e.target.value })}
              placeholder="Zip"
              className="h-8 text-sm"
            />
          </div>
        </div>
        <div>
          <Label className="text-xs">Country</Label>
          <CountrySelect value={state.clientCountry} onChange={(v) => update({ clientCountry: v })} />
        </div>
      </div>
    </div>
  );
}
