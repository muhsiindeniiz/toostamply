import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Lock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Invoice Templates',
  description: 'Free professional invoice templates — 12 designs including minimal, modern, classic, and bold. Customize with your logo, brand color, and business details. Download as PDF instantly.',
  url: 'https://www.toostamply.com/invoice-template',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What invoice template should I use?',
      acceptedAnswer: { '@type': 'Answer', text: 'Choose your template based on your industry and client expectations. Minimal and Classic templates suit professional services (law, accounting, consulting). Modern and Bold templates work well for creative industries (design, marketing, media). The Simple template is ideal for contractors and tradespeople.' },
    },
    {
      '@type': 'Question',
      name: 'Are these invoice templates free to download?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. All 12 TooStamply invoice templates are completely free. No signup, no payment, no watermark. Fill in your details and download a clean PDF.' },
    },
    {
      '@type': 'Question',
      name: 'Can I customize the invoice template with my logo and brand color?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Upload your business logo and it appears in the invoice header. You can also set a custom brand color that is used as the accent throughout the invoice — headers, table headers, and totals.' },
    },
    {
      '@type': 'Question',
      name: 'Do the invoice templates support multiple currencies?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. All templates support 50+ currencies. Select your currency from the dropdown and the symbol appears correctly formatted in your PDF.' },
    },
    {
      '@type': 'Question',
      name: 'Do the invoice templates include a tax line?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every template supports up to two independent tax lines (VAT, GST, sales tax, etc.). Set the label and percentage and the totals calculate automatically.' },
    },
  ],
};

const templates = [
  { name: 'Minimal', desc: 'Clean whitespace, no decorative elements. Perfect for freelancers and tech professionals who want a crisp, modern look.', industries: ['Freelance', 'Tech', 'Consulting'] },
  { name: 'Modern', desc: 'A bold header with your brand color accent. Sharp, contemporary design that makes a strong first impression.', industries: ['Design', 'Marketing', 'Agencies'] },
  { name: 'Classic', desc: 'Traditional invoice layout with clean lines. Professional and universally readable across all industries.', industries: ['Legal', 'Finance', 'Accounting'] },
  { name: 'Bold', desc: 'A strong visual identity with a full-color header band. Great for creative businesses that want their brand to stand out.', industries: ['Creative', 'Media', 'Events'] },
  { name: 'Simple', desc: 'No-frills, easy-to-read layout. Ideal for contractors, tradespeople, and anyone who values clarity over design.', industries: ['Contractors', 'Trades', 'Services'] },
  { name: 'Professional', desc: 'Formal, structured layout with prominent company details. Suited to corporate clients and enterprise billing.', industries: ['Corporate', 'B2B', 'Enterprise'] },
];

