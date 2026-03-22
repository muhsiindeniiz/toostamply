import { Download, Link2, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InvoiceStatusBadge } from '@/components/invoice/InvoiceStatusBadge';
import { TotalsDisplay } from '@/components/invoice/TotalsDisplay';
import { getLabels } from '@/lib/invoiceTranslations';
import { formatCurrency, formatInvoiceDate } from '@/lib/invoiceTotals';
import type { InvoiceState } from '@/types/invoice';

function getFontStack(font: string): string {
  switch (font) {
    case 'Inter': return "'Inter', system-ui, sans-serif";
    case 'Roboto': return "'Roboto', system-ui, sans-serif";
    case 'Merriweather': return "'Merriweather', Georgia, serif";
    case 'Playfair Display': return "'Playfair Display', Georgia, serif";
    default: return 'system-ui, sans-serif';
  }
}

interface InvoicePreviewProps {
  state: InvoiceState;
  onDownload: () => void;
  onCopyLink: () => void;
  onMarkSent: () => void;
  isGenerating: boolean;
}

export function InvoicePreview({
  state,
  onDownload,
  onCopyLink,
  onMarkSent,
  isGenerating,
}: InvoicePreviewProps) {
  const labels = getLabels(state.language);
  const fmt = (n: number) => formatCurrency(n, state.currency, state.currencySymbol);
  const fmtDate = (d: string) => formatInvoiceDate(d, state.dateFormat);
  const lineItems = state.items.filter((i) => i.type === 'line' || i.type === 'heading');

  // Build address strings
  const bizAddr = [state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country].filter(Boolean);
  const clientAddr = [state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry].filter(Boolean);

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className="text-sm font-medium mr-auto">{state.invoiceNumber}</span>
        <InvoiceStatusBadge status={state.status} dueDate={state.dueDate} />
        <Button variant="ghost" size="sm" className="text-xs" onClick={onCopyLink}>
          <Link2 className="h-3.5 w-3.5 mr-1" />
          Copy link
        </Button>
        <Button variant="ghost" size="sm" className="text-xs" onClick={onMarkSent}>
          <Send className="h-3.5 w-3.5 mr-1" />
          Mark as sent
        </Button>
        <Button size="sm" onClick={onDownload} disabled={isGenerating}>
          {isGenerating ? (
            <>
              <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5 mr-1" />
              Download PDF
            </>
          )}
        </Button>
      </div>

      {/* A4 Paper Preview */}
      <div className="bg-white rounded-lg shadow-lg border overflow-hidden" style={{ aspectRatio: '1 / 1.414' }}>
        <div className="p-8 text-[#111827] h-full flex flex-col" style={{ fontSize: '11px', fontFamily: getFontStack(state.template === 6 ? 'Merriweather' : state.fontFamily) }}>
          {state.template === 1 && <ClassicPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 2 && <ModernPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 3 && <MinimalPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 4 && <BoldPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 5 && <ProfessionalPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 6 && <ElegantPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 7 && <StartupPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 8 && <CorporatePreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 9 && <CreativePreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 10 && <CleanPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 11 && <ContrastPreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
          {state.template === 12 && <StripePreview state={state} labels={labels} fmt={fmt} fmtDate={fmtDate} bizAddr={bizAddr} clientAddr={clientAddr} lineItems={lineItems} />}
        </div>
      </div>
    </div>
  );
}

// ─── Shared types for template previews ───
import type { InvoiceLabels } from '@/lib/invoiceTranslations';
import type { LineItem } from '@/types/invoice';

interface TemplatePreviewProps {
  state: InvoiceState;
  labels: InvoiceLabels;
  fmt: (n: number) => string;
  fmtDate: (d: string) => string;
  bizAddr: string[];
  clientAddr: string[];
  lineItems: LineItem[];
}

