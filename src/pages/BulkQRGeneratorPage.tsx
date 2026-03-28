import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Layers, QrCode, FileText, Download, CheckCircle, Zap } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { HreflangTags } from '@/components/layout/HreflangTags';

const faqItems = [
  { q: 'How many QR codes can I generate at once?', a: 'You can generate up to 50 QR codes in a single batch, completely free. For larger batches, simply run the generator multiple times — there are no daily limits or account requirements.' },
  { q: 'Can I upload a CSV file for bulk QR generation?', a: 'Yes. Paste your URLs or data line by line — one entry per line. You can prepare your list in a spreadsheet, copy the column, and paste it directly into the batch input field.' },
  { q: 'How do I download all generated QR codes?', a: 'After batch generation, all QR codes are downloaded as individual PNG files in a ZIP archive automatically. Each file is named after the content it encodes.' },
  { q: 'Can I customize the design for bulk QR codes?', a: 'Yes. The batch generator uses your current design settings — colors, dot style, logo, and frame — for all codes in the batch. Configure your design on the main QR generator before switching to the batch tab.' },
  { q: 'Are bulk QR codes free?', a: 'Yes, completely free. There is no premium tier, no signup, and no watermarks on any downloaded QR codes, including batch-generated ones.' },
  { q: 'What types of data can I batch generate?', a: 'Any text data — URLs, phone numbers, emails, or plain text. Paste one item per line. For WiFi or vCard codes, use the individual generator as those formats require multiple fields per QR code.' },
];

const useCases = [
  { icon: FileText, title: 'Product catalogues', desc: 'Generate a unique QR code for each product SKU linking to product pages, spec sheets, or inventory.' },
  { icon: Zap, title: 'Event management', desc: 'Create individual QR codes for tickets, booth registrations, or attendee check-in — one per entry.' },
  { icon: Layers, title: 'Marketing campaigns', desc: 'Create unique tracking URLs for different channels and batch-generate a QR code for each.' },
  { icon: CheckCircle, title: 'Restaurant menus', desc: 'Generate QR codes for each table or section, each linking to the same menu or different daily specials.' },
];

