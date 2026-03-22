import { RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CurrencySelect } from '@/components/invoice/CurrencySelect';
import { LanguageSelect } from '@/components/invoice/LanguageSelect';
import type { InvoiceState } from '@/types/invoice';

interface InvoiceDetailsSectionProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
  getNextNumber: () => string;
}

const dueDatePills = [
  { label: 'Net 7', days: 7 },
  { label: 'Net 14', days: 14 },
  { label: 'Net 30', days: 30 },
  { label: 'Net 60', days: 60 },
  { label: 'On receipt', days: 0 },
];

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getActivePill(invoiceDate: string, dueDate: string): number | null {
  if (!invoiceDate || !dueDate) return null;
  const d1 = new Date(invoiceDate + 'T00:00:00');
  const d2 = new Date(dueDate + 'T00:00:00');
  const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  const pill = dueDatePills.find((p) => p.days === diff);
  return pill ? pill.days : null;
}

export function InvoiceDetailsSection({ state, update, getNextNumber }: InvoiceDetailsSectionProps) {
  const activePill = getActivePill(state.invoiceDate, state.dueDate);

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Invoice Details</p>

      <div className="space-y-2">
        <div>
          <Label className="text-xs">Invoice number</Label>
          <div className="flex items-center gap-1">
            <Input
              value={state.invoiceNumber}
              onChange={(e) => update({ invoiceNumber: e.target.value })}
              placeholder="INV-001"
              className="h-8 text-sm flex-1"
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={() => update({ invoiceNumber: getNextNumber() })}
              title="Next number"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs">Invoice date</Label>
            <Input
              type="date"
              value={state.invoiceDate}
              onChange={(e) => update({ invoiceDate: e.target.value })}
              className="h-8 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Due date</Label>
            <Input
              type="date"
              value={state.dueDate}
              onChange={(e) => update({ dueDate: e.target.value })}
              className="h-8 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {dueDatePills.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() =>
                update({ dueDate: addDays(state.invoiceDate, pill.days) })
              }
              className={`px-2.5 py-0.5 rounded-full text-xs transition-colors cursor-pointer ${
                activePill === pill.days
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <div>
          <Label className="text-xs">P.O. Number</Label>
          <Input
            value={state.poNumber}
            onChange={(e) => update({ poNumber: e.target.value })}
            placeholder="PO-12345 (optional)"
            className="h-8 text-sm"
          />
        </div>

        <div>
          <Label className="text-xs">Currency</Label>
          <CurrencySelect
            value={state.currency}
            onChange={(code, symbol) => update({ currency: code, currencySymbol: symbol })}
          />
        </div>

        <div>
          <Label className="text-xs">Language</Label>
          <LanguageSelect value={state.language} onChange={(code) => update({ language: code })} />
        </div>
      </div>
    </div>
  );
}
