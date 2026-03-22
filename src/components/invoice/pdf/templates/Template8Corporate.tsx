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

export function Template8Corporate({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Two-tone header */}
      <View style={{ flexDirection: 'row', height: 70 }}>
        <View style={{ flex: 1, backgroundColor: state.brandColor, padding: 16, justifyContent: 'center' }}>
          {state.showLogo && state.logoDataUrl ? (
            <Image src={state.logoDataUrl} style={{ maxHeight: 36, maxWidth: 100 }} />
          ) : null}
          <Text style={{ fontSize: 14, fontWeight: 'bold', color: 'white', fontFamily, marginTop: state.logoDataUrl ? 4 : 0 }}>{state.businessName}</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: '#1f2937', padding: 16, justifyContent: 'center', alignItems: 'flex-end' }}>
          {state.showInvoiceTitle ? (
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', fontFamily }}>{labels.invoice}</Text>
          ) : null}
          <Text style={{ fontSize: 10, color: 'white', opacity: 0.7, fontFamily }}>{state.invoiceNumber}</Text>
        </View>
      </View>

      <View style={{ padding: 40, paddingTop: 20, flex: 1 }}>
        {/* Info row */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          <View>
            <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
            {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
            {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
            {state.clientEmail ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.clientEmail}</Text> : null}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} align="right" />
            {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} align="right" /> : null}
            {state.showPoNumber && state.poNumber ? <PDFInfoPair label={labels.poNumber} value={state.poNumber} fontFamily={fontFamily} align="right" /> : null}
            {state.showTaxId && state.taxId ? <PDFInfoPair label={labels.taxId} value={state.taxId} fontFamily={fontFamily} align="right" /> : null}
          </View>
        </View>

        <View style={{ height: 1, backgroundColor: '#374151', marginBottom: 12 }} />

        <PDFItemsTable items={state.items} labels={labels} fmt={fmt} brandColor={state.brandColor} fontFamily={fontFamily} headerBg="#f3f4f6" headerTextColor="#374151" altRowBg />

        <View style={{ marginTop: 12 }}>
          <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor="#1f2937" balanceDueBg="#1f2937" balanceDueTextColor="white" />
        </View>

        <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
        <PDFFooter website={state.website} fontFamily={fontFamily} />
      </View>
    </Page>
  );
}
