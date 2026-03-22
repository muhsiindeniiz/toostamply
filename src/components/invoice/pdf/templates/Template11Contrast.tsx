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

export function Template11Contrast({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Dark header */}
      <View style={{ backgroundColor: '#111827', paddingHorizontal: 40, paddingVertical: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View>
          {state.businessName ? <Text style={{ fontSize: 16, fontWeight: 'bold', color: 'white', fontFamily }}>{state.businessName}</Text> : null}
          {bizAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: 'white', opacity: 0.6, fontFamily }}>{line}</Text>)}
          {state.email ? <Text style={{ fontSize: 10, color: 'white', opacity: 0.6, fontFamily }}>{state.email}</Text> : null}
          {state.phone ? <Text style={{ fontSize: 10, color: 'white', opacity: 0.6, fontFamily }}>{state.phone}</Text> : null}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          {state.showLogo && state.logoDataUrl ? (
            <View style={{ backgroundColor: state.brandColor, borderRadius: 4, padding: 6, marginBottom: 6 }}>
              <Image src={state.logoDataUrl} style={{ maxHeight: 36, maxWidth: 80 }} />
            </View>
          ) : (
            <View style={{ backgroundColor: state.brandColor, borderRadius: 4, paddingHorizontal: 12, paddingVertical: 8 }}>
              {state.showInvoiceTitle ? <Text style={{ fontSize: 16, fontWeight: 'bold', color: 'white', fontFamily }}>{labels.invoice}</Text> : null}
            </View>
          )}
        </View>
      </View>

      <View style={{ padding: 40, paddingTop: 20, flex: 1 }}>
        {/* Info */}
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

        <View style={{ height: 1, backgroundColor: '#111827', marginBottom: 8 }} />

        <PDFItemsTable items={state.items} labels={labels} fmt={fmt} brandColor={state.brandColor} fontFamily={fontFamily} headerBg="#111827" headerTextColor="white" />

        <View style={{ marginTop: 12 }}>
          <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor="#111827" balanceDueBg="#111827" balanceDueTextColor="white" />
        </View>

        <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
        <PDFFooter website={state.website} fontFamily={fontFamily} />
      </View>
    </Page>
  );
}
