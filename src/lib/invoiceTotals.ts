import type { InvoiceState, ComputedTotals } from '@/types/invoice';

const round2 = (x: number): number => Math.round(x * 100) / 100;

export function computeTotals(state: InvoiceState): ComputedTotals {
  const subtotal = round2(
    state.items
      .filter((item) => item.type === 'line')
      .reduce((sum, item) => sum + item.quantity * item.rate, 0)
  );

  const discountAmount = state.discountEnabled
    ? round2(
        state.discountType === 'percent'
          ? subtotal * (state.discountValue / 100)
          : state.discountValue
      )
    : 0;

  const postDiscount = round2(subtotal - discountAmount);

  const tax1Amount = state.tax1Enabled ? round2(postDiscount * (state.tax1Rate / 100)) : 0;
  const tax2Amount = state.tax2Enabled ? round2(postDiscount * (state.tax2Rate / 100)) : 0;

  const shippingAmount = state.shippingEnabled ? round2(state.shippingAmount) : 0;

  const total = round2(postDiscount + tax1Amount + tax2Amount + shippingAmount);

  const amountPaid = state.amountPaidEnabled ? round2(state.amountPaidValue) : 0;
  const balanceDue = round2(total - amountPaid);

  return {
    subtotal,
    discountAmount,
    tax1Amount,
    tax2Amount,
    shippingAmount,
    total,
    amountPaid,
    balanceDue,
  };
}

export function formatCurrency(amount: number, currencyCode: string, symbol: string): string {
  // Use Intl.NumberFormat for locale-aware formatting
  try {
    const formatted = new Intl.NumberFormat(getLocaleForCurrency(currencyCode), {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Math.abs(amount));
    const sign = amount < 0 ? '-' : '';
    return `${sign}${symbol}${formatted}`;
  } catch {
    // Fallback
    const formatted = Math.abs(amount).toFixed(2);
    const sign = amount < 0 ? '-' : '';
    return `${sign}${symbol}${formatted}`;
  }
}

function getLocaleForCurrency(code: string): string {
  const map: Record<string, string> = {
    USD: 'en-US',
    EUR: 'de-DE',
    GBP: 'en-GB',
    JPY: 'ja-JP',
    CAD: 'en-CA',
    AUD: 'en-AU',
    CHF: 'de-CH',
    CNY: 'zh-CN',
    INR: 'en-IN',
    BRL: 'pt-BR',
    MXN: 'es-MX',
    KRW: 'ko-KR',
    SGD: 'en-SG',
    HKD: 'en-HK',
    NOK: 'nb-NO',
    SEK: 'sv-SE',
    DKK: 'da-DK',
    PLN: 'pl-PL',
    CZK: 'cs-CZ',
    TRY: 'tr-TR',
    ZAR: 'en-ZA',
    AED: 'ar-AE',
    SAR: 'ar-SA',
    ILS: 'he-IL',
    THB: 'th-TH',
    MYR: 'ms-MY',
    IDR: 'id-ID',
    PHP: 'en-PH',
    VND: 'vi-VN',
    NGN: 'en-NG',
    EGP: 'ar-EG',
    PKR: 'en-PK',
    BDT: 'bn-BD',
    RUB: 'ru-RU',
    RON: 'ro-RO',
    HUF: 'hu-HU',
    BGN: 'bg-BG',
    HRK: 'hr-HR',
    RSD: 'sr-RS',
    NZD: 'en-NZ',
    TWD: 'zh-TW',
    KES: 'en-KE',
  };
  return map[code] || 'en-US';
}

export function formatInvoiceDate(dateString: string, format: string): string {
  if (!dateString) return '';
  const [y, m, d] = dateString.split('-').map(Number);
  if (!y || !m || !d) return dateString;

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const mm = String(m).padStart(2, '0');
  const dd = String(d).padStart(2, '0');

  switch (format) {
    case 'MM/DD/YYYY':
      return `${mm}/${dd}/${y}`;
    case 'DD/MM/YYYY':
      return `${dd}/${mm}/${y}`;
    case 'YYYY-MM-DD':
      return `${y}-${mm}-${dd}`;
    case 'Month DD YYYY':
      return `${months[m - 1]} ${d} ${y}`;
    case 'DD Month YYYY':
      return `${d} ${months[m - 1]} ${y}`;
    default:
      return `${mm}/${dd}/${y}`;
  }
}
