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

export function Template4Bold({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ fontFamily, fontSize: 11, color: '#111827', flexDirection: 'row' }}>
      {/* Sidebar */}
      <View style={{ width: 180, backgroundColor: state.brandColor, padding: 20, justifyContent: 'flex-start' }}>
        {state.showLogo && state.logoDataUrl ? (
          <Image src={state.logoDataUrl} style={{ maxHeight: 50, maxWidth: 140, marginBottom: 12, opacity: 0.9 }} />
        ) : null}
        <Text style={{ fontSize: 14, fontWeight: 'bold', color: 'white', fontFamily, marginBottom: 8 }}>{state.businessName}</Text>
        {bizAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: 'white', opacity: 0.8, fontFamily }}>{line}</Text>)}
        {state.email ? <Text style={{ fontSize: 10, color: 'white', opacity: 0.8, fontFamily, marginTop: 4 }}>{state.email}</Text> : null}
        {state.phone ? <Text style={{ fontSize: 10, color: 'white', opacity: 0.8, fontFamily }}>{state.phone}</Text> : null}
        {state.showTaxId && state.taxId ? <Text style={{ fontSize: 10, color: 'white', opacity: 0.8, fontFamily, marginTop: 4 }}>{labels.taxId}: {state.taxId}</Text> : null}
      </View>

      {/* Main content */}
      <View style={{ flex: 1, padding: 30 }}>
        {state.showInvoiceTitle ? (
          <Text style={{ fontSize: 20, fontWeight: 'bold', fontFamily, marginBottom: 12 }}>{labels.invoice}</Text>
        ) : null}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          <View>
            <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
            {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
            {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <PDFInfoPair label={labels.invoiceNumber} value={state.invoiceNumber} fontFamily={fontFamily} align="right" />
            <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} align="right" />
            {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} align="right" /> : null}
          </View>
        </View>

        <PDFItemsTable
          items={state.items}
          labels={labels}
          fmt={fmt}
          brandColor={state.brandColor}
          fontFamily={fontFamily}
          headerBg={state.brandColor + '26'}
        />

        <View style={{ marginTop: 12 }}>
          <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
        </View>

        <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
        <PDFFooter website={state.website} fontFamily={fontFamily} />
      </View>
    </Page>
  );
}
