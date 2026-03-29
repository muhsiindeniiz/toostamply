import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Lock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Free Invoice Template',
  description: 'Free invoice template download — no signup, no watermark. Customize and download a professional PDF invoice in seconds. 12 templates for freelancers, small businesses, and contractors.',
  url: 'https://www.toostamply.com/free-invoice-template',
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
      name: 'Is this invoice template actually free?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply\'s invoice templates are completely free. No credit card, no signup, no trial period. Fill in your details and download a professional PDF invoice at no cost.' },
    },
    {
      '@type': 'Question',
      name: 'Can I download a free invoice template as a PDF?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Fill in your business details, add line items, and click Download PDF. The invoice downloads instantly to your device as a clean, professional PDF with no watermarks.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need to sign up to download a free invoice template?',
      acceptedAnswer: { '@type': 'Answer', text: 'No signup is required at all. Open TooStamply, fill in your invoice details, and download the PDF in seconds — no email, no password, no registration.' },
    },
    {
      '@type': 'Question',
      name: 'Can I add my logo to the free invoice template?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Upload your business logo (PNG, JPG, or SVG) and it appears in the invoice header on the downloaded PDF. Logo upload is free with no restrictions.' },
    },
    {
      '@type': 'Question',
      name: 'Does the free invoice template support different currencies?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply\'s free invoice template supports 50+ currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, and more.' },
    },
  ],
};

