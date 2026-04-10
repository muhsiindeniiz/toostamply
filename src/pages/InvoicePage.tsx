import { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ToolDiscoveryBanner } from '@/components/layout/ToolDiscoveryBanner';
import { toast } from 'sonner';
import { CheckCircle, Lock, Star, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInvoiceState } from '@/hooks/useInvoiceState';
import { InvoiceForm } from '@/components/invoice/InvoiceForm';
import { InvoicePreview } from '@/components/invoice/InvoicePreview';
import { generateAndDownloadPDF } from '@/lib/generatePDF';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Invoice Generator',
  description: 'Free invoice generator — create professional PDF invoices in minutes. Add your logo, multi-currency support, tax calculator, 12 templates. No signup, no watermark, no invoice limits.',
  url: 'https://www.toostamply.com/invoice',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  image: 'https://www.toostamply.com/toostamply-og.png',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    '12 professional invoice templates',
    'Multi-currency support (50+ currencies)',
    'Tax and VAT calculator',
    'Logo upload',
    'Instant PDF download',
    'Invoice history',
    'Shareable invoice links',
    'No signup required',
    'No watermark',
    'Free forever',
  ],
  provider: {
    '@type': 'Organization',
    name: 'TooStamply',
    url: 'https://www.toostamply.com',
  },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is this invoice generator really free?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply\'s invoice generator is completely free with no credit card, no trial period, and no invoice limits. All 12 templates, multi-currency support, tax calculator, and PDF download are included at no cost.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need to sign up to create an invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'No signup or account is required. Open the invoice generator and start filling in your details immediately. No email address, no password, no registration.' },
    },
    {
      '@type': 'Question',
      name: 'Will my invoice have a watermark?',
      acceptedAnswer: { '@type': 'Answer', text: 'Never. All invoices downloaded from TooStamply are completely clean — no watermarks, no branding, no ads. The PDF belongs entirely to you.' },
    },
    {
      '@type': 'Question',
      name: 'How many invoices can I create?',
      acceptedAnswer: { '@type': 'Answer', text: 'Unlimited. There are no caps on the number of invoices you can create or download. Create one invoice or one thousand — it\'s always free.' },
    },
    {
      '@type': 'Question',
      name: 'Does it support multiple currencies?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply\'s invoice generator supports 50+ currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, and more. Select your currency from the dropdown and it appears correctly formatted in your PDF.' },
    },
    {
      '@type': 'Question',
      name: 'Can I add tax or VAT to my invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. The invoice generator includes a built-in tax calculator. Add one or two tax lines (for example VAT + local tax), set the percentage, and the totals are calculated automatically.' },
    },
    {
      '@type': 'Question',
      name: 'Where is my invoice data stored?',
      acceptedAnswer: { '@type': 'Answer', text: 'Your invoice data is stored only in your browser\'s local storage. It never leaves your device. TooStamply never sees, stores, or transmits any of your business or client information.' },
    },
    {
      '@type': 'Question',
      name: 'Can I add my logo to the invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Upload your business logo and it appears in the header of your invoice PDF. TooStamply supports PNG, JPG, and SVG logos.' },
    },
    {
      '@type': 'Question',
      name: 'What is the best free invoice generator?',
      acceptedAnswer: { '@type': 'Answer', text: 'TooStamply is one of the best free invoice generators because it requires no signup, adds no watermark, supports 50+ currencies, includes a tax calculator, offers 12 templates with logo upload, and stores all data locally in your browser.' },
    },
  ],
};

