import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const jsonLdHowTo = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Make an Invoice',
  description: 'Step-by-step guide to creating a professional invoice. Covers what to include, how to number invoices, setting payment terms, adding tax, and downloading a PDF.',
  totalTime: 'PT5M',
  supply: [],
  tool: [{ '@type': 'HowToTool', name: 'TooStamply Free Invoice Generator' }],
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Add your business information', text: 'Include your business name, address, phone, email, and logo. If you have a VAT or tax ID, add it here.' },
    { '@type': 'HowToStep', position: 2, name: 'Add your client\'s information', text: 'Include the client\'s company name, billing address, and contact email. Double-check the billing address — incorrect addresses delay payment.' },
    { '@type': 'HowToStep', position: 3, name: 'Assign an invoice number', text: 'Give every invoice a unique sequential number (e.g. INV-001, INV-002). This is required for accounting and is legally required in many countries.' },
    { '@type': 'HowToStep', position: 4, name: 'Set the invoice date and due date', text: 'The invoice date is when you issue the invoice. The due date is when payment is expected. Common terms are Net 14 (14 days) or Net 30 (30 days).' },
    { '@type': 'HowToStep', position: 5, name: 'Add line items for your products or services', text: 'List each product or service with a description, quantity, unit price, and line total. Be specific — detailed descriptions reduce payment disputes.' },
    { '@type': 'HowToStep', position: 6, name: 'Add tax if applicable', text: 'If you charge VAT, GST, or sales tax, add a tax line with the percentage. Some jurisdictions require tax to be shown as a separate line item.' },
    { '@type': 'HowToStep', position: 7, name: 'Include payment instructions', text: 'Add your bank details (account number, routing/sort code, SWIFT/BIC) or a payment link (PayPal, Stripe). The easier you make it to pay, the faster you get paid.' },
    { '@type': 'HowToStep', position: 8, name: 'Download and send the invoice', text: 'Download a PDF and send it to your client. Keep a copy for your records. Follow up before the due date with a friendly reminder.' },
  ],
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What should be included on an invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'A professional invoice must include: your business name and contact details, the client\'s name and billing address, a unique invoice number, the invoice date, a due date, a description of services or products with quantities and prices, subtotal, any applicable taxes, and the total amount due. Payment instructions (bank details or payment link) should also be included.' },
    },
    {
      '@type': 'Question',
      name: 'How do you number an invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'Use sequential numbering starting from INV-001, INV-002, etc. Never reuse or skip numbers. Some businesses use date-based prefixes like 2025-001. Consistent sequential numbering is required for accounting and tax purposes in most countries.' },
    },
    {
      '@type': 'Question',
      name: 'What payment terms should I use on an invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'Common payment terms are Net 14 (payment due 14 days after invoice date), Net 30 (30 days), and Due on receipt. For new clients, consider requiring 50% upfront. Always include a late payment clause (e.g., 1.5% monthly interest on overdue amounts).' },
    },
    {
      '@type': 'Question',
      name: 'Is it free to make an invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. TooStamply\'s free invoice generator lets you create unlimited professional PDF invoices at no cost. No signup, no watermark, no invoice limits.' },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between an invoice and a receipt?',
      acceptedAnswer: { '@type': 'Answer', text: 'An invoice is a payment request sent before payment is received. A receipt is proof of payment provided after payment has been made. Invoices include a due date; receipts show a payment date.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need to add VAT to my invoice?',
      acceptedAnswer: { '@type': 'Answer', text: 'Whether you need to charge VAT depends on your country, your VAT registration status, and the type of goods or services you provide. In the EU, VAT-registered businesses must charge VAT on most sales and show it as a separate line on the invoice. Consult a local accountant if you are unsure.' },
    },
  ],
};

