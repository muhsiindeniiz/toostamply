import { Page, View, Text, Image } from '@react-pdf/renderer';
import {
  PDFItemsTable,
  PDFTotalsBlock,
  PDFFooter,
  buildAddress,
} from '@/components/invoice/pdf/SharedPDFComponents';
import type { PDFTemplateProps } from '@/components/invoice/pdf/SharedPDFComponents';

export function Template5Professional({ state, labels, totals, fmt, fmtDate, fontFamily }: PDFTemplateProps) {
  const bizAddr = buildAddress([state.addressLine1, state.addressLine2, [state.city, state.state, state.postalCode].filter(Boolean).join(', '), state.country]);
  const clientAddr = buildAddress([state.clientAddressLine1, state.clientAddressLine2, [state.clientCity, state.clientState, state.clientPostalCode].filter(Boolean).join(', '), state.clientCountry]);

  return (
    <Page size="A4" style={{ padding: 40, fontFamily, fontSize: 11, color: '#111827' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
          {state.showLogo && state.logoDataUrl ? (
            <Image src={state.logoDataUrl} style={{ maxHeight: 50, maxWidth: 120 }} />
          ) : null}
          <View>
            {state.businessName ? <Text style={{ fontSize: 14, fontWeight: 'bold', fontFamily }}>{state.businessName}</Text> : null}
            {state.yourName ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.yourName}</Text> : null}
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          {bizAddr.map((line, i) => <Text key={i} style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{line}</Text>)}
          {state.email ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.email}</Text> : null}
          {state.phone ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.phone}</Text> : null}
          {state.website ? <Text style={{ fontSize: 10, color: '#6b7280', fontFamily }}>{state.website}</Text> : null}
        </View>
      </View>

      <View style={{ height: 0.5, backgroundColor: '#e5e7eb', marginBottom: 12 }} />

      {/* Invoice title */}
      {state.showInvoiceTitle ? (
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: state.brandColor, fontFamily, marginBottom: 12 }}>{labels.invoice}</Text>
      ) : null}

      {/* Pills */}
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <View style={{ borderWidth: 1, borderColor: state.brandColor, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 }}>
          <Text style={{ fontSize: 9, color: state.brandColor, fontFamily }}>{labels.invoiceNumber}: {state.invoiceNumber}</Text>
        </View>
        <View style={{ borderWidth: 1, borderColor: state.brandColor, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 }}>
          <Text style={{ fontSize: 9, color: state.brandColor, fontFamily }}>{labels.date}: {fmtDate(state.invoiceDate)}</Text>
        </View>
        {state.showDueDate ? (
          <View style={{ borderWidth: 1, borderColor: state.brandColor, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 }}>
            <Text style={{ fontSize: 9, color: state.brandColor, fontFamily }}>{labels.dueDate}: {fmtDate(state.dueDate)}</Text>
          </View>
        ) : null}
      </View>

      {/* Bill To */}
      <View style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily }}>{labels.billTo}</Text>
        {state.clientName ? <Text style={{ fontSize: 12, fontWeight: 'bold', fontFamily }}>{state.clientName}</Text> : null}
        {clientAddr.map((line, i) => <Text key={i} style={{ fontSize: 11, color: '#6b7280', fontFamily }}>{line}</Text>)}
      </View>

      {/* Items — brand color header with white text */}
      <PDFItemsTable
        items={state.items}
        labels={labels}
        fmt={fmt}
        brandColor={state.brandColor}
        fontFamily={fontFamily}
        headerBg={state.brandColor}
        headerTextColor="white"
        altRowBg
      />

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

      {/* Notes + Terms side by side */}
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 16 }}>
        {state.showNotes && state.notes ? (
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily, marginBottom: 2 }}>{labels.notes}</Text>
            <Text style={{ fontSize: 10, fontFamily }}>{state.notes}</Text>
          </View>
        ) : null}
        {state.showTerms && state.terms ? (
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily, marginBottom: 2 }}>{labels.terms}</Text>
            <Text style={{ fontSize: 10, fontFamily }}>{state.terms}</Text>
          </View>
        ) : null}
      </View>

      {state.showPaymentInstructions && state.paymentInstructions ? (
        <View style={{ marginTop: 12 }}>
          <Text style={{ fontSize: 10, color: '#9ca3af', textTransform: 'uppercase', fontFamily, marginBottom: 2 }}>{labels.paymentInstructions}</Text>
          <Text style={{ fontSize: 10, fontFamily }}>{state.paymentInstructions}</Text>
        </View>
      ) : null}

      <PDFFooter website={state.website} fontFamily={fontFamily} />
    </Page>
  );
}
