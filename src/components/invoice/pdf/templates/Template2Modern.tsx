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

export function Template2Modern({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Colored header bar */}
      <View style={{ backgroundColor: state.brandColor, height: 80, paddingHorizontal: 40, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white', fontFamily }}>{state.businessName || 'Your Business'}</Text>
          {state.yourName ? <Text style={{ fontSize: 10, color: 'white', opacity: 0.8, fontFamily }}>{state.yourName}</Text> : null}
        </View>
        {state.showLogo && state.logoDataUrl ? (
          <View style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: 4, borderRadius: 4 }}>
            <Image src={state.logoDataUrl} style={{ maxHeight: 50, maxWidth: 120 }} />
          </View>
        ) : null}
      </View>

      <View style={{ padding: 40, paddingTop: 20, flex: 1 }}>
        {/* Bill To + Info */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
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

        {/* Items */}
        <PDFItemsTable
          items={state.items}
          labels={labels}
          fmt={fmt}
          brandColor={state.brandColor}
          fontFamily={fontFamily}
        />

        {/* Totals — balance due with brand color bg */}
        <View style={{ marginTop: 12 }}>
          <PDFTotalsBlock
            state={state}
            totals={totals}
            labels={labels}
            fmt={fmt}
            fontFamily={fontFamily}
            brandColor={state.brandColor}
            balanceDueBg={state.brandColor}
            balanceDueTextColor="white"
          />
        </View>

        <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
        <PDFFooter website={state.website} fontFamily={fontFamily} />
      </View>
    </Page>
  );
}
