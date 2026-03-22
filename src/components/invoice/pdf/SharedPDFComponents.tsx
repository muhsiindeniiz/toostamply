import { View, Text, StyleSheet } from '@react-pdf/renderer';
import type { InvoiceState, LineItem, ComputedTotals } from '@/types/invoice';
import type { InvoiceLabels } from '@/lib/invoiceTranslations';

const s = StyleSheet.create({
  row: { flexDirection: 'row' },
  col: { flexDirection: 'column' },
  flex1: { flex: 1 },
  // Text sizes
  text9: { fontSize: 9 },
  text10: { fontSize: 10 },
  text11: { fontSize: 11 },
  text12: { fontSize: 12 },
  text14: { fontSize: 14 },
  // Alignment
  right: { textAlign: 'right' },
  center: { textAlign: 'center' },
  bold: { fontWeight: 'bold' },
  gray: { color: '#6b7280' },
  lightGray: { color: '#9ca3af' },
  dark: { color: '#111827' },
  // Table
  tableHeader: { flexDirection: 'row', paddingVertical: 4, paddingHorizontal: 6 },
  tableRow: { flexDirection: 'row', paddingVertical: 4, paddingHorizontal: 6 },
  colDesc: { width: '45%' },
  colQty: { width: '10%', textAlign: 'right' },
  colRate: { width: '20%', textAlign: 'right' },
  colAmt: { width: '25%', textAlign: 'right' },
  // Totals
  totalsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 },
  totalsLabel: { fontSize: 10, color: '#6b7280', textTransform: 'uppercase' },
  totalsValue: { fontSize: 11 },
  // Spacing
  mb2: { marginBottom: 2 },
  mb4: { marginBottom: 4 },
  mb8: { marginBottom: 8 },
  mb12: { marginBottom: 12 },
  mb16: { marginBottom: 16 },
  mt4: { marginTop: 4 },
  mt8: { marginTop: 8 },
  mt16: { marginTop: 16 },
  pt4: { paddingTop: 4 },
});

// ─── formatters passed as props ───
export interface PDFTemplateProps {
  state: InvoiceState;
  labels: InvoiceLabels;
  totals: ComputedTotals;
  fmt: (n: number) => string;
  fmtDate: (d: string) => string;
  fontFamily: string;
}

// ─── Shared: Items Table ───
export function PDFItemsTable({
  items,
  labels,
  fmt,
  brandColor,
  fontFamily,
  headerBg,
  headerTextColor,
  altRowBg,
}: {
  items: LineItem[];
  labels: InvoiceLabels;
  fmt: (n: number) => string;
  brandColor: string;
  fontFamily: string;
  headerBg?: string;
  headerTextColor?: string;
  altRowBg?: boolean;
}) {
  return (
    <View>
      {/* Header */}
      <View
        style={[
          s.tableHeader,
          {
            backgroundColor: headerBg || 'transparent',
            borderBottomWidth: headerBg ? 0 : 1.5,
            borderBottomColor: brandColor,
          },
        ]}
      >
        <Text style={[s.colDesc, s.text10, s.bold, { fontFamily, color: headerTextColor || brandColor, textTransform: 'uppercase' }]}>{labels.description}</Text>
        <Text style={[s.colQty, s.text10, s.bold, { fontFamily, color: headerTextColor || brandColor, textTransform: 'uppercase' }]}>{labels.quantity}</Text>
        <Text style={[s.colRate, s.text10, s.bold, { fontFamily, color: headerTextColor || brandColor, textTransform: 'uppercase' }]}>{labels.rate}</Text>
        <Text style={[s.colAmt, s.text10, s.bold, { fontFamily, color: headerTextColor || brandColor, textTransform: 'uppercase' }]}>{labels.amount}</Text>
      </View>
      {/* Rows */}
      {items.map((item, i) => {
        if (item.type === 'heading') {
          return (
            <View key={item.id} style={[s.tableRow]}>
              <Text style={[{ fontFamily, fontSize: 11, fontWeight: 'bold', color: brandColor }]}>{item.description}</Text>
            </View>
          );
        }
        const bg = altRowBg && i % 2 === 1 ? '#f9fafb' : 'transparent';
        return (
          <View key={item.id} style={[s.tableRow, { backgroundColor: bg, borderBottomWidth: 0.5, borderBottomColor: '#e5e7eb' }]}>
            <Text style={[s.colDesc, s.text11, { fontFamily, color: '#111827' }]}>{item.description}</Text>
            <Text style={[s.colQty, s.text11, { fontFamily, color: '#111827' }]}>{item.quantity}</Text>
            <Text style={[s.colRate, s.text11, { fontFamily, color: '#111827' }]}>{fmt(item.rate)}</Text>
            <Text style={[s.colAmt, s.text11, { fontFamily, color: '#111827' }]}>{fmt(item.quantity * item.rate)}</Text>
          </View>
        );
      })}
    </View>
  );
}