// ─── Items Table (shared) ───
function ItemsTable({ state, labels, fmt, lineItems, headerBg, headerText, altRow }: {
  state: InvoiceState;
  labels: InvoiceLabels;
  fmt: (n: number) => string;
  lineItems: LineItem[];
  headerBg?: string;
  headerText?: string;
  altRow?: boolean;
}) {
  return (
    <table className="w-full text-left" style={{ fontSize: '10px' }}>
      <thead>
        <tr style={{ backgroundColor: headerBg || 'transparent', color: headerText || state.brandColor }}>
          <th className="py-1.5 px-2 font-medium uppercase tracking-wider" style={{ width: '45%' }}>{labels.description}</th>
          <th className="py-1.5 px-2 font-medium uppercase tracking-wider text-right" style={{ width: '10%' }}>{labels.quantity}</th>
          <th className="py-1.5 px-2 font-medium uppercase tracking-wider text-right" style={{ width: '20%' }}>{labels.rate}</th>
          <th className="py-1.5 px-2 font-medium uppercase tracking-wider text-right" style={{ width: '25%' }}>{labels.amount}</th>
        </tr>
      </thead>
      <tbody>
        {lineItems.map((item, i) => {
          if (item.type === 'heading') {
            return (
              <tr key={item.id}>
                <td colSpan={4} className="py-1.5 px-2 font-bold" style={{ color: state.brandColor }}>
                  {item.description}
                </td>
              </tr>
            );
          }
          return (
            <tr key={item.id} style={altRow && i % 2 === 1 ? { backgroundColor: '#f9fafb' } : undefined}>
              <td className="py-1.5 px-2">{item.description}</td>
              <td className="py-1.5 px-2 text-right tabular-nums">{item.quantity}</td>
              <td className="py-1.5 px-2 text-right tabular-nums">{fmt(item.rate)}</td>
              <td className="py-1.5 px-2 text-right tabular-nums">{fmt(item.quantity * item.rate)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// ─── Footer (shared) ───
function PreviewFooter({ website }: { website?: string }) {
  return (
    <div className="mt-auto pt-4 text-center text-[9px] text-gray-400">
      {website && <span>{website} &middot; </span>}
      Generated with TooStamply
    </div>
  );
}

// ─── Info Row (shared) ───
function InfoPair({ label, value, color }: { label: string; value: string; color?: string }) {
  if (!value) return null;
  return (
    <div>
      <span className="uppercase text-[9px] tracking-wider" style={{ color: color || '#9ca3af' }}>{label}</span>
      <div className="text-[11px]">{value}</div>
    </div>
  );
}

// ─── Template 1: Classic ───
function ClassicPreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-start gap-3">
          {state.showLogo && state.logoDataUrl && (
            <img src={state.logoDataUrl} alt="Logo" className="max-h-[40px] max-w-[100px] object-contain" />
          )}
          <div>
            {state.businessName && <div className="font-bold text-[13px]">{state.businessName}</div>}
            {bizAddr.map((line, i) => <div key={i} className="text-gray-500 text-[10px]">{line}</div>)}
            {state.email && <div className="text-gray-500 text-[10px]">{state.email}</div>}
            {state.phone && <div className="text-gray-500 text-[10px]">{state.phone}</div>}
            {state.showTaxId && state.taxId && <div className="text-gray-500 text-[10px]">{labels.taxId}: {state.taxId}</div>}
          </div>
        </div>
        {state.showInvoiceTitle && (
          <div className="text-[22px] font-bold" style={{ color: state.brandColor }}>{labels.invoice}</div>
        )}
      </div>

      <div className="w-full h-px mb-4" style={{ backgroundColor: state.brandColor }} />

      {/* Bill To + Details */}
      <div className="flex justify-between mb-4">
        <div>
          <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.billTo}</span>
          {state.clientName && <div className="font-semibold text-[11px]">{state.clientName}</div>}
          {state.contactPerson && <div className="text-[10px] text-gray-500">{state.contactPerson}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
          {state.clientEmail && <div className="text-[10px] text-gray-500">{state.clientEmail}</div>}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} />
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} />}
          {state.showPoNumber && state.poNumber && <InfoPair label={labels.poNumber} value={state.poNumber} />}
        </div>
      </div>

      {/* Items */}
      <ItemsTable
        state={state}
        labels={labels}
        fmt={fmt}
        lineItems={lineItems}
        headerBg={state.brandColor + '1a'}
        altRow
      />

      {/* Totals */}
      <div className="flex justify-end mt-3">
        <div className="w-48">
          <TotalsDisplay state={state} brandColor={state.brandColor} />
        </div>
      </div>

      {/* Notes */}
      <div className="mt-4 space-y-2">
        {state.showPaymentInstructions && state.paymentInstructions && (
          <div>
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.paymentInstructions}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.paymentInstructions}</p>
          </div>
        )}
        {state.showNotes && state.notes && (
          <div>
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.notes}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.notes}</p>
          </div>
        )}
        {state.showTerms && state.terms && (
          <div>
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.terms}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.terms}</p>
          </div>
        )}
      </div>

      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 2: Modern ───
