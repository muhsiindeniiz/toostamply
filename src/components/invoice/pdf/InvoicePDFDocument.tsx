import { Document } from '@react-pdf/renderer';
import { Template1Classic } from '@/components/invoice/pdf/templates/Template1Classic';
import { Template2Modern } from '@/components/invoice/pdf/templates/Template2Modern';
import { Template3Minimal } from '@/components/invoice/pdf/templates/Template3Minimal';
import { Template4Bold } from '@/components/invoice/pdf/templates/Template4Bold';
import { Template5Professional } from '@/components/invoice/pdf/templates/Template5Professional';
import { Template6Elegant } from '@/components/invoice/pdf/templates/Template6Elegant';
import { Template7Startup } from '@/components/invoice/pdf/templates/Template7Startup';
import { Template8Corporate } from '@/components/invoice/pdf/templates/Template8Corporate';
import { Template9Creative } from '@/components/invoice/pdf/templates/Template9Creative';
import { Template10Clean } from '@/components/invoice/pdf/templates/Template10Clean';
import { Template11Contrast } from '@/components/invoice/pdf/templates/Template11Contrast';
import { Template12Stripe } from '@/components/invoice/pdf/templates/Template12Stripe';
import type { PDFTemplateProps } from '@/components/invoice/pdf/SharedPDFComponents';

interface InvoicePDFDocumentProps extends PDFTemplateProps {
  template: number;
}

export function InvoicePDFDocument({ template, ...props }: InvoicePDFDocumentProps) {
  return (
    <Document>
      {template === 1 && <Template1Classic {...props} />}
      {template === 2 && <Template2Modern {...props} />}
      {template === 3 && <Template3Minimal {...props} />}
      {template === 4 && <Template4Bold {...props} />}
      {template === 5 && <Template5Professional {...props} />}
      {template === 6 && <Template6Elegant {...props} />}
      {template === 7 && <Template7Startup {...props} />}
      {template === 8 && <Template8Corporate {...props} />}
      {template === 9 && <Template9Creative {...props} />}
      {template === 10 && <Template10Clean {...props} />}
      {template === 11 && <Template11Contrast {...props} />}
      {template === 12 && <Template12Stripe {...props} />}
    </Document>
  );
}
