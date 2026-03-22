import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import type { InvoiceState } from '@/types/invoice';

interface PaymentNotesSectionProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
}

export function PaymentNotesSection({ state, update }: PaymentNotesSectionProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Payment & Notes</p>

      <div className="space-y-2">
        <div>
          <Label className="text-xs">Payment instructions</Label>
          <Textarea
            value={state.paymentInstructions}
            onChange={(e) => update({ paymentInstructions: e.target.value })}
            placeholder="Add your bank account details, PayPal address, payment link, or any payment instructions for your client."
            rows={4}
            className="text-sm resize-none"
          />
        </div>

        <div>
          <Label className="text-xs">Notes</Label>
          <Textarea
            value={state.notes}
            onChange={(e) => update({ notes: e.target.value })}
            placeholder="Thank you for your business! Any special notes or additional information."
            rows={3}
            className="text-sm resize-none"
          />
        </div>

        <div>
          <Label className="text-xs">Terms & conditions</Label>
          <Textarea
            value={state.terms}
            onChange={(e) => update({ terms: e.target.value })}
            placeholder="Payment due within 30 days. Late payments subject to 1.5% monthly interest."
            rows={3}
            className="text-sm resize-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Switch
            id="show-terms"
            checked={state.showTerms}
            onCheckedChange={(c) => update({ showTerms: c })}
          />
          <Label htmlFor="show-terms" className="text-xs text-muted-foreground">
            Show terms on invoice
          </Label>
        </div>
      </div>
    </div>
  );
}