function ModernPreview({ state, labels, fmt, fmtDate, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      {/* Colored header */}
      <div className="-mx-8 -mt-8 px-8 py-4 mb-4 flex justify-between items-center" style={{ backgroundColor: state.brandColor }}>
        <div className="text-white">
          <div className="font-bold text-[16px]">{state.businessName || 'Your Business'}</div>
          {state.yourName && <div className="text-[10px] opacity-80">{state.yourName}</div>}
        </div>
        {state.showLogo && state.logoDataUrl && (
          <div className="bg-white/10 rounded p-1">
            <img src={state.logoDataUrl} alt="Logo" className="max-h-[36px] max-w-[90px] object-contain" />
          </div>
        )}
      </div>

      {/* Bill To + Details */}
      <div className="flex justify-between mb-4">
        <div>
          <span className="uppercase text-[9px] tracking-wider" style={{ color: state.brandColor }}>{labels.billTo}</span>
          {state.clientName && <div className="font-semibold">{state.clientName}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} color={state.brandColor} />
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} color={state.brandColor} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} color={state.brandColor} />}
        </div>
      </div>

      {/* Items — bottom borders only */}
      <table className="w-full text-left" style={{ fontSize: '10px' }}>
        <thead>
          <tr style={{ borderBottom: `1.5px solid ${state.brandColor}` }}>
            <th className="py-1.5 px-2 font-bold uppercase tracking-wider">{labels.description}</th>
            <th className="py-1.5 px-2 font-bold uppercase tracking-wider text-right">{labels.quantity}</th>
            <th className="py-1.5 px-2 font-bold uppercase tracking-wider text-right">{labels.rate}</th>
            <th className="py-1.5 px-2 font-bold uppercase tracking-wider text-right">{labels.amount}</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map((item) => {
            if (item.type === 'heading') {
              return (
                <tr key={item.id}>
                  <td colSpan={4} className="py-1.5 px-2 font-bold" style={{ color: state.brandColor }}>{item.description}</td>
                </tr>
              );
            }
            return (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-1.5 px-2">{item.description}</td>
                <td className="py-1.5 px-2 text-right tabular-nums">{item.quantity}</td>
                <td className="py-1.5 px-2 text-right tabular-nums">{fmt(item.rate)}</td>
                <td className="py-1.5 px-2 text-right tabular-nums">{fmt(item.quantity * item.rate)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Totals — balance due in brand color box */}
      <div className="flex justify-end mt-3">
        <div className="w-48">
          <TotalsDisplay state={state} brandColor={state.brandColor} />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {state.showPaymentInstructions && state.paymentInstructions && (
          <div>
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.paymentInstructions}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.paymentInstructions}</p>
          </div>
        )}
        {state.showNotes && state.notes && (
          <div>
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.notes}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.notes}</p>
          </div>
        )}
      </div>

      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 3: Minimal ───