export default function InvoiceTemplatePage() {
  return (
    <>
      <Helmet>
        <title>Free Invoice Templates — 12 Professional Designs, Instant PDF Download | TooStamply</title>
        <meta name="description" content="Free professional invoice templates — 12 designs including minimal, modern, classic, and bold. Add your logo, brand color, and multi-currency support. Download as PDF instantly. No signup." />
        <meta name="keywords" content="invoice template, free invoice template, professional invoice template, invoice template download, invoice template pdf, simple invoice template, business invoice template, blank invoice template, invoice format, free invoice templates" />
        <link rel="canonical" href="https://www.toostamply.com/invoice-template" />
        <meta property="og:title" content="Free Invoice Templates — 12 Professional Designs | TooStamply" />
        <meta property="og:description" content="12 free professional invoice templates. Add logo, brand color, multi-currency support. Download as PDF instantly — no signup." />
        <meta property="og:url" content="https://www.toostamply.com/invoice-template" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Hero */}
      <section className="text-center py-16 px-4 border-b bg-muted/20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 max-w-3xl mx-auto">
          Free Invoice Templates — 12 Professional Designs
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          Choose from 12 professional invoice templates. Customize with your logo and brand color,
          add multi-currency support and tax lines, and download a clean PDF in seconds. Free forever — no signup.
        </p>
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-sm text-muted-foreground flex-wrap mb-8">
          <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" />12 templates free</span>
          <span className="flex items-center gap-1.5"><Lock className="h-4 w-4" />No signup required</span>
          <span className="flex items-center gap-1.5"><Star className="h-4 w-4" />No watermark</span>
        </div>
        <Link to="/invoice">
          <Button size="lg" className="rounded-full px-8">
            Browse All Templates
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">

        {/* Template showcase */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">Invoice Templates for Every Industry</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            All templates support logos, brand colors, multi-currency, and tax lines. The right template depends on your
            industry and the impression you want to make.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((t) => (
              <div key={t.name} className="border rounded-lg p-5 hover:border-primary transition-colors">
                <h3 className="font-semibold text-lg mb-1">{t.name} Template</h3>
                <p className="text-sm text-muted-foreground mb-3">{t.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {t.industries.map((ind) => (
                    <span key={ind} className="text-xs bg-muted px-2 py-0.5 rounded-full">{ind}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What every template includes */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">What Every Template Includes</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every TooStamply invoice template includes the same powerful features — completely free.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              'Your business logo in the header',
              'Custom brand color accent',
              'Business & client information blocks',
              'Unique sequential invoice number',
              'Invoice date and payment due date',
              'Line items with descriptions, quantities, and prices',
              'Subtotal, up to 2 tax lines, and total',
              'Notes/payment instructions section',
              '50+ currency support',
              'Clean watermark-free PDF output',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* How to choose */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">How to Choose the Right Invoice Template</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            The right template isn't about what looks nicest — it's about what matches your client's expectations.
          </p>
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              { heading: 'Freelancers and independent contractors', body: 'Use the Minimal or Simple template. Clients expect clean, readable invoices without visual noise. Your professionalism comes through in clear line item descriptions and correct payment terms, not ornate design.' },
              { heading: 'Creative professionals (designers, photographers, videographers)', body: 'The Modern or Bold template reinforces that you work in a visual field. Choose a brand color that matches your portfolio website for a cohesive professional image.' },
              { heading: 'Consultants and professional services', body: 'The Classic or Professional template signals seriousness and formality — important for law firms, accounting practices, financial advisors, and management consultants.' },
              { heading: 'Small businesses billing corporate clients', body: 'Corporate accounts payable departments process hundreds of invoices per week. Use the Classic or Professional template. Include your company registration number, VAT number, and full banking details to avoid delays.' },
              { heading: 'Agencies and studios', body: 'The Modern template with your agency colors and logo creates a branded touchpoint. Each invoice reinforces your visual identity and keeps your brand top of mind with clients between projects.' },
            ].map((item) => (
              <div key={item.heading} className="border rounded-lg p-4">
                <h3 className="font-semibold mb-1">{item.heading}</h3>
                <p className="text-sm text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-8">Invoice Template FAQ</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              { q: 'What invoice template should I use?', a: 'Choose based on your industry: Minimal/Classic for professional services, Modern/Bold for creative industries, Simple for contractors and tradespeople.' },
              { q: 'Are these invoice templates free to download?', a: 'Yes. All 12 TooStamply invoice templates are completely free with no signup, no payment, and no watermark.' },
              { q: 'Can I customize the invoice template with my logo and brand color?', a: 'Yes. Upload your business logo and set a custom brand color that is used as the accent throughout the invoice.' },
              { q: 'Do the templates support multiple currencies?', a: 'Yes. All templates support 50+ currencies. The selected currency symbol formats correctly in the downloaded PDF.' },
              { q: 'Do the templates include a tax/VAT line?', a: 'Yes. Every template supports up to two independent tax lines. Set the label and percentage and totals calculate automatically.' },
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

        {/* Related */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-6">More Invoice Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to="/invoice" className="border rounded-lg p-4 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Free Invoice Generator</h3>
              <p className="text-sm text-muted-foreground">Create and download your invoice right now.</p>
            </Link>
            <Link to="/invoice/guide-freelancer" className="border rounded-lg p-4 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Freelancer Invoice Guide</h3>
              <p className="text-sm text-muted-foreground">What to include, payment terms, and how to follow up.</p>
            </Link>
            <Link to="/how-to-make-an-invoice" className="border rounded-lg p-4 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">How to Make an Invoice</h3>
              <p className="text-sm text-muted-foreground">Step-by-step guide covering every invoice element.</p>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-8 border-t">
          <h2 className="text-2xl font-bold mb-3">Choose Your Free Invoice Template</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">No signup. No watermark. 12 professional templates — completely free.</p>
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