export default function BulkQRGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bulk QR Code Generator Free — TooStamply',
    url: 'https://www.toostamply.com/bulk-qr-code-generator',
    applicationCategory: 'UtilityApplication',
    description: 'Free bulk QR code generator. Generate up to 50 QR codes at once from a list. CSV input, custom design, ZIP download. No signup, no watermark.',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Bulk Generate QR Codes',
    description: 'Generate multiple QR codes at once from a list of URLs or text.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Open the QR Generator', text: 'Go to TooStamply QR Code Generator and configure your desired design (colors, logo, style).' },
      { '@type': 'HowToStep', position: 2, name: 'Open the Batch tab', text: 'Scroll to the bottom of the generator and click "Batch Generate".' },
      { '@type': 'HowToStep', position: 3, name: 'Paste your list', text: 'Paste your URLs or data — one item per line. Up to 50 items per batch.' },
      { '@type': 'HowToStep', position: 4, name: 'Generate and download', text: 'Click Generate. All QR codes are created and downloaded as a ZIP archive of PNG files.' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Bulk QR Code Generator Free — Generate Multiple QR Codes at Once | TooStamply</title>
        <meta
          name="description"
          content="Free bulk QR code generator. Generate up to 50 QR codes at once from a list of URLs. Custom design, ZIP download, no signup, no watermark."
        />
        <meta
          name="keywords"
          content="bulk qr code generator, bulk qr code generator free, generate multiple qr codes, batch qr code generator, qr code batch generator free"
        />
        <link rel="canonical" href="https://www.toostamply.com/bulk-qr-code-generator" />
        <meta property="og:title" content="Bulk QR Code Generator Free — Multiple QR Codes at Once | TooStamply" />
        <meta property="og:description" content="Generate up to 50 QR codes at once from a list. Free, custom design, ZIP download, no signup." />
        <meta property="og:url" content="https://www.toostamply.com/bulk-qr-code-generator" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(howToJsonLd)}</script>
      </Helmet>
      <HreflangTags path="/bulk-qr-code-generator" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        <Breadcrumb items={[
          { label: 'QR Code Generator', href: '/qr' },
          { label: 'Bulk QR Code Generator', href: '/bulk-qr-code-generator' },
        ]} />

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Layers className="h-4 w-4" />
            Free Bulk QR Code Generator
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Bulk QR Code Generator Free
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
            Generate up to 50 QR codes at once from a list of URLs or text. Paste your list,
            apply your design, and download all as a ZIP — completely free, no signup.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['Up to 50 QR codes per batch', 'ZIP download', 'Custom design applied to all', 'No signup required', 'No watermarks', 'Free forever'].map((f) => (
            <span key={f} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{f}</span>
          ))}
        </div>

        {/* CTA */}
        <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 mb-12 text-center">
          <h2 className="text-xl font-bold mb-2">Start Generating Bulk QR Codes</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-lg mx-auto">
            Open the QR generator, configure your design (colors, logo, frame), then scroll to the
            <strong> Batch Generate</strong> section. Paste your list — one URL or text item per line — and click Generate.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/qr"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Layers className="h-4 w-4" />
              Open Bulk QR Generator
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Scroll to the "Batch Generate" section at the bottom of the generator page.
          </p>
        </div>

        {/* How it works */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-2">How to Generate Multiple QR Codes at Once</h2>
          <p className="text-muted-foreground text-sm mb-6">Four steps — your entire batch done in minutes.</p>
          <ol className="space-y-4">
            {[
              { n: '1', title: 'Open the QR Code Generator', desc: 'Go to /qr. No account or download needed.' },
              { n: '2', title: 'Set your design', desc: 'Configure colors, logo, dot style, and frame. These settings will apply to every QR code in the batch.' },
              { n: '3', title: 'Open Batch Generate and paste your list', desc: 'Scroll to the Batch Generate section. Paste your URLs or text — one item per line. Up to 50 items.' },
              { n: '4', title: 'Generate and download ZIP', desc: 'Click Generate. All QR codes are created and downloaded automatically as a ZIP archive of PNG files.' },
            ].map((step) => (
              <li key={step.n} className="flex gap-4 rounded-xl border p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {step.n}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Use cases */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6">Common Use Cases for Bulk QR Codes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {useCases.map((item) => (
              <div key={item.title} className="rounded-xl border p-5 flex gap-4">
                <div className="rounded-lg bg-primary/10 p-2.5 h-fit shrink-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold mb-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CSV tip */}
        <section className="mb-16 rounded-2xl bg-muted/40 p-6">
          <div className="flex gap-3">
            <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold mb-1">How to use a CSV or spreadsheet list</h2>
              <p className="text-sm text-muted-foreground">
                Open your CSV or spreadsheet in Excel, Google Sheets, or Numbers.
                Select the column containing your URLs or data. Copy the cells.
                Paste directly into the Batch Generate input — each row becomes one QR code.
                The generator automatically splits on line breaks.
              </p>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-4">TooStamply Bulk vs Paid Bulk Generators</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Feature</th>
                  <th className="text-left px-4 py-3 font-semibold">TooStamply</th>
                  <th className="text-left px-4 py-3 font-semibold">Most paid tools</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feat: 'Batch size', us: 'Up to 50 per run', them: '10–100 depending on plan' },
                  { feat: 'Price', us: 'Free forever', them: '$5–$30/month' },
                  { feat: 'Watermarks', us: 'None', them: 'Often on free tier' },
                  { feat: 'Signup required', us: 'No', them: 'Yes' },
                  { feat: 'Custom design', us: 'Full control', them: 'Limited on free tier' },
                  { feat: 'Data privacy', us: 'Client-side only', them: 'Data stored on servers' },
                  { feat: 'QR codes expire', us: 'Never', them: 'Dynamic codes expire if cancelled' },
                ].map((row) => (
                  <tr key={row.feat} className="border-t">
                    <td className="px-4 py-3 font-medium">{row.feat}</td>
                    <td className="px-4 py-3 text-green-700 font-medium">{row.us}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Download formats */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6">Download Format</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: Download, title: 'PNG — 512px or 1024px', desc: 'Standard raster format. Good for web use, email, and screen display. Use 1024px for small print.' },
              { icon: QrCode, title: 'ZIP archive', desc: 'All QR codes downloaded as a single ZIP file. Each file named after the encoded content for easy identification.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border p-5 flex gap-4">
                <div className="rounded-lg bg-primary/10 p-2.5 h-fit shrink-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold mb-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="rounded-xl border p-5">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section>
          <h2 className="text-lg font-bold mb-4">Related Tools & Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/qr', label: 'QR Code Generator', desc: 'Create individual QR codes with full custom design' },
              { to: '/qr-code-business-card', label: 'QR Code Business Card', desc: 'Create vCard QR codes for business cards' },
              { to: '/blog/bulk-qr-code-generator-free', label: 'Bulk QR Code Guide', desc: 'Complete guide to bulk QR code generation' },
              { to: '/blog/free-qr-code-generator-with-logo', label: 'QR Code with Logo', desc: 'Add your brand logo to any QR code' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="rounded-lg border p-4 hover:shadow-md transition-shadow group">
                <p className="text-sm font-medium group-hover:text-primary transition-colors">{link.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
