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

export function Template7Startup({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Top accent line */}
      <View style={{ height: 4, backgroundColor: state.brandColor }} />

      <View style={{ padding: 40, paddingTop: 24, flex: 1 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <View>
            {state.showLogo && state.logoDataUrl ? (
              <Image src={state.logoDataUrl} style={{ maxHeight: 44, maxWidth: 120, marginBottom: 8 }} />
            ) : null}
            {state.businessName ? <Text style={{ fontSize: 16, fontWeight: 'bold', fontFamily }}>{state.businessName}</Text> : null}
            {bizAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{line}</Text>)}
            {state.email ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.email}</Text> : null}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            {state.showInvoiceTitle ? (
              <Text style={{ fontSize: 11, fontWeight: 'bold', color: state.brandColor, fontFamily, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>{labels.invoice}</Text>
            ) : null}
            <PDFInfoPair label={labels.invoiceNumber} value={state.invoiceNumber} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
            <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
            {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" /> : null}
          </View>
        </View>

        <View style={{ height: 1, backgroundColor: state.brandColor, marginBottom: 16 }} />

        {/* Bill To */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 10, color: state.brandColor, textTransform: 'uppercase', fontFamily, marginBottom: 2 }}>{labels.billTo}</Text>
          {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
          {state.contactPerson ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.contactPerson}</Text> : null}
          {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
          {state.clientEmail ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.clientEmail}</Text> : null}
        </View>

        <PDFItemsTable items={state.items} labels={labels} fmt={fmt} brandColor={state.brandColor} fontFamily={fontFamily} />

        <View style={{ marginTop: 12 }}>
          <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
        </View>

        <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />

        {/* Bottom line */}
        <View style={{ height: 0.5, backgroundColor: '#e5e7eb', marginTop: 'auto' }} />
        <PDFFooter website={state.website} fontFamily={fontFamily} />
      </View>
    </Page>
  );
}
