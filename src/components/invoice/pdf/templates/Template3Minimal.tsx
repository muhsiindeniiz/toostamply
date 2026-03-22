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

export function Template3Minimal({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ padding: 40, fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Header — just name + logo */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', fontFamily }}>{state.businessName || labels.invoice}</Text>
        {state.showLogo && state.logoDataUrl ? (
          <Image src={state.logoDataUrl} style={{ maxHeight: 40, maxWidth: 100 }} />
        ) : null}
      </View>

      <View style={{ height: 1, backgroundColor: state.brandColor, marginBottom: 24 }} />

      {/* Bill To + Info */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
        <View>
          <Text style={{ fontSize: 10, color: state.brandColor, textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
          {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
          {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <PDFInfoPair label={labels.invoiceNumber} value={state.invoiceNumber} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
          <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
          {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" /> : null}
        </View>
      </View>

      {/* Items — no borders, just header line */}
      <PDFItemsTable
        items={state.items}
        labels={labels}
        fmt={fmt}
        brandColor={state.brandColor}
        fontFamily={fontFamily}
      />

      <View style={{ marginTop: 16 }}>
        <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
      </View>

      <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
      <PDFFooter website={state.website} fontFamily={fontFamily} />
    </Page>
  );
}
