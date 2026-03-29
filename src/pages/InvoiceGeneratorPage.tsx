import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Lock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Free Invoice Generator',
  description: 'Free online invoice generator — create professional PDF invoices in seconds. 12 templates, 50+ currencies, tax calculator, logo upload. No signup, no watermark, no invoice limits.',
  url: 'https://www.toostamply.com/invoice-generator',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    '12 professional invoice templates',
    'Multi-currency support (50+ currencies)',
    'Tax and VAT calculator',
    'Logo upload',
    'Instant PDF download',
    'Invoice history',
    'No signup required',
    'No watermark ever',
    'Free forever',
  ],
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is TooStamply\'s invoice generator really free?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply\'s invoice generator is 100% free with no credit card required, no trial period, and no invoice limits. All templates, currency support, tax calculator, and PDF download are free forever.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need an account to use this invoice generator?',
      acceptedAnswer: { '@type': 'Answer', text: 'No account, email, or registration is required. Open the invoice generator and start creating immediately. Your data is saved locally in your browser and never sent to our servers.' },
    },
    {
      '@type': 'Question',
      name: 'What is the best free online invoice generator?',
      acceptedAnswer: { '@type': 'Answer', text: 'TooStamply is one of the best free online invoice generators. It combines 12 professional templates, 50+ currency support, a tax/VAT calculator, logo upload, and instant PDF download — all without requiring any signup or payment.' },
    },
    {
      '@type': 'Question',
      name: 'Can I create an invoice for free without signing up?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply requires no signup whatsoever. Open the page, fill in your details, and download a professional PDF invoice in under 60 seconds.' },
    },
    {
      '@type': 'Question',
      name: 'Does the invoice generator support different currencies?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply supports 50+ currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, BRL, and more. The selected currency symbol appears correctly formatted in your downloaded PDF.' },
    },
    {
      '@type': 'Question',
      name: 'Will my invoice have a watermark?',
      acceptedAnswer: { '@type': 'Answer', text: 'Never. All invoices are completely clean — no watermarks, no TooStamply branding, no ads. The downloaded PDF is entirely yours.' },
    },
  ],
};

