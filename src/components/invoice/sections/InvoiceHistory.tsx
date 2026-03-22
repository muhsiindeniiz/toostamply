import { FileText, Download, Trash2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/collapsible';
import { formatCurrency, computeTotals } from '@/lib/invoiceTotals';
import type { InvoiceRecord } from '@/types/invoice';

interface InvoiceHistoryProps {
  history: InvoiceRecord[];
  onLoad: (id: string) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  onDownload: (id: string) => void;
}

export function InvoiceHistory({ history, onLoad, onDelete, onClear, onDownload }: InvoiceHistoryProps) {
  if (history.length === 0) return null;

  return (
    <Collapsible>
      <CollapsibleTrigger
        render={
          <button
            type="button"
            className="flex items-center gap-2 w-full text-xs font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-2"
          >
            <FileText className="h-3.5 w-3.5" />
            Invoice history ({history.length} saved)
          </button>
        }
      />
      <CollapsibleContent>
        <div className="space-y-1 mt-2">
          {history.map((record) => {
            const totals = computeTotals(record.state);
            return (
              <div
                key={record.id}
                className="flex items-center gap-2 rounded-md p-2 text-xs hover:bg-muted transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{record.state.invoiceNumber}</div>
                  <div className="text-muted-foreground truncate">
                    {record.state.clientName || 'No client'} &middot;{' '}
                    {formatCurrency(totals.balanceDue, record.state.currency, record.state.currencySymbol)}
                  </div>
                </div>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                    record.state.status === 'Paid'
                      ? 'bg-green-100 text-green-700'
                      : record.state.status === 'Sent'
                        ? 'bg-blue-100 text-blue-700'
                        : record.state.status === 'Overdue'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {record.state.status}
                </span>
                <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={() => onLoad(record.id)} title="Load">
                  <FileText className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={() => onDownload(record.id)} title="Download">
                  <Download className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0 text-destructive" onClick={() => onDelete(record.id)} title="Delete">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            );
          })}
        </div>
        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-destructive mt-2 w-full"
            onClick={() => {
              if (confirm('Clear all invoice history?')) onClear();
            }}
          >
            <AlertTriangle className="h-3 w-3 mr-1" />
            Clear all history
          </Button>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}