// ─── Shared: Totals Block ───
export function PDFTotalsBlock({
  state,
  totals,
  labels,
  fmt,
  fontFamily,
  brandColor,
  balanceDueBg,
  balanceDueTextColor,
}: {
  state: InvoiceState;
  totals: ComputedTotals;
  labels: InvoiceLabels;
  fmt: (n: number) => string;
  fontFamily: string;
  brandColor: string;
  balanceDueBg?: string;
  balanceDueTextColor?: string;
}) {
  return (
    <View style={{ width: 200, alignSelf: 'flex-end' }}>
      <View style={s.totalsRow}>
        <Text style={[s.totalsLabel, { fontFamily }]}>{labels.subtotal}</Text>
        <Text style={[s.totalsValue, { fontFamily }]}>{fmt(totals.subtotal)}</Text>
      </View>
      {state.discountEnabled && totals.discountAmount > 0 && (
        <View style={s.totalsRow}>
          <Text style={[s.totalsLabel, { fontFamily }]}>{labels.discount}{state.discountType === 'percent' ? ` (${state.discountValue}%)` : ''}</Text>
          <Text style={[s.totalsValue, { fontFamily }]}>-{fmt(totals.discountAmount)}</Text>
        </View>
      )}
      {state.tax1Enabled && totals.tax1Amount > 0 && (
        <View style={s.totalsRow}>
          <Text style={[s.totalsLabel, { fontFamily }]}>{state.tax1Name} ({state.tax1Rate}%)</Text>
          <Text style={[s.totalsValue, { fontFamily }]}>{fmt(totals.tax1Amount)}</Text>
        </View>
      )}
      {state.tax2Enabled && totals.tax2Amount > 0 && (
        <View style={s.totalsRow}>
          <Text style={[s.totalsLabel, { fontFamily }]}>{state.tax2Name} ({state.tax2Rate}%)</Text>
          <Text style={[s.totalsValue, { fontFamily }]}>{fmt(totals.tax2Amount)}</Text>
        </View>
      )}
      {state.shippingEnabled && totals.shippingAmount > 0 && (
        <View style={s.totalsRow}>
          <Text style={[s.totalsLabel, { fontFamily }]}>{labels.shipping}</Text>
          <Text style={[s.totalsValue, { fontFamily }]}>{fmt(totals.shippingAmount)}</Text>
        </View>
      )}
      {state.amountPaidEnabled && totals.amountPaid > 0 && (
        <>
          <View style={[s.totalsRow, { borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingTop: 4 }]}>
            <Text style={[{ fontFamily, fontSize: 11, fontWeight: 'bold' }]}>{labels.total}</Text>
            <Text style={[{ fontFamily, fontSize: 11, fontWeight: 'bold' }]}>{fmt(totals.total)}</Text>
          </View>
          <View style={s.totalsRow}>
            <Text style={[s.totalsLabel, { fontFamily }]}>{labels.amountPaid}</Text>
            <Text style={[s.totalsValue, { fontFamily }]}>-{fmt(totals.amountPaid)}</Text>
          </View>
        </>
      )}
      <View
        style={[
          s.totalsRow,
          {
            borderTopWidth: 2,
            borderTopColor: brandColor,
            paddingTop: 4,
            marginTop: 2,
            backgroundColor: balanceDueBg || 'transparent',
            paddingHorizontal: balanceDueBg ? 6 : 0,
            paddingVertical: balanceDueBg ? 4 : 2,
          },
        ]}
      >
        <Text style={[{ fontFamily, fontSize: 14, fontWeight: 'bold', color: balanceDueTextColor || '#111827' }]}>{labels.balanceDue}</Text>
        <Text style={[{ fontFamily, fontSize: 14, fontWeight: 'bold', color: balanceDueTextColor || '#111827' }]}>{fmt(totals.balanceDue)}</Text>
      </View>
    </View>
  );
}

// ─── Shared: Notes Block ───
export function PDFNotesBlock({
  state,
  labels,
  fontFamily,
}: {
  state: InvoiceState;
  labels: InvoiceLabels;
  fontFamily: string;
}) {
  return (
    <View style={s.mt16}>
      {state.showPaymentInstructions && state.paymentInstructions ? (
        <View style={s.mb8}>
          <Text style={[s.text10, { fontFamily, color: '#9ca3af', textTransform: 'uppercase', marginBottom: 2 }]}>{labels.paymentInstructions}</Text>
          <Text style={[s.text10, { fontFamily, color: '#111827' }]}>{state.paymentInstructions}</Text>
        </View>
      ) : null}
      {state.showNotes && state.notes ? (
        <View style={s.mb8}>
          <Text style={[s.text10, { fontFamily, color: '#9ca3af', textTransform: 'uppercase', marginBottom: 2 }]}>{labels.notes}</Text>
          <Text style={[s.text10, { fontFamily, color: '#111827' }]}>{state.notes}</Text>
        </View>
      ) : null}
      {state.showTerms && state.terms ? (
        <View style={s.mb8}>
          <Text style={[s.text10, { fontFamily, color: '#9ca3af', textTransform: 'uppercase', marginBottom: 2 }]}>{labels.terms}</Text>
          <Text style={[s.text10, { fontFamily, color: '#111827' }]}>{state.terms}</Text>
        </View>
      ) : null}
    </View>
  );
}

// ─── Shared: Footer ───
export function PDFFooter({ website, fontFamily }: { website?: string; fontFamily: string }) {
  return (
    <View style={{ marginTop: 'auto', paddingTop: 16 }}>
      <Text style={[s.text9, s.center, { fontFamily, color: '#9ca3af' }]}>
        {website ? `${website} · ` : ''}Generated with TooStamply
      </Text>
    </View>
  );
}

// ─── Shared: Info pair ───
export function PDFInfoPair({
  label,
  value,
  fontFamily,
  labelColor,
  align,
}: {
  label: string;
  value: string;
  fontFamily: string;
  labelColor?: string;
  align?: 'left' | 'right';
}) {
  if (!value) return null;
  return (
    <View style={{ marginBottom: 2 }}>
      <Text style={[s.text10, { fontFamily, color: labelColor || '#9ca3af', textTransform: 'uppercase', textAlign: align || 'left' }]}>{label}</Text>
      <Text style={[s.text11, { fontFamily, color: '#111827', textAlign: align || 'left' }]}>{value}</Text>
    </View>
  );
}

// ─── Helper: Build address lines ───
export function buildAddress(lines: (string | undefined)[]): string[] {
  return lines.filter((l): l is string => !!l && l.trim().length > 0);
}
