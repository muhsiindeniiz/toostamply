import { Separator } from '@/components/ui/separator';
import { FromSection } from '@/components/invoice/sections/FromSection';
import { BillToSection } from '@/components/invoice/sections/BillToSection';
import { InvoiceDetailsSection } from '@/components/invoice/sections/InvoiceDetailsSection';
import { LineItemsSection } from '@/components/invoice/sections/LineItemsSection';
import { TotalsSection } from '@/components/invoice/sections/TotalsSection';
import { PaymentNotesSection } from '@/components/invoice/sections/PaymentNotesSection';
import { CustomizeSection } from '@/components/invoice/sections/CustomizeSection';
import { InvoiceHistory } from '@/components/invoice/sections/InvoiceHistory';
import type { InvoiceState, LineItem, SavedClient, InvoiceRecord } from '@/types/invoice';

interface InvoiceFormProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
  addItem: (type?: 'line' | 'heading') => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, partial: Partial<LineItem>) => void;
  duplicateItem: (id: string) => void;
  reorderItems: (from: number, to: number) => void;
  saveBusiness: () => void;
  savedClients: SavedClient[];
  loadClient: (id: string) => void;
  saveClient: () => void;
  removeClient: (id: string) => void;
  history: InvoiceRecord[];
  loadFromHistory: (id: string) => void;
  deleteFromHistory: (id: string) => void;
  clearHistory: () => void;
  onDownloadFromHistory: (id: string) => void;
  getNextNumber: () => string;
}

export function InvoiceForm({
  state,
  update,
  addItem,
  removeItem,
  updateItem,
  duplicateItem,
  reorderItems,
  saveBusiness,
  savedClients,
  loadClient,
  saveClient,
  removeClient,
  history,
  loadFromHistory,
  deleteFromHistory,
  clearHistory,
  onDownloadFromHistory,
  getNextNumber,
}: InvoiceFormProps) {
  return (
    <div className="space-y-5">
      <FromSection state={state} update={update} saveBusiness={saveBusiness} />
      <Separator />
      <BillToSection
        state={state}
        update={update}
        savedClients={savedClients}
        onLoadClient={loadClient}
        onSaveClient={saveClient}
        onRemoveClient={removeClient}
      />
      <Separator />
      <InvoiceDetailsSection state={state} update={update} getNextNumber={getNextNumber} />
      <Separator />
      <LineItemsSection
        state={state}
        onUpdateItem={updateItem}
        onRemoveItem={removeItem}
        onDuplicateItem={duplicateItem}
        onAddItem={addItem}
        onReorderItems={reorderItems}
      />
      <Separator />
      <TotalsSection state={state} update={update} />
      <Separator />
      <PaymentNotesSection state={state} update={update} />
      <Separator />
      <CustomizeSection state={state} update={update} />
      <Separator />
      <InvoiceHistory
        history={history}
        onLoad={loadFromHistory}
        onDelete={deleteFromHistory}
        onClear={clearHistory}
        onDownload={onDownloadFromHistory}
      />
    </div>
  );
}
