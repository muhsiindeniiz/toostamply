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

export function Template10Clean({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ padding: 48, fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Ultra-minimal header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <View>
          {state.businessName ? <Text style={{ fontSize: 18, fontWeight: 'bold', fontFamily, letterSpacing: -0.5 }}>{state.businessName}</Text> : null}
          {state.yourName ? <Text style={{ fontSize: 10, color: '#9ca3af', fontFamily, marginTop: 2 }}>{state.yourName}</Text> : null}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          {state.showLogo && state.logoDataUrl ? (
            <Image src={state.logoDataUrl} style={{ maxHeight: 32, maxWidth: 80, marginBottom: 4 }} />
          ) : null}
          <View style={{ backgroundColor: state.brandColor + '0f', borderRadius: 4, paddingHorizontal: 10, paddingVertical: 6 }}>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: state.brandColor, fontFamily }}>{state.invoiceNumber}</Text>
          </View>
        </View>
      </View>

      {/* Minimal info row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
        <View>
          <Text style={{ fontSize: 9, color: '#9ca3af', textTransform: 'uppercase', fontFamily, letterSpacing: 1 }}>{labels.billTo}</Text>
          {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily, marginTop: 2 }}>{state.clientName}</Text> : null}
          {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{line}</Text>)}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} align="right" />
          {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} align="right" /> : null}
        </View>
      </View>

      {/* Single thin line */}
      <View style={{ height: 0.5, backgroundColor: '#e5e7eb', marginBottom: 8 }} />

      <PDFItemsTable items={state.items} labels={labels} fmt={fmt} brandColor={state.brandColor} fontFamily={fontFamily} />

      <View style={{ marginTop: 16 }}>
        <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} />
      </View>

      <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
      <PDFFooter website={state.website} fontFamily={fontFamily} />
    </Page>
  );
}
