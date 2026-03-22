import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { formatCurrency, computeTotals } from '@/lib/invoiceTotals';
import type { InvoiceState } from '@/types/invoice';

interface TotalsSectionProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
}

export function TotalsSection({ state, update }: TotalsSectionProps) {
  const totals = computeTotals(state);

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Totals</p>

      <div className="space-y-2 text-sm">
        {/* Subtotal */}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="tabular-nums">{formatCurrency(totals.subtotal, state.currency, state.currencySymbol)}</span>
        </div>

        {/* Discount */}
        <div className="flex items-center gap-2">
          <Switch
            id="discount"
            checked={state.discountEnabled}
            onCheckedChange={(c) => update({ discountEnabled: c })}
          />
          <Label htmlFor="discount" className="text-xs">Discount</Label>
        </div>
        {state.discountEnabled && (
          <div className="flex items-center gap-2 pl-8">
            <Input
              type="number"
              value={state.discountValue || ''}
              onChange={(e) => update({ discountValue: parseFloat(e.target.value) || 0 })}
              className="h-7 w-20 text-sm"
              min={0}
              step={1}
            />
            <div className="flex rounded-md border overflow-hidden">
              <button
                type="button"
                onClick={() => update({ discountType: 'percent' })}
                className={`px-2 py-0.5 text-xs cursor-pointer ${
                  state.discountType === 'percent' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}
              >
                %
              </button>
              <button
                type="button"
                onClick={() => update({ discountType: 'fixed' })}
                className={`px-2 py-0.5 text-xs cursor-pointer ${
                  state.discountType === 'fixed' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}
              >
                {state.currencySymbol}
              </button>
            </div>
            <span className="text-xs text-muted-foreground ml-auto tabular-nums">
              -{formatCurrency(totals.discountAmount, state.currency, state.currencySymbol)}
            </span>
          </div>
        )}

        {/* Tax 1 */}
        <div className="flex items-center gap-2">
          <Switch
            id="tax1"
            checked={state.tax1Enabled}
            onCheckedChange={(c) => update({ tax1Enabled: c })}
          />
          <Label htmlFor="tax1" className="text-xs">Tax</Label>
        </div>
        {state.tax1Enabled && (
          <div className="flex items-center gap-2 pl-8">
            <Input
              value={state.tax1Name}
              onChange={(e) => update({ tax1Name: e.target.value })}
              placeholder="VAT, GST, Sales Tax"
              className="h-7 flex-1 text-sm"
            />
            <Input
              type="number"
              value={state.tax1Rate || ''}
              onChange={(e) => update({ tax1Rate: parseFloat(e.target.value) || 0 })}
              className="h-7 w-16 text-sm text-right"
              min={0}
              step={1}
            />
            <span className="text-xs">%</span>
            <span className="text-xs text-muted-foreground ml-auto tabular-nums">
              {formatCurrency(totals.tax1Amount, state.currency, state.currencySymbol)}
            </span>
          </div>
        )}

        {/* Tax 2 */}
        <div className="flex items-center gap-2">
          <Switch
            id="tax2"
            checked={state.tax2Enabled}
            onCheckedChange={(c) => update({ tax2Enabled: c })}
          />
          <Label htmlFor="tax2" className="text-xs">Tax 2</Label>
        </div>
        {state.tax2Enabled && (
          <div className="flex items-center gap-2 pl-8">
            <Input
              value={state.tax2Name}
              onChange={(e) => update({ tax2Name: e.target.value })}
              placeholder="Tax 2"
              className="h-7 flex-1 text-sm"
            />
            <Input
              type="number"
              value={state.tax2Rate || ''}
              onChange={(e) => update({ tax2Rate: parseFloat(e.target.value) || 0 })}
              className="h-7 w-16 text-sm text-right"
              min={0}
              step={1}
            />
            <span className="text-xs">%</span>
            <span className="text-xs text-muted-foreground ml-auto tabular-nums">
              {formatCurrency(totals.tax2Amount, state.currency, state.currencySymbol)}
            </span>
          </div>
        )}

        {/* Shipping */}
        <div className="flex items-center gap-2">
          <Switch
            id="shipping"
            checked={state.shippingEnabled}
            onCheckedChange={(c) => update({ shippingEnabled: c })}
          />
          <Label htmlFor="shipping" className="text-xs">Shipping</Label>
        </div>
        {state.shippingEnabled && (
          <div className="flex items-center gap-2 pl-8">
            <Input
              type="number"
              value={state.shippingAmount || ''}
              onChange={(e) => update({ shippingAmount: parseFloat(e.target.value) || 0 })}
              className="h-7 w-24 text-sm"
              min={0}
              step={1}
            />
          </div>
        )}

        {/* Total */}
        <div className="flex justify-between pt-2 border-t font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatCurrency(totals.total, state.currency, state.currencySymbol)}</span>
        </div>

        {/* Amount Paid */}
        <div className="flex items-center gap-2">
          <Switch
            id="paid"
            checked={state.amountPaidEnabled}
            onCheckedChange={(c) => update({ amountPaidEnabled: c })}
          />
          <Label htmlFor="paid" className="text-xs">Amount paid</Label>
        </div>
        {state.amountPaidEnabled && (
          <div className="flex items-center gap-2 pl-8">
            <Input
              type="number"
              value={state.amountPaidValue || ''}
              onChange={(e) => update({ amountPaidValue: parseFloat(e.target.value) || 0 })}
              className="h-7 w-24 text-sm"
              min={0}
              step={1}
            />
          </div>
        )}

        {/* Balance Due */}
        <div className="flex justify-between pt-2 border-t text-base font-bold">
          <span>Balance Due</span>
          <span className="tabular-nums">{formatCurrency(totals.balanceDue, state.currency, state.currencySymbol)}</span>
        </div>
      </div>
    </div>
  );
}
