import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function InvoiceGuideSmallBusinessPage() {
  return (
    <>
      <Helmet>
        <title>Free Invoice Generator for Small Business — VAT, Multi-Currency & Custom Branding (2026) | TooStamply</title>
        <meta name="description" content="Create unlimited professional invoices for your small business free. Multi-currency (50+), VAT & tax support, custom logo & branding, 12 templates. No signup, no watermark, no limits — forever free." />
        <meta name="keywords" content="small business invoice generator free, invoice template small business, free invoice for small business, business invoice maker free, invoice software small business, vat invoice generator, multi-currency invoice, free invoice pdf download, professional invoice template, invoice generator no signup" />
        <link rel="canonical" href="https://www.toostamply.com/invoice/guide-small-business" />
        <meta property="og:title" content="Free Invoice Generator for Small Business — VAT, Multi-Currency & Branding (2026) | TooStamply" />
        <meta property="og:description" content="Unlimited invoices with VAT support, 50+ currencies, custom logo & branding. Free forever — no signup, no watermark, no invoice limits." />
        <meta property="og:url" content="https://www.toostamply.com/invoice/guide-small-business" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Free Invoice Generator for Small Business — VAT, Multi-Currency & Branding (2026)',
          description: 'Create unlimited professional invoices for your small business. Multi-currency, VAT & tax support, custom logo & branding. Free forever — no signup, no watermark.',
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/invoice/guide-small-business' },
          dateModified: '2026-04-05',
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is the best free invoice generator for small business?',
              acceptedAnswer: { '@type': 'Answer', text: 'TooStamply is one of the best free invoice generators for small businesses. It requires no signup, has no invoice limits, supports 50+ currencies, includes a VAT/tax calculator with two tax lines, allows logo upload and brand color customization, saves data locally in your browser, and generates professional PDF invoices instantly.' },
            },
            {
              '@type': 'Question',
              name: 'Can I add VAT to my small business invoice?',
              acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply supports up to two independent tax lines per invoice. You can label them VAT, GST, state tax, or any custom name with its own percentage. Totals are calculated automatically.' },
            },
            {
              '@type': 'Question',
              name: 'Can I invoice international clients in their currency?',
              acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply supports 50+ world currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, BRL, and more. Invoicing clients in their local currency reduces payment delays and looks more professional.' },
            },
            {
              '@type': 'Question',
              name: 'Does the free invoice generator add a watermark?',
              acceptedAnswer: { '@type': 'Answer', text: 'No. TooStamply never adds watermarks to your invoices — not on the free tier, not ever. There is no paid tier. Every feature including logo upload, custom branding, VAT, multi-currency, and PDF export is 100% free.' },
            },
            {
              '@type': 'Question',
              name: 'How do I number invoices for my small business?',
              acceptedAnswer: { '@type': 'Answer', text: 'Use a sequential format such as INV-0001, INV-0002 or a year-based format like 2026-001, 2026-002. Never reuse invoice numbers. TooStamply auto-increments your invoice number each time. For VAT compliance in the EU, invoice numbers must be sequential with no gaps.' },
            },
            {
              '@type': 'Question',
              name: 'What should a small business invoice include?',
              acceptedAnswer: { '@type': 'Answer', text: 'A complete small business invoice must include: your business name and address, client name and address, a unique invoice number, invoice date, payment due date, itemized line items with quantities and unit prices, subtotal, tax lines (VAT/GST/sales tax) as separate items, total due, and payment instructions.' },
            },
          ],
        })}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
          Free Invoice Generator for Small Business (2026)
        </h1>
        <p className="text-sm text-muted-foreground mb-6">VAT · Multi-Currency · Custom Branding · 12 Templates · No Signup · No Watermark</p>

        <p className="text-lg text-muted-foreground mb-10">
          FreshBooks charges $19/month. QuickBooks $35/month. Invoice Simple $20/month — and it caps your invoices.
          Small businesses paying these fees are overpaying for features a free, browser-based tool handles just as well.
          This guide covers everything: what your invoice must include, how to handle VAT and multi-currency, how to brand
          your invoices, and how to get paid faster.
        </p>

        {/* Quick feature highlights */}
        <section className="bg-muted/40 rounded-xl p-6 mb-10">
          <h2 className="text-lg font-semibold mb-4">TooStamply Invoice Generator — What's Included (Free)</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {[
              'Unlimited invoices — no monthly cap',
              '12 professional PDF templates',
              'Logo upload & brand color',
              '2 tax lines (VAT, GST, sales tax)',
              '50+ world currencies',
              'Auto-calculated totals',
              'Invoice history & saved clients',
              'Shareable invoice links',
              'No signup or account required',
              'No watermarks — ever',
              'Data stays in your browser',
              'Instant PDF download',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link to="/invoice">
              <Button size="lg" className="rounded-full">
                Create your free invoice
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">What a Complete Small Business Invoice Must Include</h2>
          <p className="mb-4 text-muted-foreground">
            A legally valid invoice for most jurisdictions requires the following elements. Missing any of these can delay payment or create compliance issues.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4 font-semibold">Field</th>
                  <th className="text-left py-2 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ['Your business name & address', 'Must match your registered business name'],
                  ['Client name & address', 'Full legal name for B2B invoices'],
                  ['Invoice number', 'Unique, sequential — never reuse numbers'],
                  ['Invoice date', 'Date the invoice was issued'],
                  ['Payment due date', 'e.g. "Net 30" or a specific date'],
                  ['Line items', 'Description, quantity, and unit price per item'],
                  ['Subtotal', 'Sum before taxes'],
                  ['Tax lines', 'VAT, GST, or sales tax as separate line items with rates'],
                  ['Total due', 'Final amount in the invoiced currency'],
                  ['Payment method', 'Bank details, PayPal, Stripe link, or check instructions'],
                ].map(([field, note]) => (
                  <tr key={field}>
                    <td className="py-2 pr-4 font-medium">{field}</td>
                    <td className="py-2 text-muted-foreground">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground">
            <strong>For VAT-registered businesses:</strong> Also add your VAT registration number.
            Clients in the EU need your VAT number to reclaim the tax — without it they will request a corrected invoice, causing delays.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">The Real Cost of Invoicing Software</h2>
          <p className="mb-3">
            Invoice Simple — one of the most downloaded invoicing apps — charges between $4.99 and $19.99 per month and caps
            the number of invoices on lower tiers. Long-term customers have reported sudden price increases with no warning.
          </p>
          <p className="mb-3">
            Zoho Invoice markets itself as free but limits you to 500 invoices per year on the free plan. Exceed that and
            you are forced onto a paid tier. It also requires full account registration before you can create a single invoice.
          </p>
          <p className="mb-3">
            Wave embeds advertisements inside the application and — on the free plan — inside your invoices.
            Imagine sending a client a professional invoice that contains ads for unrelated software.
          </p>
          <p>
            None of this is necessary. Invoice generation is done entirely in your browser. No server is needed.
            TooStamply is free because there is no cost to pass on to you.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Handle VAT and Sales Tax</h2>

          <h3 className="text-lg font-semibold mb-2">EU VAT Rules</h3>
          <p className="mb-3">
            VAT must appear as a separate line item on every B2B invoice in the European Union. The rate depends on the service
            category and where the customer is located. A German business selling digital services to a French customer applies
            French VAT rates under OSS (One Stop Shop) rules. Include both your VAT number and the client's VAT number on
            cross-border EU invoices.
          </p>

          <h3 className="text-lg font-semibold mb-2">UK VAT (Post-Brexit)</h3>
          <p className="mb-3">
            The same format requirement applies: VAT as a separate line, your VAT registration number (starting "GB") on every
            invoice. UK VAT is currently 20% standard rate, 5% reduced, and 0% zero-rated depending on the goods or services.
          </p>

          <h3 className="text-lg font-semibold mb-2">US Sales Tax</h3>
          <p className="mb-3">
            Rules vary by state and county. Some states (Oregon, Montana, Delaware, New Hampshire) have no sales tax at all.
            Others have complex systems where the rate depends on the county and city. Many states exempt services from sales
            tax but require it on physical goods. If you sell both, you may need two tax lines.
          </p>

          <h3 className="text-lg font-semibold mb-2">Australia GST</h3>
          <p className="mb-3">
            10% GST applies to most goods and services. Must show GST amount separately on tax invoices above AUD $82.50.
            Include your ABN (Australian Business Number) on all tax invoices.
          </p>

          <div className="bg-muted/40 rounded-lg p-4 text-sm">
            <strong>TooStamply supports two independent tax lines per invoice.</strong> Label them "VAT 20%"
            and "Local Tax 2%" — totals calculate automatically. No spreadsheet needed.
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Multi-Currency Invoicing for International Clients</h2>
          <p className="mb-3">
            Invoicing international clients in their local currency is not just a courtesy — it is a competitive advantage.
            When a German client receives an invoice in USD, they have to mentally convert the amount, may face unfavorable
            bank exchange rates, and may delay payment because the amount feels uncertain.
          </p>
          <p className="mb-3">
            Invoice in EUR and the client sees a clear, unambiguous amount they can pay immediately. TooStamply supports
            50+ world currencies — USD, EUR, GBP, JPY, CAD, AUD, INR, BRL, CHF, SGD, and many more — with correct
            currency symbols and locale-aware number formatting.
          </p>
          <p className="mb-4">
            <strong>Best practice for foreign currency invoices:</strong> Include a note such as:
          </p>
          <blockquote className="border-l-4 border-primary pl-4 text-sm text-muted-foreground mb-3">
            "Amount in EUR. Based on EUR/USD rate of 1.08 as of [invoice date]. Payment should be made in the invoiced currency."
          </blockquote>
          <p className="text-sm text-muted-foreground">
            This prevents disputes about exchange rate fluctuations between invoice date and payment date.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Invoice Numbering Best Practices</h2>
          <p className="mb-4">Use a consistent numbering system. The three most common formats:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {[
              { label: 'Sequential', examples: ['INV-0001', 'INV-0002', 'INV-0003'], note: 'Most common. Simple and universal.' },
              { label: 'Year-based', examples: ['2026-001', '2026-002', '2026-003'], note: 'Good for annual record-keeping.' },
              { label: 'Client-based', examples: ['ACME-2026-001', 'JONES-2026-001'], note: 'Useful with many clients.' },
            ].map(({ label, examples, note }) => (
              <div key={label} className="bg-muted/40 rounded-lg p-4 text-sm">
                <p className="font-semibold mb-2">{label}</p>
                <p className="font-mono text-xs mb-2 leading-relaxed">{examples.join('\n')}</p>
                <p className="text-muted-foreground text-xs">{note}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            <strong>Never reuse invoice numbers.</strong> This creates accounting confusion and can fail VAT compliance audits
            in the EU, which require sequential numbers with no gaps. TooStamply auto-increments invoice numbers automatically.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Brand Your Invoices</h2>
          <p className="mb-3">
            Your invoice is an extension of your brand. A generic, unstyled invoice suggests a generic business. A branded
            invoice with your logo, your colors, and a clean professional layout reinforces that you run a serious operation.
          </p>
          <p className="mb-3">
            Add your business logo — vector SVG or high-resolution PNG with a transparent background works best. Choose
            your brand hex color: TooStamply uses it as the accent across the entire invoice (header, table borders,
            totals line). Consistent color between your website, business cards, and invoices creates a cohesive identity.
          </p>

          <h3 className="text-base font-semibold mb-2 mt-4">Choosing the Right Template</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4 font-semibold">Business Type</th>
                  <th className="text-left py-2 font-semibold">Recommended Template</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ['Law / Consulting', 'Classic or Elegant — authoritative, serif'],
                  ['Design / Creative Agency', 'Modern or Bold — personality, color accent'],
                  ['Tech / SaaS', 'Minimal — whitespace, geometric'],
                  ['Construction / Trades', 'Simple or Standard — clear itemization'],
                  ['Retail / Product Business', 'Professional — structured, detailed'],
                  ['Freelance / Solo', 'Compact or Clean — efficient, personal'],
                ].map(([type, template]) => (
                  <tr key={type}>
                    <td className="py-2 pr-4 font-medium">{type}</td>
                    <td className="py-2 text-muted-foreground">{template}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Follow Up on Unpaid Invoices</h2>
          <div className="space-y-3">
            {[
              { day: 'Day 1 — Invoice sent', msg: '"Please let me know if you have any questions before the due date."' },
              { day: 'Day 30 — Due date (unpaid)', msg: '"This invoice is now due. Please let me know if payment is on its way or if you need another copy."' },
              { day: 'Day 37 — 7 days overdue', msg: '"Invoice INV-0042 is 7 days overdue. Please arrange payment by [date] to avoid a late fee."' },
              { day: 'Day 44 — 14 days overdue', msg: '"As per our payment terms, a 1.5% monthly late fee has been applied. The new balance is [amount]."' },
              { day: 'Day 60+ — Persistent non-payment', msg: 'Send a formal demand letter or file in small claims court.' },
            ].map(({ day, msg }) => (
              <div key={day} className="border-l-2 border-primary/30 pl-4">
                <p className="font-semibold text-sm">{day}</p>
                <p className="text-sm text-muted-foreground italic">{msg}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            <strong>Prevention tip:</strong> Request a 50% deposit upfront for new clients and project work.
            This filter alone eliminates most payment problems before they start.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-6">Start Invoicing Free — No Catch, No Limits</h2>
          <p className="mb-6 text-muted-foreground">
            Pick a template, add your logo and brand color, fill in your line items, set your tax lines, and download
            a professional PDF in under 2 minutes. Your business details and client list are saved locally — auto-filled
            every time you return. No subscription. No account. No watermark.
          </p>
          <Link to="/invoice">
            <Button size="lg" className="rounded-full">
              Create your free invoice
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>

        {/* Internal links */}
        <nav className="pt-6 border-t">
          <p className="text-sm font-medium mb-3">More invoice resources</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link to="/invoice" className="text-primary hover:underline">Free Invoice Generator</Link>
            <Link to="/invoice/guide-freelancer" className="text-primary hover:underline">Freelancer Invoice Guide</Link>
            <Link to="/invoice-template" className="text-primary hover:underline">Invoice Templates</Link>
            <Link to="/how-to-make-an-invoice" className="text-primary hover:underline">How to Make an Invoice</Link>
            <Link to="/blog/invoice-template-generator-small-business" className="text-primary hover:underline">Invoice Template Guide (Blog)</Link>
            <Link to="/blog/free-invoice-generator-for-freelancers-2026" className="text-primary hover:underline">Free Invoice Generator 2026</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
