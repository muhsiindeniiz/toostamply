export interface LineItem {
  id: string;
  type: 'line' | 'heading';
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';
export type DiscountType = 'percent' | 'fixed';
export type TemplateNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type DateFormatOption =
  | 'MM/DD/YYYY'
  | 'DD/MM/YYYY'
  | 'YYYY-MM-DD'
  | 'Month DD YYYY'
  | 'DD Month YYYY';

export interface InvoiceState {
  // From (Your Business)
  businessName: string;
  yourName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  website: string;
  taxId: string;
  logoDataUrl: string;

  // Bill To (Client)
  clientName: string;
  contactPerson: string;
  clientEmail: string;
  clientPhone: string;
  clientAddressLine1: string;
  clientAddressLine2: string;
  clientCity: string;
  clientState: string;
  clientPostalCode: string;
  clientCountry: string;

  // Invoice Details
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  poNumber: string;
  currency: string;
  currencySymbol: string;
  language: string;

  // Line Items
  items: LineItem[];

  // Totals
  discountEnabled: boolean;
  discountType: DiscountType;
  discountValue: number;
  tax1Enabled: boolean;
  tax1Name: string;
  tax1Rate: number;
  tax2Enabled: boolean;
  tax2Name: string;
  tax2Rate: number;
  shippingEnabled: boolean;
  shippingAmount: number;
  amountPaidEnabled: boolean;
  amountPaidValue: number;

  // Payment & Notes
  paymentInstructions: string;
  notes: string;
  terms: string;
  showTerms: boolean;

  // Customize
  template: TemplateNumber;
  brandColor: string;
  fontFamily: string;
  dateFormat: DateFormatOption;
  showLogo: boolean;
  showInvoiceTitle: boolean;
  showPoNumber: boolean;
  showPaymentInstructions: boolean;
  showNotes: boolean;
  showTaxId: boolean;
  showDueDate: boolean;

  // Status
  status: InvoiceStatus;
}

export interface InvoiceRecord {
  id: string;
  createdAt: string;
  state: InvoiceState;
}

export interface SavedClient {
  id: string;
  name: string;
  contactPerson: string;
  clientEmail: string;
  clientPhone: string;
  clientAddressLine1: string;
  clientAddressLine2: string;
  clientCity: string;
  clientState: string;
  clientPostalCode: string;
  clientCountry: string;
}

export interface ComputedTotals {
  subtotal: number;
  discountAmount: number;
  tax1Amount: number;
  tax2Amount: number;
  shippingAmount: number;
  total: number;
  amountPaid: number;
  balanceDue: number;
}

function todayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function plus30(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const defaultInvoiceState: InvoiceState = {
  // From
  businessName: '',
  yourName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'United States',
  website: '',
  taxId: '',
  logoDataUrl: '',

  // Bill To
  clientName: '',
  contactPerson: '',
  clientEmail: '',
  clientPhone: '',
  clientAddressLine1: '',
  clientAddressLine2: '',
  clientCity: '',
  clientState: '',
  clientPostalCode: '',
  clientCountry: 'United States',

  // Invoice Details
  invoiceNumber: 'INV-001',
  invoiceDate: todayStr(),
  dueDate: plus30(),
  poNumber: '',
  currency: 'USD',
  currencySymbol: '$',
  language: 'en',

  // Line Items
  items: [
    { id: crypto.randomUUID(), type: 'line', description: '', quantity: 1, rate: 0, amount: 0 },
  ],

  // Totals
  discountEnabled: false,
  discountType: 'percent',
  discountValue: 0,
  tax1Enabled: false,
  tax1Name: 'Tax',
  tax1Rate: 0,
  tax2Enabled: false,
  tax2Name: 'Tax 2',
  tax2Rate: 0,
  shippingEnabled: false,
  shippingAmount: 0,
  amountPaidEnabled: false,
  amountPaidValue: 0,

  // Payment & Notes
  paymentInstructions: '',
  notes: '',
  terms: '',
  showTerms: false,

  // Customize
  template: 1,
  brandColor: '#2563eb',
  fontFamily: 'Inter',
  dateFormat: 'MM/DD/YYYY',
  showLogo: true,
  showInvoiceTitle: true,
  showPoNumber: true,
  showPaymentInstructions: true,
  showNotes: true,
  showTaxId: true,
  showDueDate: true,

  // Status
  status: 'Draft',
};
