import { computeTotals, formatCurrency } from '@/lib/invoiceTotals';
import { getLabels } from '@/lib/invoiceTranslations';
import type { InvoiceState } from '@/types/invoice';

interface TotalsDisplayProps {
  state: InvoiceState;
  brandColor?: string;
}

export function TotalsDisplay({ state, brandColor }: TotalsDisplayProps) {
  const totals = computeTotals(state);
  const labels = getLabels(state.language);
  const fmt = (n: number) => formatCurrency(n, state.currency, state.currencySymbol);

  return (
    <div className="space-y-1 text-[11px]">
      <div className="flex justify-between">
        <span className="text-gray-500 uppercase text-[10px]">{labels.subtotal}</span>
        <span>{fmt(totals.subtotal)}</span>
      </div>
      {state.discountEnabled && totals.discountAmount > 0 && (
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-[10px]">
            {labels.discount}
            {state.discountType === 'percent' ? ` (${state.discountValue}%)` : ''}
          </span>
          <span>-{fmt(totals.discountAmount)}</span>
        </div>
      )}
      {state.tax1Enabled && totals.tax1Amount > 0 && (
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-[10px]">{state.tax1Name} ({state.tax1Rate}%)</span>
          <span>{fmt(totals.tax1Amount)}</span>
        </div>
      )}
      {state.tax2Enabled && totals.tax2Amount > 0 && (
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-[10px]">{state.tax2Name} ({state.tax2Rate}%)</span>
          <span>{fmt(totals.tax2Amount)}</span>
        </div>
      )}
      {state.shippingEnabled && totals.shippingAmount > 0 && (
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-[10px]">{labels.shipping}</span>
          <span>{fmt(totals.shippingAmount)}</span>
        </div>
      )}
      <div className="flex justify-between font-semibold pt-1 border-t border-gray-200">
        <span>{labels.total}</span>
        <span>{fmt(totals.total)}</span>
      </div>
      {state.amountPaidEnabled && totals.amountPaid > 0 && (
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-[10px]">{labels.amountPaid}</span>
          <span>-{fmt(totals.amountPaid)}</span>
        </div>
      )}
      <div
        className="flex justify-between font-bold text-sm pt-1 border-t-2"
        style={{ borderColor: brandColor || '#111827' }}
      >
        <span>{labels.balanceDue}</span>
        <span>{fmt(totals.balanceDue)}</span>
      </div>
    </div>
  );
}
