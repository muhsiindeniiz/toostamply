import { Page, View, Text } from '@react-pdf/renderer';
import {
  PDFItemsTable,
  PDFTotalsBlock,
  PDFNotesBlock,
  PDFFooter,
  buildAddress,
} from '@/components/invoice/pdf/SharedPDFComponents';
import type { PDFTemplateProps } from '@/components/invoice/pdf/SharedPDFComponents';

export function Template6Elegant({ state, labels, totals, fmt, fmtDate }: PDFTemplateProps) {
  // Elegant always uses Merriweather
  const fontFamily = 'Merriweather';
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ padding: 40, fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Centered header */}
      <View style={{ alignItems: 'center', marginBottom: 8 }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', fontFamily }}>{state.businessName || labels.invoice}</Text>
        <Text style={{ fontSize: 9, color: '#6b7280', fontFamily, textAlign: 'center' }}>
          {bizAddr.join(' · ')}
        </Text>
        {state.email || state.phone ? (
          <Text style={{ fontSize: 9, color: '#6b7280', fontFamily }}>
            {[state.email, state.phone].filter(Boolean).join(' · ')}
          </Text>
        ) : null}
      </View>

      {/* Decorative double line */}
      <View style={{ marginBottom: 16 }}>
        <View style={{ height: 1, backgroundColor: state.brandColor }} />
        <View style={{ height: 1, backgroundColor: state.brandColor, marginTop: 2 }} />
      </View>

      {/* Title + details centered */}
      {state.showInvoiceTitle ? (
        <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center', fontFamily, marginBottom: 4 }}>{labels.invoice}</Text>
      ) : null}
      <Text style={{ fontSize: 9, color: '#6b7280', textAlign: 'center', fontFamily, marginBottom: 16 }}>
        {state.invoiceNumber} | {fmtDate(state.invoiceDate)}
        {state.showDueDate ? ` | ${labels.dueDate}: ${fmtDate(state.dueDate)}` : ''}
      </Text>

      {/* Bill To centered */}
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
        {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
        {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{line}</Text>)}
      </View>

      {/* Items */}
      <PDFItemsTable
        items={state.items}
        labels={labels}
        fmt={fmt}
        brandColor={state.brandColor}
        fontFamily={fontFamily}
      />

      {/* Totals — brand color text, no background */}
      <View style={{ marginTop: 12 }}>
        <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
      </View>

      <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
      <PDFFooter website={state.website} fontFamily={fontFamily} />
    </Page>
  );
}