function MinimalPreview({ state, labels, fmt, fmtDate, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      <div className="flex items-start gap-3 mb-2">
        <div className="text-[18px] font-bold">{state.businessName || 'Invoice'}</div>
        {state.showLogo && state.logoDataUrl && (
          <img src={state.logoDataUrl} alt="Logo" className="max-h-[30px] object-contain ml-auto" />
        )}
      </div>
      <div className="w-full h-px mb-6" style={{ backgroundColor: state.brandColor }} />

      <div className="flex justify-between mb-6">
        <div>
          <span className="uppercase text-[9px] tracking-wider" style={{ color: state.brandColor }}>{labels.billTo}</span>
          {state.clientName && <div className="font-semibold">{state.clientName}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} color={state.brandColor} />
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} color={state.brandColor} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} color={state.brandColor} />}
        </div>
      </div>

      {/* Table — no borders, header bottom border only */}
      <table className="w-full text-left" style={{ fontSize: '10px' }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${state.brandColor}` }}>
            <th className="py-2 px-1 font-medium uppercase tracking-wider" style={{ color: state.brandColor }}>{labels.description}</th>
            <th className="py-2 px-1 font-medium uppercase tracking-wider text-right">{labels.quantity}</th>
            <th className="py-2 px-1 font-medium uppercase tracking-wider text-right">{labels.rate}</th>
            <th className="py-2 px-1 font-medium uppercase tracking-wider text-right">{labels.amount}</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map((item) => {
            if (item.type === 'heading') {
              return <tr key={item.id}><td colSpan={4} className="py-2 px-1 font-bold" style={{ color: state.brandColor }}>{item.description}</td></tr>;
            }
            return (
              <tr key={item.id}>
                <td className="py-2 px-1">{item.description}</td>
                <td className="py-2 px-1 text-right tabular-nums">{item.quantity}</td>
                <td className="py-2 px-1 text-right tabular-nums">{fmt(item.rate)}</td>
                <td className="py-2 px-1 text-right tabular-nums">{fmt(item.quantity * item.rate)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="flex justify-end mt-4">
        <div className="w-44">
          <TotalsDisplay state={state} brandColor={state.brandColor} />
        </div>
      </div>

      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 4: Bold ───
function BoldPreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <div className="flex h-full -m-8">
      {/* Sidebar */}
      <div className="w-[120px] shrink-0 p-4 text-white flex flex-col" style={{ backgroundColor: state.brandColor }}>
        {state.showLogo && state.logoDataUrl && (
          <img src={state.logoDataUrl} alt="Logo" className="max-h-[32px] object-contain mb-3 opacity-90" />
        )}
        <div className="font-bold text-[11px] mb-2">{state.businessName}</div>
        <div className="text-[8px] opacity-80 space-y-0.5">
          {bizAddr.map((line, i) => <div key={i}>{line}</div>)}
          {state.email && <div>{state.email}</div>}
          {state.phone && <div>{state.phone}</div>}
          {state.showTaxId && state.taxId && <div>{labels.taxId}: {state.taxId}</div>}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 p-6 flex flex-col">
        {state.showInvoiceTitle && (
          <div className="text-[18px] font-bold mb-3">{labels.invoice}</div>
        )}

        <div className="flex justify-between mb-4">
          <div>
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.billTo}</span>
            {state.clientName && <div className="font-semibold">{state.clientName}</div>}
            {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
          </div>
          <div className="text-right space-y-1">
            <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} />
            <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} />
            {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} />}
          </div>
        </div>

        <ItemsTable
          state={state}
          labels={labels}
          fmt={fmt}
          lineItems={lineItems}
          headerBg={state.brandColor + '26'}
        />

        <div className="flex justify-end mt-3">
          <div className="w-44">
            <TotalsDisplay state={state} brandColor={state.brandColor} />
          </div>
        </div>

        <PreviewFooter website={state.website} />
      </div>
    </div>
  );
}

// ─── Template 5: Professional ───
function ProfessionalPreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-start gap-2">
          {state.showLogo && state.logoDataUrl && (
            <img src={state.logoDataUrl} alt="Logo" className="max-h-[36px] object-contain" />
          )}
          <div>
            {state.businessName && <div className="font-bold text-[13px]">{state.businessName}</div>}
            {state.yourName && <div className="text-[10px] text-gray-500">{state.yourName}</div>}
          </div>
        </div>
        <div className="text-right text-[10px] text-gray-500">
          {bizAddr.map((line, i) => <div key={i}>{line}</div>)}
          {state.email && <div>{state.email}</div>}
          {state.phone && <div>{state.phone}</div>}
          {state.website && <div>{state.website}</div>}
        </div>
      </div>

      <div className="h-px bg-gray-200 mb-3" />

      {state.showInvoiceTitle && (
        <div className="text-[20px] font-bold mb-3" style={{ color: state.brandColor }}>{labels.invoice}</div>
      )}

      {/* Detail pills */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <span className="px-2 py-0.5 rounded-full border text-[9px]" style={{ borderColor: state.brandColor, color: state.brandColor }}>
          {labels.invoiceNumber}: {state.invoiceNumber}
        </span>
        <span className="px-2 py-0.5 rounded-full border text-[9px]" style={{ borderColor: state.brandColor, color: state.brandColor }}>
          {labels.date}: {fmtDate(state.invoiceDate)}
        </span>
        {state.showDueDate && (
          <span className="px-2 py-0.5 rounded-full border text-[9px]" style={{ borderColor: state.brandColor, color: state.brandColor }}>
            {labels.dueDate}: {fmtDate(state.dueDate)}
          </span>
        )}
      </div>

      <div className="mb-4">
        <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.billTo}</span>
        {state.clientName && <div className="font-semibold">{state.clientName}</div>}
        {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
      </div>

      <ItemsTable
        state={state}
        labels={labels}
        fmt={fmt}
        lineItems={lineItems}
        headerBg={state.brandColor}
        headerText="white"
        altRow
      />

      <div className="flex justify-end mt-3">
        <div className="w-48">
          <TotalsDisplay state={state} brandColor={state.brandColor} />
        </div>
      </div>

      {/* Notes + Terms side by side */}
      <div className="flex gap-4 mt-4">
        {state.showNotes && state.notes && (
          <div className="flex-1">
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.notes}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.notes}</p>
          </div>
        )}
        {state.showTerms && state.terms && (
          <div className="flex-1">
            <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.terms}</span>
            <p className="text-[10px] whitespace-pre-wrap">{state.terms}</p>
          </div>
        )}
      </div>

      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 6: Elegant ───
function ElegantPreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      {/* Centered header */}
      <div className="text-center mb-2">
        <div className="text-[18px] font-bold" style={{ fontFamily: 'Georgia, serif' }}>{state.businessName || 'Invoice'}</div>
        <div className="text-[9px] text-gray-500 space-x-1">
          {bizAddr.map((line, i) => <span key={i}>{i > 0 && ' · '}{line}</span>)}
        </div>
        {state.email && <div className="text-[9px] text-gray-500">{state.email}{state.phone ? ` · ${state.phone}` : ''}</div>}
      </div>

      {/* Double line */}
      <div className="mb-4">
        <div className="h-px w-full" style={{ backgroundColor: state.brandColor }} />
        <div className="h-px w-full mt-[2px]" style={{ backgroundColor: state.brandColor }} />
      </div>

      {state.showInvoiceTitle && (
        <div className="text-center text-[16px] font-bold mb-1" style={{ fontFamily: 'Georgia, serif' }}>{labels.invoice}</div>
      )}
      <div className="text-center text-[9px] text-gray-500 mb-4">
        {state.invoiceNumber} | {fmtDate(state.invoiceDate)}
        {state.showDueDate && ` | ${labels.dueDate}: ${fmtDate(state.dueDate)}`}
      </div>

      <div className="text-center mb-4">
        <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.billTo}</span>
        {state.clientName && <div className="font-semibold text-[11px]">{state.clientName}</div>}
        {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
      </div>

      {/* Table — minimal borders */}
      <table className="w-full text-left" style={{ fontSize: '10px' }}>
        <thead>
          <tr className="border-b" style={{ borderColor: state.brandColor }}>
            <th className="py-1.5 px-1 font-bold uppercase tracking-wider text-[9px]">{labels.description}</th>
            <th className="py-1.5 px-1 font-bold uppercase tracking-wider text-right text-[9px]">{labels.quantity}</th>
            <th className="py-1.5 px-1 font-bold uppercase tracking-wider text-right text-[9px]">{labels.rate}</th>
            <th className="py-1.5 px-1 font-bold uppercase tracking-wider text-right text-[9px]">{labels.amount}</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map((item) => {
            if (item.type === 'heading') {
              return <tr key={item.id}><td colSpan={4} className="py-1.5 px-1 font-bold" style={{ color: state.brandColor }}>{item.description}</td></tr>;
            }
            return (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="py-1.5 px-1">{item.description}</td>
                <td className="py-1.5 px-1 text-right tabular-nums">{item.quantity}</td>
                <td className="py-1.5 px-1 text-right tabular-nums">{fmt(item.rate)}</td>
                <td className="py-1.5 px-1 text-right tabular-nums">{fmt(item.quantity * item.rate)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="flex justify-end mt-3">
        <div className="w-44">
          <TotalsDisplay state={state} brandColor={state.brandColor} />
        </div>
      </div>

      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 7: Startup ───
function StartupPreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      <div className="-mx-8 -mt-8 h-1 mb-6" style={{ backgroundColor: state.brandColor }} />
      <div className="flex justify-between items-start mb-3">
        <div>
          {state.showLogo && state.logoDataUrl && (
            <img src={state.logoDataUrl} alt="Logo" className="max-h-[36px] object-contain mb-2" />
          )}
          {state.businessName && <div className="font-bold text-[14px]">{state.businessName}</div>}
          {bizAddr.map((line, i) => <div key={i} className="text-gray-500 text-[10px]">{line}</div>)}
          {state.email && <div className="text-gray-500 text-[10px]">{state.email}</div>}
        </div>
        <div className="text-right space-y-1">
          {state.showInvoiceTitle && (
            <div className="text-[10px] font-bold uppercase tracking-[2px] mb-2" style={{ color: state.brandColor }}>{labels.invoice}</div>
          )}
          <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} color={state.brandColor} />
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} color={state.brandColor} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} color={state.brandColor} />}
        </div>
      </div>
      <div className="w-full h-px mb-4" style={{ backgroundColor: state.brandColor }} />
      <div className="mb-4">
        <span className="uppercase text-[9px] tracking-wider" style={{ color: state.brandColor }}>{labels.billTo}</span>
        {state.clientName && <div className="font-semibold">{state.clientName}</div>}
        {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
      </div>
      <ItemsTable state={state} labels={labels} fmt={fmt} lineItems={lineItems} />
      <div className="flex justify-end mt-3"><div className="w-44"><TotalsDisplay state={state} brandColor={state.brandColor} /></div></div>
      <div className="mt-4 space-y-2">
        {state.showPaymentInstructions && state.paymentInstructions && (<div><span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.paymentInstructions}</span><p className="text-[10px] whitespace-pre-wrap">{state.paymentInstructions}</p></div>)}
        {state.showNotes && state.notes && (<div><span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.notes}</span><p className="text-[10px] whitespace-pre-wrap">{state.notes}</p></div>)}
      </div>
      <div className="mt-auto pt-2 border-t border-gray-200" />
      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 8: Corporate ───
function CorporatePreview({ state, labels, fmt, fmtDate, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      <div className="-mx-8 -mt-8 flex mb-4" style={{ height: '56px' }}>
        <div className="flex-1 flex items-center px-6" style={{ backgroundColor: state.brandColor }}>
          {state.showLogo && state.logoDataUrl && (<img src={state.logoDataUrl} alt="Logo" className="max-h-[28px] object-contain mr-2" />)}
          <span className="text-white font-bold text-[13px]">{state.businessName}</span>
        </div>
        <div className="flex-1 flex items-center justify-end px-6 bg-gray-800">
          {state.showInvoiceTitle && <span className="text-white font-bold text-[16px]">{labels.invoice}</span>}
          <span className="text-white/60 text-[10px] ml-2">{state.invoiceNumber}</span>
        </div>
      </div>
      <div className="flex justify-between mb-4">
        <div>
          <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.billTo}</span>
          {state.clientName && <div className="font-semibold">{state.clientName}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} />}
          {state.showTaxId && state.taxId && <InfoPair label={labels.taxId} value={state.taxId} />}
        </div>
      </div>
      <div className="h-px bg-gray-700 mb-3" />
      <ItemsTable state={state} labels={labels} fmt={fmt} lineItems={lineItems} headerBg="#f3f4f6" headerText="#374151" altRow />
      <div className="flex justify-end mt-3"><div className="w-48"><TotalsDisplay state={state} brandColor="#1f2937" /></div></div>
      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 9: Creative ───
function CreativePreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      <div className="rounded-lg p-4 mb-4 flex justify-between items-start" style={{ backgroundColor: state.brandColor + '14' }}>
        <div className="flex items-center gap-2">
          {state.showLogo && state.logoDataUrl && (
            <div className="rounded-md p-1.5" style={{ backgroundColor: state.brandColor }}>
              <img src={state.logoDataUrl} alt="Logo" className="max-h-[28px] object-contain" />
            </div>
          )}
          <div>
            {state.businessName && <div className="font-bold text-[14px]">{state.businessName}</div>}
            {state.yourName && <div className="text-[10px] text-gray-500">{state.yourName}</div>}
            {bizAddr.length > 0 && <div className="text-[9px] text-gray-400">{bizAddr.join(', ')}</div>}
          </div>
        </div>
        {state.showInvoiceTitle && (<div className="text-[18px] font-bold" style={{ color: state.brandColor }}>{labels.invoice}</div>)}
      </div>
      <div className="flex justify-between mb-4">
        <div>
          <span className="uppercase text-[9px] tracking-wider" style={{ color: state.brandColor }}>{labels.billTo}</span>
          {state.clientName && <div className="font-semibold">{state.clientName}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} color={state.brandColor} />
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} color={state.brandColor} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} color={state.brandColor} />}
        </div>
      </div>
      <ItemsTable state={state} labels={labels} fmt={fmt} lineItems={lineItems} headerBg={state.brandColor + '14'} />
      <div className="flex justify-end mt-3"><div className="w-48"><TotalsDisplay state={state} brandColor={state.brandColor} /></div></div>
      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 10: Clean ───
function CleanPreview({ state, labels, fmt, fmtDate, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      <div className="flex justify-between items-start mb-6">
        <div>
          {state.businessName && <div className="font-bold text-[16px] tracking-tight">{state.businessName}</div>}
          {state.yourName && <div className="text-[10px] text-gray-400 mt-0.5">{state.yourName}</div>}
        </div>
        <div className="text-right">
          {state.showLogo && state.logoDataUrl && (<img src={state.logoDataUrl} alt="Logo" className="max-h-[26px] object-contain ml-auto mb-1" />)}
          <div className="inline-block rounded px-2 py-1" style={{ backgroundColor: state.brandColor + '0f' }}>
            <span className="font-bold text-[12px]" style={{ color: state.brandColor }}>{state.invoiceNumber}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between mb-6">
        <div>
          <span className="uppercase text-[9px] tracking-[1px] text-gray-400">{labels.billTo}</span>
          {state.clientName && <div className="font-semibold text-[11px] mt-0.5">{state.clientName}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} />}
        </div>
      </div>
      <div className="h-px bg-gray-200 mb-2" />
      <ItemsTable state={state} labels={labels} fmt={fmt} lineItems={lineItems} />
      <div className="flex justify-end mt-4"><div className="w-44"><TotalsDisplay state={state} brandColor={state.brandColor} /></div></div>
      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 11: Contrast ───
function ContrastPreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <>
      <div className="-mx-8 -mt-8 px-6 py-4 mb-4 flex justify-between items-start bg-gray-900">
        <div>
          {state.businessName && <div className="text-white font-bold text-[14px]">{state.businessName}</div>}
          {bizAddr.map((line, i) => <div key={i} className="text-white/50 text-[9px]">{line}</div>)}
          {state.email && <div className="text-white/50 text-[9px]">{state.email}</div>}
        </div>
        <div>
          {state.showLogo && state.logoDataUrl ? (
            <div className="rounded p-1.5" style={{ backgroundColor: state.brandColor }}>
              <img src={state.logoDataUrl} alt="Logo" className="max-h-[28px] object-contain" />
            </div>
          ) : state.showInvoiceTitle ? (
            <div className="rounded px-3 py-2" style={{ backgroundColor: state.brandColor }}>
              <span className="text-white font-bold text-[14px]">{labels.invoice}</span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="flex justify-between mb-4">
        <div>
          <span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.billTo}</span>
          {state.clientName && <div className="font-semibold">{state.clientName}</div>}
          {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
        </div>
        <div className="text-right space-y-1">
          <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} />
          <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} />
          {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} />}
        </div>
      </div>
      <div className="h-px bg-gray-900 mb-2" />
      <ItemsTable state={state} labels={labels} fmt={fmt} lineItems={lineItems} headerBg="#111827" headerText="white" />
      <div className="flex justify-end mt-3"><div className="w-48"><TotalsDisplay state={state} brandColor="#111827" /></div></div>
      <PreviewFooter website={state.website} />
    </>
  );
}

// ─── Template 12: Stripe ───
function StripePreview({ state, labels, fmt, fmtDate, bizAddr, clientAddr, lineItems }: TemplatePreviewProps) {
  return (
    <div className="flex h-full -m-8">
      <div className="w-1.5 shrink-0" style={{ backgroundColor: state.brandColor }} />
      <div className="flex-1 p-7 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <div>
            {state.businessName && <div className="font-bold text-[14px]">{state.businessName}</div>}
            {bizAddr.map((line, i) => <div key={i} className="text-gray-500 text-[10px]">{line}</div>)}
            {state.email && <div className="text-gray-500 text-[10px]">{state.email}</div>}
          </div>
          <div className="text-right">
            {state.showLogo && state.logoDataUrl && (<img src={state.logoDataUrl} alt="Logo" className="max-h-[36px] object-contain ml-auto mb-1" />)}
            {state.showInvoiceTitle && <div className="text-[18px] font-bold text-gray-700">{labels.invoice}</div>}
          </div>
        </div>
        <div className="w-full h-px mb-4" style={{ backgroundColor: state.brandColor, opacity: 0.4 }} />
        <div className="flex justify-between mb-4">
          <div>
            <span className="uppercase text-[9px] tracking-wider" style={{ color: state.brandColor }}>{labels.billTo}</span>
            {state.clientName && <div className="font-semibold">{state.clientName}</div>}
            {state.contactPerson && <div className="text-[10px] text-gray-500">{state.contactPerson}</div>}
            {clientAddr.map((line, i) => <div key={i} className="text-[10px] text-gray-500">{line}</div>)}
          </div>
          <div className="text-right space-y-1">
            <InfoPair label={labels.invoiceNumber} value={state.invoiceNumber} color={state.brandColor} />
            <InfoPair label={labels.date} value={fmtDate(state.invoiceDate)} color={state.brandColor} />
            {state.showDueDate && <InfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} color={state.brandColor} />}
          </div>
        </div>
        <div className="w-full h-px mb-1" style={{ backgroundColor: state.brandColor, opacity: 0.3 }} />
        <ItemsTable state={state} labels={labels} fmt={fmt} lineItems={lineItems} />
        <div className="flex justify-end mt-3"><div className="w-44"><TotalsDisplay state={state} brandColor={state.brandColor} /></div></div>
        <div className="mt-4 space-y-2">
          {state.showPaymentInstructions && state.paymentInstructions && (<div><span className="uppercase text-[9px] tracking-wider text-gray-400">{labels.paymentInstructions}</span><p className="text-[10px] whitespace-pre-wrap">{state.paymentInstructions}</p></div>)}
        </div>
        <PreviewFooter website={state.website} />
      </div>
    </div>
  );
}