export default function HowToMakeAnInvoicePage() {
  return (
    <>
      <Helmet>
        <title>How to Make an Invoice — Step-by-Step Guide (Free Template) | TooStamply</title>
        <meta name="description" content="Learn how to make a professional invoice step by step. What to include, how to number invoices, payment terms, tax lines, and how to get paid faster. Free invoice template included." />
        <meta name="keywords" content="how to make an invoice, how to create an invoice, how to write an invoice, invoice guide, invoice tutorial, what to include on an invoice, invoice payment terms, how to invoice a client" />
        <link rel="canonical" href="https://www.toostamply.com/how-to-make-an-invoice" />
        <meta property="og:title" content="How to Make an Invoice — Step-by-Step Guide | TooStamply" />
        <meta property="og:description" content="Learn how to make a professional invoice step by step. Free invoice template included — no signup, no watermark." />
        <meta property="og:url" content="https://www.toostamply.com/how-to-make-an-invoice" />
        <script type="application/ld+json">{JSON.stringify(jsonLdHowTo)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
          How to Make an Invoice — Complete Step-by-Step Guide
        </h1>
        <p className="text-lg text-muted-foreground mb-10">
          Creating a professional invoice is straightforward once you know what to include. This guide covers every
          element of a proper invoice — from business information to payment terms to tax lines — and shows you how
          to create one for free in under 60 seconds.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">What Every Invoice Must Include</h2>
          <p className="mb-3">
            A professional invoice is both a payment request and a legal document. Most countries have specific
            requirements for what must appear on a valid invoice. At minimum, every invoice should contain:
          </p>
          <ul className="space-y-2 mb-4 ml-4">
            {[
              'Your business name, address, phone number, and email',
              'Your tax identification number or VAT number (if applicable)',
              'Your client\'s company name and billing address',
              'A unique invoice number',
              'The invoice date (when issued)',
              'The payment due date',
              'A description of each product or service provided',
              'Quantity and unit price for each line item',
              'Subtotal, tax (if applicable), and total amount due',
              'Payment instructions (bank details, payment link, etc.)',
            ].map((item) => (
              <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            Optional but recommended: a late payment clause, your business registration number, and a note section
            for any special terms or instructions.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Step-by-Step: How to Make an Invoice</h2>
          <ol className="space-y-5">
            {[
              { step: '1', title: 'Add your business information', desc: 'Start with your business name, address, phone, and email. If you have a logo, upload it — it appears in the invoice header. If your business is VAT-registered or has a tax ID, include it here. Many corporate clients cannot process an invoice without a tax ID.' },
              { step: '2', title: 'Add your client\'s details', desc: 'Enter your client\'s official company name (exactly as it appears on their business registration), their billing address, and a contact email. Incorrect company names or addresses are the most common reason invoices get stuck in accounts payable.' },
              { step: '3', title: 'Assign a unique invoice number', desc: 'Every invoice needs a unique number. The simplest system is sequential: INV-001, INV-002, INV-003. You can also use date-based prefixes like 2025-001. Whatever system you choose, never reuse a number. Sequential numbering is required by tax authorities in most countries.' },
              { step: '4', title: 'Set the invoice date and due date', desc: 'The invoice date is today\'s date — the day you issue the invoice. The due date is when the client must pay. Common payment terms are Net 14 (14 days from the invoice date), Net 30 (30 days), or Due on Receipt. For new clients or large amounts, consider Net 14 or requiring a deposit upfront.' },
              { step: '5', title: 'Add line items', desc: 'List each product or service you are charging for. Each line item should have a clear description, quantity, unit price, and the calculated total. Be specific: instead of "Design work" write "Homepage redesign including wireframes, 2 revision rounds, and final asset handoff (March 1–15, 2025)." Specificity reduces disputes.' },
              { step: '6', title: 'Add tax if required', desc: 'If you charge VAT, GST, or sales tax, add a tax line showing the rate and amount. In the EU, VAT must appear as a separate, clearly labeled line on every invoice. In the US, sales tax rules vary by state — some states tax services, others only goods. TooStamply supports two independent tax lines for combined tax scenarios.' },
              { step: '7', title: 'Include payment instructions', desc: 'Clearly state how you want to be paid. Include your bank account number, sort code or routing number, SWIFT/BIC for international transfers, or a payment link (PayPal, Stripe, etc.). The easier it is to pay, the faster you will receive payment. Include a late payment clause: "Invoices not paid within the specified term are subject to a 1.5% monthly late fee."' },
              { step: '8', title: 'Download and send the PDF', desc: 'Download your invoice as a PDF and email it to your client. Keep a copy for your records. Send a brief, friendly reminder 3 days before the due date: "Just a reminder that Invoice #INV-001 is due on [date]. Please let me know if you have any questions." This alone dramatically reduces late payments.' },
            ].map((s) => (
              <li key={s.step} className="flex gap-4 items-start">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">{s.step}</span>
                <div>
                  <p className="font-semibold mb-1">{s.title}</p>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Invoice Payment Terms Explained</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border rounded-lg overflow-hidden">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-3 font-semibold">Term</th>
                  <th className="text-left p-3 font-semibold">Meaning</th>
                  <th className="text-left p-3 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  ['Due on Receipt', 'Payment expected immediately upon receiving invoice', 'Established relationships, small amounts'],
                  ['Net 14', 'Payment due 14 days from invoice date', 'Freelancers, small projects'],
                  ['Net 30', 'Payment due 30 days from invoice date', 'Corporate clients, larger amounts'],
                  ['Net 60', 'Payment due 60 days from invoice date', 'Large enterprises, standard AP cycles'],
                  ['50% Deposit + 50% on Delivery', 'Half upfront, half on project completion', 'New clients, large projects'],
                  ['Milestone Payments', 'Invoice at each project milestone', 'Long-term projects, multiple deliverables'],
                ].map(([term, meaning, best]) => (
                  <tr key={term} className="even:bg-muted/20">
                    <td className="p-3 font-medium">{term}</td>
                    <td className="p-3 text-muted-foreground">{meaning}</td>
                    <td className="p-3 text-muted-foreground">{best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'What should be included on an invoice?', a: 'Your business details, client\'s details, a unique invoice number, invoice date, due date, line items with descriptions and prices, tax lines if applicable, and payment instructions.' },
              { q: 'How do you number an invoice?', a: 'Use sequential numbering: INV-001, INV-002, etc. Never reuse or skip numbers. Date-based prefixes (2025-001) are also common. Sequential numbering is legally required in most countries.' },
              { q: 'What payment terms should I use?', a: 'Net 14 or Net 30 are most common. For new clients, consider 50% deposit upfront. Always include a late payment clause to discourage delayed payment.' },
              { q: 'Do I need to add VAT to my invoice?', a: 'Only if you are VAT-registered. In the EU, VAT-registered businesses must charge VAT and show it separately on every invoice. Consult a local accountant if you are unsure.' },
              { q: 'What is the difference between an invoice and a receipt?', a: 'An invoice is sent before payment to request payment. A receipt is provided after payment as proof of payment.' },
              { q: 'Is it free to make an invoice?', a: 'Yes. TooStamply\'s invoice generator is 100% free with no signup, no watermark, and no invoice limits.' },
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

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">Create Your Invoice Now — Free, No Signup</h2>
          <p className="text-muted-foreground mb-6">
            TooStamply's free invoice generator creates professional PDF invoices in seconds. No account, no watermark,
            no invoice limits. Choose from 12 templates, support 50+ currencies, add tax lines, upload your logo, and
            download a clean PDF ready to send to your client.
          </p>
          <Link to="/invoice">
            <Button size="lg" className="rounded-full">
              Create Free Invoice
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>

        <nav className="pt-4 border-t">
          <p className="text-sm font-medium mb-3">More invoice resources</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link to="/invoice" className="text-primary hover:underline">Free Invoice Generator</Link>
            <Link to="/invoice/guide-freelancer" className="text-primary hover:underline">Freelancer Invoice Guide</Link>
            <Link to="/invoice/guide-small-business" className="text-primary hover:underline">Small Business Invoice Guide</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
