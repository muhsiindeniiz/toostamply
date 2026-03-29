import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function InvoiceGuideSmallBusinessPage() {
  return (
    <>
      <Helmet>
        <title>Free Invoice Generator for Small Business — VAT, Multi-Currency & Branding | TooStamply</title>
        <meta name="description" content="Create unlimited professional invoices for your small business. Multi-currency, VAT & tax support, custom logo & branding. Free forever — no signup, no watermark." />
        <meta name="keywords" content="small business invoice, invoice generator small business, free invoice for small business, business invoice template, invoice software small business, simple invoice generator" />
        <link rel="canonical" href="https://www.toostamply.com/invoice/guide-small-business" />
        <meta property="og:title" content="Free Invoice Generator for Small Business | TooStamply" />
        <meta property="og:description" content="Create unlimited professional invoices with multi-currency, VAT support, and custom branding. Free forever — no signup." />
        <meta property="og:url" content="https://www.toostamply.com/invoice/guide-small-business" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Free Invoice Generator for Small Business — VAT, Multi-Currency & Branding',
          description: 'Create unlimited professional invoices for your small business. Multi-currency, VAT & tax support, custom logo & branding. Free forever — no signup.',
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/invoice/guide-small-business' },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'What is the best free invoice generator for small business?', acceptedAnswer: { '@type': 'Answer', text: 'TooStamply is one of the best free invoice generators for small businesses. It requires no signup, has no invoice limits, supports 50+ currencies, includes a VAT/tax calculator, allows logo upload and brand color customization, and stores all data locally in your browser.' } },
            { '@type': 'Question', name: 'Can I add VAT to my small business invoice?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply supports up to two independent tax lines per invoice. You can add VAT, GST, local tax, or any custom tax with a label and percentage. Totals are calculated automatically.' } },
            { '@type': 'Question', name: 'Can I invoice international clients in their currency?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply supports 50+ world currencies including USD, EUR, GBP, JPY, CAD, AUD, INR, BRL, and more. Invoicing clients in their local currency reduces payment delays.' } },
          ],
        })}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          Free Invoice Generator for Small Businesses
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Small businesses waste thousands of dollars per year on invoicing software they don't need. The industry has
          convinced business owners that you need a subscription, an account, and a complex dashboard just to send someone
          a bill. You don't. This guide breaks down the real cost of popular invoicing tools and shows you a better way.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">The Real Cost of Invoicing Software Subscriptions</h2>
          <p className="mb-3">
            Invoice Simple, one of the most popular invoicing apps, charges between $4.99 and $19.99 per month. That is
            $60 to $240 per year. Worse, long-term customers have reported that Invoice Simple tripled their prices
            mid-subscription with no warning and no option to stay on their original plan. The app caps the number of
            invoices per month even on paid plans, and users have reported difficulty canceling accounts with charges
            continuing after cancellation requests.
          </p>
          <p className="mb-3">
            Zoho Invoice markets itself as free, and for very small operations, it is. But the free tier limits you to 500
            invoices per year and 2 users. Exceed either limit and you are forced onto a paid plan. Zoho also requires full
            account registration with email verification before you can create your first invoice, which means handing over
            your business email to yet another marketing funnel.
          </p>
          <p className="mb-3">
            Wave, another popular "free" option, embeds advertisements inside the application and, on the free tier, inside
            your invoices themselves. Imagine sending a client a professional invoice that contains ads for software they
            don't use. Wave's bank integration is limited to the US and Canada, cutting off businesses in Europe, Asia,
            Africa, and South America from one of its key features.
          </p>
          <p>
            Stripe Invoicing requires a developer to set up. There is no visual editor. Everything is API-driven, which
            means if you're a bakery owner, a consultant, or a landscaper, Stripe Invoicing is not an option unless you
            hire a developer. And even then, Stripe charges 0.4% to 0.5% per paid invoice on top of their standard payment
            processing fees.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Handle VAT and Sales Tax in Your Invoices</h2>
          <p className="mb-3">
            Tax compliance is one of the most common concerns for small businesses when invoicing. The rules vary
            dramatically by country, state, and even city. In the European Union, VAT (Value Added Tax) must appear as a
            separate line item on every invoice. The VAT rate depends on the product or service category and the country
            where the customer is located. A German business selling digital services to a French customer applies French
            VAT rates, not German ones.
          </p>
          <p className="mb-3">
            In the United States, sales tax is set at the state and local level. Some states have no sales tax at all
            (Oregon, Montana, Delaware, New Hampshire, Alaska). Others have complex systems where the rate depends on the
            county and city. Many US states exempt services from sales tax but require it on physical goods. If you sell
            both, you may need separate tax lines on your invoices.
          </p>
          <p className="mb-3">
            The practical solution is to use an invoice generator that supports multiple tax lines. TooStamply's invoice
            tool lets you add two independent tax lines with custom names and rates. You can label them VAT at 20%, GST at
            10%, State Tax at 6%, or any combination your jurisdiction requires. The totals are calculated automatically,
            so you never have to do the math yourself.
          </p>
          <p>
            Always include your tax identification number on the invoice. In the EU this is your VAT number. In the US it
            is your EIN or state tax ID. In many countries, an invoice without a tax ID is not legally valid for the
            customer's tax deduction purposes, which gives them a reason to delay payment.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Multi-Currency Invoicing for International Clients</h2>
          <p className="mb-3">
            If you work with international clients, invoicing in their local currency is not just a courtesy — it is a
            competitive advantage. When a client in Germany receives an invoice in USD, they have to mentally convert the
            amount, potentially get hit with unfavorable exchange rates from their bank, and may delay payment simply
            because the amount feels uncertain.
          </p>
          <p className="mb-3">
            Invoice in euros and the client sees a clear, unambiguous amount they can pay immediately. The same principle
            applies worldwide: invoice Japanese clients in JPY, British clients in GBP, Indian clients in INR, and
            Brazilian clients in BRL. TooStamply supports 50 major world currencies with correct symbols and locale-aware
            number formatting.
          </p>
          <p>
            When invoicing in a foreign currency, include a note about your preferred conversion rate or reference date.
            For example: "Amount based on the EUR/USD exchange rate of 1.08 as of March 1, 2025. Payment should reflect the
            invoiced amount in the specified currency." This prevents disputes about exchange rate fluctuations between
            the invoice date and the payment date.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Brand Your Invoices for a Professional Image</h2>
          <p className="mb-3">
            Your invoice is an extension of your brand. A generic, unstyled invoice suggests a generic, unpolished business.
            A branded invoice with your logo, your brand colors, and a clean professional layout reinforces that you run a
            serious operation that deserves to be taken seriously.
          </p>
          <p className="mb-3">
            At minimum, add your business logo. It should be clear and recognizable at a small size since invoices are
            typically viewed as PDFs or printed on paper. Vector logos or high-resolution PNGs with transparent backgrounds
            work best. Avoid logos wider than 200 pixels as they can dominate the invoice header and push important
            information below the fold.
          </p>
          <p className="mb-3">
            Choose a brand color that matches your website and marketing materials. TooStamply lets you set a custom hex
            color that is used as the accent throughout the invoice: in the header, table headers, total line, and
            decorative elements. A consistent brand color across your website, business cards, and invoices creates a
            cohesive professional image.
          </p>
          <p>
            Consider your template choice carefully. A law firm or accounting practice should use the Elegant or Classic
            templates with serif fonts and minimal decoration. A design agency or creative studio can use the Modern or Bold
            templates to showcase personality. A tech startup might prefer the Minimal template with clean lines and ample
            whitespace. The right template isn't about what looks coolest — it's about what matches your client's
            expectations of your industry.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Start Invoicing for Free — No Catch, No Limits</h2>
          <p className="mb-6">
            TooStamply's invoice generator was built specifically for small businesses that are tired of paying for features
            they don't need. There is no subscription, no account required, no invoice limit, no watermark, and no data
            leaves your browser. Pick a template, add your branding, fill in your line items, and download a beautiful PDF
            in seconds. Save your business details and they are automatically pre-filled every time you return. Save your
            regular clients and fill their information with one click. It's everything the paid tools offer, without the
            price tag.
          </p>
          <Link to="/invoice">
            <Button size="lg" className="rounded-full">
              Create your free invoice
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>

        {/* Internal links */}
        <nav className="pt-4 border-t">
          <p className="text-sm font-medium mb-3">More invoice resources</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link to="/invoice" className="text-primary hover:underline">Free Invoice Generator</Link>
            <Link to="/invoice/guide-freelancer" className="text-primary hover:underline">Freelancer Invoice Guide</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
