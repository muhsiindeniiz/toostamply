import type { InvoiceState } from '@/types/invoice';
import { computeTotals, formatCurrency, formatInvoiceDate } from '@/lib/invoiceTotals';
import { getLabels } from '@/lib/invoiceTranslations';

export async function generateAndDownloadPDF(state: InvoiceState): Promise<void> {
  // Dynamic imports to keep main bundle small
  const [{ pdf }, { InvoicePDFDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('@/components/invoice/pdf/InvoicePDFDocument'),
    import('@/lib/pdfFonts'),
  ]);

  const labels = getLabels(state.language);
  const totals = computeTotals(state);
  const fmt = (n: number) => formatCurrency(n, state.currency, state.currencySymbol);
  const fmtDate = (d: string) => formatInvoiceDate(d, state.dateFormat);

  // Determine font family (Elegant always uses Merriweather)
  const fontFamily = state.template === 6 ? 'Merriweather' : state.fontFamily;

  const doc = InvoicePDFDocument({
    template: state.template,
    state,
    labels,
    totals,
    fmt,
    fmtDate,
    fontFamily,
  });

  const blob = await pdf(doc).toBlob();

  // Build filename
  const clientSlug = state.clientName
    ? state.clientName.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '')
    : 'invoice';
  const filename = `${state.invoiceNumber}-${clientSlug}.pdf`;

  // Trigger download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
