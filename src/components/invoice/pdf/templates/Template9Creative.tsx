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

export function Template9Creative({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ padding: 40, fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Accent background block */}
      <View style={{ backgroundColor: state.brandColor + '14', borderRadius: 8, padding: 16, marginBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          {state.showLogo && state.logoDataUrl ? (
            <View style={{ backgroundColor: state.brandColor, borderRadius: 6, padding: 6 }}>
              <Image src={state.logoDataUrl} style={{ maxHeight: 36, maxWidth: 80 }} />
            </View>
          ) : null}
          <View>
            {state.businessName ? <Text style={{ fontSize: 16, fontWeight: 'bold', fontFamily }}>{state.businessName}</Text> : null}
            {state.yourName ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.yourName}</Text> : null}
            {bizAddr.length > 0 ? <Text style={{ fontSize: 9, color: '#9ca3af', fontFamily }}>{bizAddr.join(', ')}</Text> : null}
          </View>
        </View>
        {state.showInvoiceTitle ? (
          <Text style={{ fontSize: 22, fontWeight: 'bold', color: state.brandColor, fontFamily }}>{labels.invoice}</Text>
        ) : null}
      </View>

      {/* Bill To + Details */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
        <View>
          <Text style={{ fontSize: 10, color: state.brandColor, textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
          {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
          {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
          {state.clientEmail ? <Text style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{state.clientEmail}</Text> : null}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <PDFInfoPair label={labels.invoiceNumber} value={state.invoiceNumber} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
          <PDFInfoPair label={labels.date} value={fmtDate(state.invoiceDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" />
          {state.showDueDate ? <PDFInfoPair label={labels.dueDate} value={fmtDate(state.dueDate)} fontFamily={fontFamily} labelColor={state.brandColor} align="right" /> : null}
        </View>
      </View>

      <PDFItemsTable items={state.items} labels={labels} fmt={fmt} brandColor={state.brandColor} fontFamily={fontFamily} headerBg={state.brandColor + '14'} />

      <View style={{ marginTop: 12 }}>
        <PDFTotalsBlock state={state} totals={totals} labels={labels} fmt={fmt} fontFamily={fontFamily} brandColor={state.brandColor} balanceDueBg={state.brandColor} balanceDueTextColor="white" />
      </View>

      <PDFNotesBlock state={state} labels={labels} fontFamily={fontFamily} />
      <PDFFooter website={state.website} fontFamily={fontFamily} />
    </Page>
  );
}