export default function FreeInvoiceTemplatePage() {
  return (
    <>
      <Helmet>
        <title>Free Invoice Template — Download PDF Instantly, No Signup | TooStamply</title>
        <meta name="description" content="Free invoice template — download a professional PDF invoice in seconds. No signup, no watermark, no credit card. 12 templates for freelancers, small businesses, and contractors. Free forever." />
        <meta name="keywords" content="free invoice template, free invoice template download, free invoice template pdf, download free invoice template, free blank invoice template, free invoice form, free invoice template word, simple free invoice template, free invoice template for freelancers" />
        <link rel="canonical" href="https://www.toostamply.com/free-invoice-template" />
        <meta property="og:title" content="Free Invoice Template — Download PDF Instantly | TooStamply" />
        <meta property="og:description" content="Free invoice template — download a professional PDF instantly. No signup, no watermark. 12 templates for freelancers and small businesses." />
        <meta property="og:url" content="https://www.toostamply.com/free-invoice-template" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Hero */}
      <section className="text-center py-16 px-4 border-b bg-muted/20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 max-w-3xl mx-auto">
          Free Invoice Template — Download PDF Instantly
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          The only invoice template you'll ever need — completely free, forever. Customize with your logo and details,
          then download a clean PDF in seconds. No signup, no watermark, no limits.
        </p>
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-sm text-muted-foreground flex-wrap mb-8">
          <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" />Free forever</span>
          <span className="flex items-center gap-1.5"><Lock className="h-4 w-4" />No signup required</span>
          <span className="flex items-center gap-1.5"><Star className="h-4 w-4" />No watermark ever</span>
        </div>
        <Link to="/invoice">
          <Button size="lg" className="rounded-full px-8">
            Download Free Invoice Template
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">

        {/* What makes it free */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">What "Free" Actually Means Here</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Many "free" invoice templates come with hidden catches. TooStamply's is different.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              { title: 'No credit card', desc: 'You don\'t need to enter any payment details. There is no free trial, no auto-billing, no subscription to cancel.' },
              { title: 'No signup or account', desc: 'No email address, no password, no registration. Open the page and start creating immediately.' },
              { title: 'No watermark', desc: 'The downloaded PDF is completely clean. No TooStamply branding, no ads, no promotional overlays — ever.' },
              { title: 'No invoice limits', desc: 'Create one invoice or one thousand. There are no monthly caps, no usage tiers, no upgrade required for more invoices.' },
              { title: 'No feature gating', desc: 'All 12 templates, multi-currency support, tax calculator, logo upload, invoice history, and shareable links are free. No "Pro features."' },
              { title: 'No data harvesting', desc: 'Your invoice data never leaves your browser. TooStamply stores nothing on servers. Your business and client data is yours alone.' },
            ].map((item) => (
              <div key={item.title} className="border rounded-lg p-4 bg-muted/20">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                  <h3 className="font-semibold">{item.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground pl-6">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to download */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">How to Download Your Free Invoice Template</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get a professional invoice PDF in under 60 seconds.
          </p>
          <ol className="space-y-4 max-w-2xl mx-auto">
            {[
              { step: '1', title: 'Open the free invoice generator', desc: 'Click the button above or go to toostamply.com/invoice. No account or signup required.' },
              { step: '2', title: 'Choose a template', desc: 'Select from 12 professional designs. Preview updates instantly as you switch.' },
              { step: '3', title: 'Fill in your details', desc: 'Add your business name, client information, invoice number, line items, and any tax lines. Upload your logo if you have one.' },
              { step: '4', title: 'Click Download PDF', desc: 'Your invoice downloads immediately as a clean, watermark-free PDF. No email, no account, no waiting.' },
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

        {/* Templates for different use cases */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-2">Free Invoice Templates for Every Use Case</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            One template type doesn't fit all. TooStamply has 12 designs to match your industry and client expectations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Free Freelancer Invoice Template', desc: 'Simple, clean layout with clear line items and payment terms. Perfect for designers, developers, writers, and consultants.' },
              { title: 'Free Small Business Invoice Template', desc: 'Professional layout with full tax support, company branding, and multi-currency. Suitable for B2B and consumer businesses alike.' },
              { title: 'Free Contractor Invoice Template', desc: 'Straightforward, no-frills invoice for contractors, tradespeople, and hourly workers. Focus on clarity and fast payment.' },
              { title: 'Free Creative Invoice Template', desc: 'Branded design with a custom color accent. For agencies, studios, photographers, and other creative professionals.' },
            ].map((item) => (
              <Link key={item.title} to="/invoice" className="border rounded-lg p-5 hover:border-primary transition-colors block">
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-8">Free Invoice Template FAQ</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              { q: 'Is this invoice template actually free?', a: 'Yes. 100% free. No credit card, no signup, no trial period. Download unlimited invoices at no cost.' },
              { q: 'Can I download a free invoice template as a PDF?', a: 'Yes. Fill in your details and click Download PDF. The invoice downloads instantly to your device as a clean, professional PDF with no watermarks.' },
              { q: 'Do I need to sign up to download a free invoice template?', a: 'No. No email, no password, no registration required. Open TooStamply and download your invoice in seconds.' },
              { q: 'Can I add my logo to the free invoice template?', a: 'Yes. Upload your logo in PNG, JPG, or SVG and it appears in the invoice header on every downloaded PDF.' },
              { q: 'Does the free invoice template support different currencies?', a: 'Yes. TooStamply supports 50+ currencies including USD, EUR, GBP, JPY, CAD, AUD, and INR.' },
              { q: 'Can I use the free invoice template for my business?', a: 'Yes. The downloaded invoice PDF is entirely yours. Use it to bill any client in any country.' },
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
          <h2 className="text-2xl font-bold text-center mb-6">More Free Invoice Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to="/invoice" className="border rounded-lg p-4 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Free Invoice Generator</h3>
              <p className="text-sm text-muted-foreground">Create your invoice and download the PDF now.</p>
            </Link>
            <Link to="/how-to-make-an-invoice" className="border rounded-lg p-4 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">How to Make an Invoice</h3>
              <p className="text-sm text-muted-foreground">Step-by-step guide to creating a professional invoice.</p>
            </Link>
            <Link to="/invoice/guide-freelancer" className="border rounded-lg p-4 hover:border-primary transition-colors block">
              <h3 className="font-semibold mb-1">Freelancer Invoice Guide</h3>
              <p className="text-sm text-muted-foreground">Payment terms, late fees, and how to get paid faster.</p>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-8 border-t">
          <h2 className="text-2xl font-bold mb-3">Download Your Free Invoice Template Now</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">No signup. No watermark. No limits. Just clean, professional invoices — free forever.</p>
          <Link to="/invoice">
            <Button size="lg" className="rounded-full px-8">
              Get Free Invoice Template
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>

      </div>
    </>
  );
}
