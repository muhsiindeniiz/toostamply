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

export function Template12Stripe({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ fontFamily, fontSize: 11, color: '#111827', flexDirection: 'row' }}>
      {/* Left accent stripe */}
      <View style={{ width: 6, backgroundColor: state.brandColor }} />

      <View style={{ flex: 1, padding: 36, paddingLeft: 30 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <View>
            {state.businessName ? <Text style={{ fontSize: 16, fontWeight: 'bold', fontFamily }}>{state.businessName}</Text> : null}
            {bizAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{line}</Text>)}
            {state.email ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.email}</Text> : null}
            {state.phone ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.phone}</Text> : null}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            {state.showLogo && state.logoDataUrl ? (
              <Image src={state.logoDataUrl} style={{ maxHeight: 44, maxWidth: 110, marginBottom: 6 }} />
            ) : null}
            {state.showInvoiceTitle ? (
              <Text style={{ fontSize: 22, fontWeight: 'bold', fontFamily, color: '#374151' }}>{labels.invoice}</Text>
            ) : null}
          </View>
        </View>

        <View style={{ height: 1, backgroundColor: state.brandColor, opacity: 0.4, marginBottom: 16 }} />

        {/* Bill To + Details */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          <View>
            <Text style={{ fontSize: 10, color: state.brandColor, textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
            {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
            {state.contactPerson ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.contactPerson}</Text> : null}
            {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <PDFInfoPair label={labels.invoiceNumber} value={state.invoiceNumber} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
            <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
            {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" /> : null}
            {state.showPoNumber && state.poNumber ? <PDFInfoPair label={labels.poNumber} value={state.poNumber} fontFamily={fontFamily} labelColor={state.brandColor} align="right" /> : null}
          </View>
        </View>

        <View style={{ height: 0.5, backgroundColor: state.brandColor, opacity: 0.3, marginBottom: 4 }} />

        <PDFItemsTable items={state.items} labels={labels} fmt={fmt} brandColor={state.brandColor} fontFamily={fontFamily} />

        <View style={{ marginTop: 12 }}>
          <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
        </View>

        <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
        <PDFFooter website={state.website} fontFamily={fontFamily} />
      </View>
    </Page>
  );
}
