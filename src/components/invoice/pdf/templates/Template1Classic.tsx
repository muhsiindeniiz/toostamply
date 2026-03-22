import { Page, View, Text, Image } from '@react-pdf/renderer';
import {
  PDFItemsTable,
  PDFTotalsBlock,
  PDFNotesBlock,
  PDFFooter,
  PDFInfoPair,
  buildAddress,
} from '@/components/invoice/pdf/SharedPDFComponents';
import type { PDFTemplateProps } from '@/components/invoice/pdf/SharedPDFComponents';

export function Template1Classic({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ padding: 40, fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
          {state.showLogo && state.logoDataUrl ? (
            <Image src={state.logoDataUrl} style={{ maxHeight: 60, maxWidth: 150 }} />
          ) : null}
          <View>
            {state.businessName ? <Text style={{ fontSize: 14, fontWeight: 'bold', fontFamily }}>{state.businessName}</Text> : null}
            {bizAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
            {state.email ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.email}</Text> : null}
            {state.phone ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.phone}</Text> : null}
            {state.showTaxId && state.taxId ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{labels.taxId}: {state.taxId}</Text> : null}
          </View>
        </View>
        {state.showInvoiceTitle ? (
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: state.brandColor, fontFamily }}>{labels.invoice}</Text>
        ) : null}
      </View>

      {/* HR */}
      <View style={{ height: 1, backgroundColor: state.brandColor, marginBottom: 16 }} />

      {/* Bill To + Info */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
        <View>
          <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
          {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
          {state.contactPerson ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.contactPerson}</Text> : null}
          {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
          {state.clientEmail ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.clientEmail}</Text> : null}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <PDFInfoPair label={labels.invoiceNumber} value={state.invoiceNumber} fontFamily={fontFamily} align="right" />
          <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} align="right" />
          {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} align="right" /> : null}
          {state.showPoNumber && state.poNumber ? <PDFInfoPair label={labels.poNumber} value={state.poNumber} fontFamily={fontFamily} align="right" /> : null}
        </View>
      </View>

      {/* Items */}
      <PDFItemsTable
        items={state.items}
        labels={labels}
        fmt={fmt}
        brandColor={state.brandColor}
        fontFamily={fontFamily}
        headerBg={state.brandColor + '1a'}
        altRowBg
      />

      {/* Totals */}
      <View style={{ marginTop: 12 }}>
        <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
      </View>

      {/* Notes */}
      <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />

      {/* Footer */}
      <PDFFooter website={state.website} fontFamily={fontFamily} />
    </Page>
  );
}