export default function InvoiceGeneratorPage() {
  return (
    <>
      <Helmet>
        <title>Free Invoice Generator — Create PDF Invoices Online Instantly | TooStamply</title>
        <meta name="description" content="Free invoice generator — create professional PDF invoices online in under 60 seconds. 12 templates, 50+ currencies, tax calculator, logo upload. No signup, no watermark, unlimited invoices." />
        <meta name="keywords" content="invoice generator, free invoice generator, online invoice generator, pdf invoice generator, invoice maker online, free invoice maker, create invoice online, invoice creator, invoice builder, invoice generator free, free online invoice, invoice generator no signup" />
        <link rel="canonical" href="https://www.toostamply.com/invoice-generator" />
        <meta property="og:title" content="Free Invoice Generator — No Signup, No Watermark | TooStamply" />
        <meta property="og:description" content="Create professional PDF invoices online instantly. 12 templates, 50+ currencies, tax calculator. Free forever — no signup." />
        <meta property="og:url" content="https://www.toostamply.com/invoice-generator" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Hero */}
      <section className="text-center py-16 px-4 border-b bg-muted/20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 max-w-3xl mx-auto">
          Free Invoice Generator — Create PDF Invoices Online Instantly
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          The simplest, cleanest free invoice generator online. No signup, no watermark, no invoice limits.
          Pick a template, fill in your details, and download a professional PDF in under 60 seconds.
        </p>
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-sm text-muted-foreground flex-wrap mb-8">
          <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" />Free forever</span>
          <span className="flex items-center gap-1.5"><Lock className="h-4 w-4" />No signup required</span>
          <span className="flex items-center gap-1.5"><Star className="h-4 w-4" />No watermark ever</span>
        </div>
        <Link to="/invoice">
          <Button size="lg" className="rounded-full px-8">
            Create Free Invoice Now
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">

        {/* Feature grid */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">Everything a Professional Invoice Needs</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            TooStamply packs every feature from expensive invoicing software into a completely free online tool.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: '12 Invoice Templates', desc: 'Choose from 12 professionally designed templates. Minimal, modern, classic, bold — each is print-ready and fully customizable.' },
              { title: '50+ Currencies', desc: 'Invoice clients anywhere in the world. Supports USD, EUR, GBP, JPY, CAD, AUD, INR, and 45+ more currencies with correct symbol formatting.' },
              { title: 'Tax & VAT Calculator', desc: 'Add one or two tax lines with custom labels (VAT, GST, Sales Tax). Totals calculate automatically — no manual math.' },
              { title: 'Logo Upload', desc: 'Upload your business logo in PNG, JPG, or SVG. It appears in the invoice header on every downloaded PDF.' },
              { title: 'Instant PDF Download', desc: 'Download a clean, watermark-free PDF instantly. No rendering delays, no email delivery — the file downloads directly to your device.' },
              { title: 'Invoice History', desc: 'Your last 20 invoices are saved automatically in your browser. Re-download any past invoice or duplicate it for a new client in one click.' },
              { title: 'Shareable Invoice Links', desc: 'Generate a shareable link encoding your invoice data. Send it to clients and they can download the same PDF without any account.' },
              { title: 'Auto Invoice Numbers', desc: 'Invoice numbers increment automatically on each download. You can also set a custom prefix to match your existing numbering system.' },
              { title: 'Client & Business Save', desc: 'Save your business details and client information. Everything pre-fills automatically when you return — no re-typing.' },
            ].map((f) => (
              <div key={f.title} className="border rounded-lg p-4 bg-muted/20">
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to use */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">How to Use the Free Invoice Generator</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create a professional invoice in four simple steps.
          </p>
          <ol className="space-y-4 max-w-2xl mx-auto">
            {[
              { step: '1', title: 'Choose your template', desc: 'Open the Template tab and pick from 12 invoice designs. Preview updates in real time as you switch between templates.' },
              { step: '2', title: 'Fill in your business & client details', desc: 'Enter your business name, address, and logo. Add your client\'s information. Save both for automatic pre-filling on future invoices.' },
              { step: '3', title: 'Add line items, tax, and payment terms', desc: 'Add your products or services with quantities and prices. Enable tax lines if needed. Set your payment due date and add bank/payment details in the notes field.' },
              { step: '4', title: 'Download your PDF', desc: 'Click Download PDF. A clean, professional invoice downloads instantly. It\'s saved to your history so you can re-download or duplicate it at any time.' },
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
        </section>

        {/* Why TooStamply vs paid tools */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">Why Choose TooStamply Over Paid Invoice Tools?</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Popular invoicing apps charge $60–$240/year for features TooStamply gives you for free.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border rounded-lg overflow-hidden">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-3 font-semibold">Feature</th>
                  <th className="text-center p-3 font-semibold">TooStamply</th>
                  <th className="text-center p-3 font-semibold">Invoice Simple</th>
                  <th className="text-center p-3 font-semibold">Zoho Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  ['Price', 'Free forever', '$4.99–$19.99/mo', 'Free (limited)'],
                  ['Signup required', 'No', 'Yes', 'Yes'],
                  ['Invoice limits', 'Unlimited', 'Capped on free', '500/year free'],
                  ['Watermark', 'Never', 'On free plan', 'No'],
                  ['PDF download', 'Yes', 'Yes', 'Yes'],
                  ['Logo upload', 'Yes', 'Paid only', 'Yes'],
                  ['Multi-currency', '50+ currencies', 'Paid only', 'Yes'],
                  ['Tax/VAT lines', '2 lines, free', 'Paid only', 'Yes'],
                  ['Data privacy', 'Browser-only', 'Cloud stored', 'Cloud stored'],
                ].map(([feat, a, b, c]) => (
                  <tr key={feat} className="even:bg-muted/20">
                    <td className="p-3 font-medium">{feat}</td>
                    <td className="p-3 text-center text-green-600 font-medium">{a}</td>
                    <td className="p-3 text-center text-muted-foreground">{b}</td>
                    <td className="p-3 text-center text-muted-foreground">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related guides */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">Invoice Guides</h2>
          <p className="text-center text-muted-foreground mb-8">In-depth invoice guides for every situation.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <Link to="/invoice/guide-freelancer" className="border rounded-lg p-5 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Freelancer Invoice Guide</h3>
              <p className="text-sm text-muted-foreground">What to include, payment terms, late fee clauses, and how to follow up professionally.</p>
            </Link>
            <Link to="/invoice/guide-small-business" className="border rounded-lg p-5 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Small Business Invoice Guide</h3>
              <p className="text-sm text-muted-foreground">VAT invoices, recurring billing, multi-currency, branding — everything small businesses need to know.</p>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-8">Invoice Generator FAQ</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              { q: 'Is TooStamply\'s invoice generator really free?', a: 'Yes. 100% free with no credit card, no trial period, and no invoice limits. All 12 templates, 50+ currency support, tax calculator, and PDF download are free forever.' },
              { q: 'Do I need an account to use this invoice generator?', a: 'No account, email, or registration is required. Open the page and start creating immediately. Your data is saved locally in your browser and never sent to our servers.' },
              { q: 'Can I create an invoice without signing up?', a: 'Yes. There is no signup required at all. Open the invoice generator and download your first invoice in under 60 seconds.' },
              { q: 'Does the invoice generator support different currencies?', a: 'Yes. TooStamply supports 50+ currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, and more. The currency symbol formats correctly in the downloaded PDF.' },
              { q: 'Will my invoice have a watermark?', a: 'Never. All invoices are completely clean — no watermarks, no TooStamply branding, no ads. The PDF is entirely yours.' },
              { q: 'Can I save my business and client details?', a: 'Yes. Your business details are saved automatically. You can also save multiple clients and load their information with one click when creating a new invoice.' },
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
        </section>

        {/* CTA */}
        <section className="text-center py-8 border-t">
          <h2 className="text-2xl font-bold mb-3">Create Your Free Invoice Now</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">No signup. No watermark. No invoice limits. Just clean, professional invoices in seconds.</p>
          <Link to="/invoice">
            <Button size="lg" className="rounded-full px-8">
              Open Free Invoice Generator
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>

      </div>
    </>
  );
}