export default function InvoicePage() {
  const invoiceState = useInvoiceState();
  const { state, update, saveToHistory, incrementInvoiceNumber } = invoiceState;
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = useCallback(async () => {
    setIsGenerating(true);
    try {
      await generateAndDownloadPDF(state);
      saveToHistory();
      if (state.status === 'Draft') update({ status: 'Sent' });
      incrementInvoiceNumber();
      toast.success('PDF downloaded successfully');
    } catch (err) {
      console.error('PDF generation failed:', err);
      toast.error('PDF generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [state, saveToHistory, update, incrementInvoiceNumber]);

  const handleDownloadFromHistory = useCallback(async (id: string) => {
    const record = invoiceState.history.find((r) => r.id === id);
    if (!record) return;
    setIsGenerating(true);
    try {
      await generateAndDownloadPDF(record.state);
      toast.success('PDF downloaded');
    } catch (err) {
      console.error('PDF generation failed:', err);
      toast.error('PDF generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [invoiceState.history]);

  const handleCopyLink = useCallback(() => {
    try {
      const json = JSON.stringify(state);
      const encoded = btoa(unescape(encodeURIComponent(json)));
      const url = `${window.location.origin}/invoice#${encoded}`;
      navigator.clipboard.writeText(url);
      toast.success('Invoice link copied to clipboard');
    } catch {
      toast.error('Failed to copy link');
    }
  }, [state]);

  const handleMarkSent = useCallback(() => {
    update({ status: 'Sent' });
    toast.success('Invoice marked as sent');
  }, [update]);

  // Load from URL hash on mount
  useState(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      try {
        const json = decodeURIComponent(escape(atob(hash)));
        const parsed = JSON.parse(json);
        update(parsed);
        window.history.replaceState(null, '', '/invoice');
      } catch {
        // ignore invalid hash
      }
    }
  });

  const getNextNumber = useCallback(() => {
    const seq = parseInt(localStorage.getItem('toostamply_invoice_seq') || '1', 10) + 1;
    return `INV-${String(seq).padStart(3, '0')}`;
  }, []);

  return (
    <>
      <Helmet>
        <title>Free Invoice Generator — Create & Download PDF Invoices Online | TooStamply</title>
        <meta name="description" content="Free invoice generator — create professional PDF invoices in minutes. Add your logo, multi-currency support, tax calculator, 12 templates. No signup, no watermark, no invoice limits. The best free invoice maker online." />
        <meta name="keywords" content="free invoice generator, invoice generator, invoice maker, free invoice maker, online invoice generator, pdf invoice generator, invoice template, free invoice creator, invoice builder, free invoice, create invoice online, bill generator, invoice generator free" />
        <link rel="canonical" href="https://www.toostamply.com/invoice" />
        <meta property="og:title" content="Free Invoice Generator — No Signup, No Watermark | TooStamply" />
        <meta property="og:description" content="Create professional PDF invoices in minutes. 12 templates, multi-currency, tax calculator. Free forever, no signup, no watermark." />
        <meta property="og:url" content="https://www.toostamply.com/invoice" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.toostamply.com/toostamply-og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free Invoice Generator — No Signup, No Watermark | TooStamply" />
        <meta name="twitter:description" content="Create professional PDF invoices in minutes. 12 templates, multi-currency, tax calculator. Free forever, no signup, no watermark." />
        <meta name="twitter:image" content="https://www.toostamply.com/toostamply-og.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Value prop + trust badges */}
      <div className="text-center py-6 px-4 border-b">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Create a professional invoice in under 60 seconds
        </h1>
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-sm text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Free forever
          </span>
          <span className="flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-muted-foreground" />
            No signup required
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 text-muted-foreground" />
            No watermark ever
          </span>
        </div>
      </div>

      {/* Desktop: two-panel layout */}
      <div className="hidden lg:flex max-w-7xl mx-auto">
        <aside className="w-[520px] shrink-0 border-r sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-6">
          <InvoiceForm
            state={state}
            update={update}
            addItem={invoiceState.addItem}
            removeItem={invoiceState.removeItem}
            updateItem={invoiceState.updateItem}
            duplicateItem={invoiceState.duplicateItem}
            reorderItems={invoiceState.reorderItems}
            saveBusiness={invoiceState.saveBusiness}
            savedClients={invoiceState.savedClients}
            loadClient={invoiceState.loadClient}
            saveClient={invoiceState.saveClient}
            removeClient={invoiceState.removeClient}
            history={invoiceState.history}
            loadFromHistory={invoiceState.loadFromHistory}
            deleteFromHistory={invoiceState.deleteFromHistory}
            clearHistory={invoiceState.clearHistory}
            onDownloadFromHistory={handleDownloadFromHistory}
            getNextNumber={getNextNumber}
          />
        </aside>
        <div className="flex-1 min-w-0 p-6">
          <InvoicePreview
            state={state}
            onDownload={handleDownload}
            onCopyLink={handleCopyLink}
            onMarkSent={handleMarkSent}
            isGenerating={isGenerating}
          />
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="lg:hidden">
        <div className="p-4 pb-24">
          <InvoiceForm
            state={state}
            update={update}
            addItem={invoiceState.addItem}
            removeItem={invoiceState.removeItem}
            updateItem={invoiceState.updateItem}
            duplicateItem={invoiceState.duplicateItem}
            reorderItems={invoiceState.reorderItems}
            saveBusiness={invoiceState.saveBusiness}
            savedClients={invoiceState.savedClients}
            loadClient={invoiceState.loadClient}
            saveClient={invoiceState.saveClient}
            removeClient={invoiceState.removeClient}
            history={invoiceState.history}
            loadFromHistory={invoiceState.loadFromHistory}
            deleteFromHistory={invoiceState.deleteFromHistory}
            clearHistory={invoiceState.clearHistory}
            onDownloadFromHistory={handleDownloadFromHistory}
            getNextNumber={getNextNumber}
          />
          <div className="mt-8">
            <InvoicePreview
              state={state}
              onDownload={handleDownload}
              onCopyLink={handleCopyLink}
              onMarkSent={handleMarkSent}
              isGenerating={isGenerating}
            />
          </div>
        </div>

        {/* Sticky bottom bar */}
        <div className="fixed bottom-0 inset-x-0 bg-background/95 backdrop-blur border-t p-3 z-30">
          <Button className="w-full" onClick={handleDownload} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </>
            )}
          </Button>
        </div>
      </div>

      {/* SEO Content Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 space-y-16">

        {/* Feature Grid */}
        <div>
          <h2 className="text-2xl font-bold text-center mb-2">Everything You Need in a Free Invoice Generator</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            TooStamply's invoice generator includes every feature professional invoicing software charges for — completely free, forever.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: '12 Invoice Templates', desc: 'Choose from 12 professionally designed templates — minimal, modern, classic, and more. Each template is fully print-ready.' },
              { title: '50+ Currencies', desc: 'Bill clients in USD, EUR, GBP, JPY, CAD, AUD, INR, and 50+ other currencies. Currency symbols format correctly in the PDF.' },
              { title: 'Tax & VAT Calculator', desc: 'Add one or two tax lines (VAT, GST, local tax). Enter the percentage and totals calculate automatically — no manual math.' },
              { title: 'Logo Upload', desc: 'Upload your business logo (PNG, JPG, or SVG) and it appears professionally in the invoice header on every download.' },
              { title: 'Instant PDF Download', desc: 'Download a clean, print-ready PDF in seconds. No watermarks, no TooStamply branding, no ads — the invoice is entirely yours.' },
              { title: 'Invoice History', desc: 'Your last 20 invoices are saved in your browser. Re-download any previous invoice or use it as a template for a new one.' },
              { title: 'Shareable Invoice Links', desc: 'Generate a shareable link for any invoice. Send it to your client and they can view or download the same PDF in one click.' },
              { title: 'Auto Invoice Numbers', desc: 'Invoice numbers increment automatically (INV-001, INV-002, …). You can also set a custom prefix to match your numbering system.' },
              { title: 'No Signup Required', desc: 'No account, no email, no password. Open the page and start invoicing immediately. Your data stays in your browser — never on our servers.' },
            ].map((f) => (
              <div key={f.title} className="border rounded-lg p-4 bg-muted/20">
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How to Make an Invoice */}
        <div>
          <h2 className="text-2xl font-bold text-center mb-2">How to Make an Invoice — Step by Step</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create a professional invoice in under 60 seconds. No accounting knowledge required.
          </p>
          <ol className="space-y-4 max-w-2xl mx-auto">
            {[
              { step: '1', title: 'Choose a template', desc: 'Select one of 12 invoice templates from the Template tab. Each template changes the layout and color scheme of your PDF.' },
              { step: '2', title: 'Add your business details', desc: 'Enter your business name, address, email, and phone number. Upload your logo if you have one — it appears in the invoice header.' },
              { step: '3', title: 'Enter client information', desc: 'Add your client\'s name, company, address, and email. Save the client for future invoices with one click.' },
              { step: '4', title: 'Set the invoice number and date', desc: 'The invoice number auto-increments from your last invoice. Set the invoice date and payment due date.' },
              { step: '5', title: 'Add line items', desc: 'Enter each product or service, quantity, and unit price. The subtotal calculates automatically as you type.' },
              { step: '6', title: 'Add tax (optional)', desc: 'Enable tax lines and enter your VAT or tax percentage. Supports up to two tax lines for combined tax scenarios.' },
              { step: '7', title: 'Add notes or payment terms', desc: 'Include bank details, payment instructions, or any other notes for your client at the bottom of the invoice.' },
              { step: '8', title: 'Download your PDF', desc: 'Click Download PDF and get a clean, professional invoice instantly. The invoice is saved to your history for future reference.' },
            ].map((s) => (
              <li key={s.step} className="flex gap-4 items-start">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">{s.step}</span>
                <div>
                  <span className="font-semibold">{s.title} — </span>
                  <span className="text-muted-foreground text-sm">{s.desc}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Related Invoice Resources */}
        <div>
          <h2 className="text-2xl font-bold text-center mb-2">Invoice Guides & Templates</h2>
          <p className="text-center text-muted-foreground mb-8">In-depth guides for freelancers and small businesses.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <Link to="/invoice/guide-freelancer" className="border rounded-lg p-5 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Freelancer Invoice Guide</h3>
              <p className="text-sm text-muted-foreground">How to invoice clients as a freelancer — what to include, payment terms, late fees, and templates for every situation.</p>
            </Link>
            <Link to="/invoice/guide-small-business" className="border rounded-lg p-5 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Small Business Invoice Guide</h3>
              <p className="text-sm text-muted-foreground">Invoice best practices for small business owners — numbering systems, VAT invoices, recurring billing, and record keeping.</p>
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              { q: 'Is this invoice generator really free?', a: 'Yes. TooStamply\'s invoice generator is completely free with no credit card, no trial period, and no invoice limits. All 12 templates, multi-currency support, tax calculator, and PDF download are included at no cost.' },
              { q: 'Do I need to sign up to create an invoice?', a: 'No signup or account is required. Open the invoice generator and start filling in your details immediately. No email address, no password, no registration.' },
              { q: 'Will my invoice have a watermark?', a: 'Never. All invoices downloaded from TooStamply are completely clean — no watermarks, no branding, no ads. The PDF belongs entirely to you.' },
              { q: 'How many invoices can I create?', a: 'Unlimited. There are no caps on the number of invoices you can create or download. Create one invoice or one thousand — it\'s always free.' },
              { q: 'Does it support multiple currencies?', a: 'Yes. TooStamply supports 50+ currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, and more. Select your currency from the dropdown and it appears correctly formatted in your PDF.' },
              { q: 'Can I add tax or VAT to my invoice?', a: 'Yes. Add one or two tax lines (for example VAT + local tax), set the percentage, and the totals calculate automatically.' },
              { q: 'Where is my invoice data stored?', a: 'Your data is stored only in your browser\'s local storage. It never leaves your device. TooStamply never sees, stores, or transmits any of your business or client information.' },
              { q: 'Can I add my logo to the invoice?', a: 'Yes. Upload your business logo and it appears in the header of your invoice PDF. TooStamply supports PNG, JPG, and SVG logos.' },
              { q: 'What is the best free invoice generator?', a: 'TooStamply is one of the best free invoice generators because it requires no signup, adds no watermark, supports 50+ currencies, includes a tax calculator, offers 12 templates with logo upload, and stores all data locally in your browser.' },
            ].map((item) => (
              <details key={item.q} className="border rounded-lg p-4 group">
                <summary className="font-medium cursor-pointer list-none flex justify-between items-center">
                  {item.q}
                  <span className="text-muted-foreground group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

      </section>

      <ToolDiscoveryBanner currentPath="/invoice" />
    </>
  );
}
