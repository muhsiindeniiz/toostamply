import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function InvoiceGuideFreelancerPage() {
  return (
    <>
      <Helmet>
        <title>How to Invoice as a Freelancer — Free Invoice Template & Guide | TooStamply</title>
        <meta name="description" content="Complete freelancer invoice guide: what to include, payment terms, late fees, and how to follow up. Create your free invoice in seconds — no signup, no watermark." />
        <meta name="keywords" content="freelancer invoice, how to invoice as a freelancer, freelance invoice template, invoice for freelancers, freelance invoice guide, how to make an invoice freelancer" />
        <link rel="canonical" href="https://www.toostamply.com/invoice/guide-freelancer" />
        <meta property="og:title" content="How to Invoice as a Freelancer — Free Template & Guide | TooStamply" />
        <meta property="og:description" content="Complete freelancer invoice guide: what to include, payment terms, late fees, and how to follow up. Free invoice generator — no signup." />
        <meta property="og:url" content="https://www.toostamply.com/invoice/guide-freelancer" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'How to Invoice as a Freelancer — Free Invoice Template & Guide',
          description: 'Complete freelancer invoice guide: what to include, payment terms, late fees, and how to follow up. Create your free invoice in seconds — no signup, no watermark.',
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/invoice/guide-freelancer' },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'How to Create a Professional Freelancer Invoice',
          description: 'Step-by-step guide for freelancers on creating invoices that get paid faster.',
          totalTime: 'PT5M',
          step: [
            { '@type': 'HowToStep', position: 1, name: 'Add your business information', text: 'Enter your legal name, business name, address, email, and phone number. Include your tax ID if applicable.' },
            { '@type': 'HowToStep', position: 2, name: 'Add client details', text: 'Enter your client\'s company name, contact name, billing address, and email.' },
            { '@type': 'HowToStep', position: 3, name: 'Set the invoice number', text: 'Assign a unique, sequential invoice number (e.g. INV-001). Never reuse numbers.' },
            { '@type': 'HowToStep', position: 4, name: 'Add line items', text: 'Describe each service with quantity and rate. Be specific: include date ranges and deliverable names.' },
            { '@type': 'HowToStep', position: 5, name: 'Set payment terms', text: 'Specify the due date (Net 14, Net 30, or a specific date) and include a late payment clause.' },
            { '@type': 'HowToStep', position: 6, name: 'Add payment instructions', text: 'Include your bank details, PayPal link, or other accepted payment methods.' },
            { '@type': 'HowToStep', position: 7, name: 'Download PDF', text: 'Download a clean PDF invoice with no watermarks. Send it to your client immediately.' },
          ],
        })}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          How to Create a Professional Invoice as a Freelancer
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Getting paid on time starts with a clear, professional invoice. Whether you're a designer, developer, writer,
          or consultant, your invoice is often the last impression a client has before deciding to pay. A sloppy or
          confusing invoice leads to delays, back-and-forth emails, and frustration. This guide covers exactly what to
          include, how to structure payment terms, and how to follow up without burning bridges.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">What Every Freelance Invoice Must Include</h2>
          <p className="mb-3">
            A professional invoice is not just a number on a page. It is a legal document that establishes what was
            delivered, when it was delivered, and what the client owes. At minimum, every freelance invoice should contain
            your full business name or legal name, your contact information including email and phone number, and your
            business address. If you have a tax identification number, VAT number, or business registration number, include
            it because many corporate clients require it for their accounting.
          </p>
          <p className="mb-3">
            The client section should include the company name, the name of your primary contact, their email address, and
            their billing address. Getting this right matters because many companies route invoices through accounts payable
            departments, and a missing billing address or incorrect company name can cause your invoice to get stuck in a
            queue for weeks.
          </p>
          <p className="mb-3">
            Every invoice needs a unique invoice number. This is not optional. It is a legal requirement in many
            jurisdictions and a practical necessity for your own bookkeeping. The simplest approach is sequential numbering:
            INV-001, INV-002, INV-003. Some freelancers use date-based prefixes like 2025-001 which makes it easy to see
            when an invoice was issued. Whatever system you use, be consistent.
          </p>
          <p>
            Your line items should be specific and descriptive. Instead of "Design work" write "Homepage redesign including
            wireframes, two rounds of revision, and final handoff (March 1-15, 2025)." The more specific your descriptions,
            the less likely a client is to question what they are paying for.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Set Payment Terms That Protect You</h2>
          <p className="mb-3">
            Payment terms are where many freelancers lose money. The default "Net 30" that most invoice templates suggest
            means the client has 30 days to pay. For a large corporation with a structured accounts payable process, Net 30
            is standard. For a small business client or a new relationship, it is an invitation to forget about your invoice.
          </p>
          <p className="mb-3">
            Consider these payment term strategies based on the situation. For new clients, require 50% upfront before work
            begins and the remaining 50% on delivery. This protects you from scope creep and non-payment. For established
            clients with a track record of on-time payment, Net 14 or Net 30 is reasonable. For large projects exceeding
            your monthly income, break the project into milestones with an invoice at each milestone.
          </p>
          <p className="mb-3">
            Always include a late payment clause. A standard clause reads: "Invoices not paid within the specified term are
            subject to a 1.5% monthly late fee." You may never enforce it, but its presence on the invoice signals that you
            take payment seriously and discourages procrastination.
          </p>
          <p>
            Specify your accepted payment methods clearly. List your bank account details for wire transfer, your PayPal or
            Stripe link for online payment, and any other methods you accept. The easier you make it to pay, the faster
            you will get paid.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Follow Up on Unpaid Invoices Professionally</h2>
          <p className="mb-3">
            The reality of freelancing is that some clients will be late. The key is to follow up systematically without
            damaging the relationship. Send a polite reminder three days before the due date. A simple email: "Just a
            friendly reminder that invoice INV-003 for $2,500 is due on March 15th. Please let me know if you need
            anything from my end to process the payment."
          </p>
          <p className="mb-3">
            If the due date passes without payment, send a follow-up on day one. Keep the tone professional and assume
            positive intent: "I noticed invoice INV-003 was due yesterday. I understand things can get busy. Could you let
            me know the expected payment date?" If the invoice remains unpaid after seven days, escalate to a phone call.
            Email is easy to ignore; a phone call is not.
          </p>
          <p>
            After 30 days overdue, you have the right to be more direct. Reference your contract terms and late payment
            clause. At 60 days, consider pausing any ongoing work until payment is received. Document everything in writing.
            If the amount is significant and the client is unresponsive, consult a lawyer about your options. Prevention is
            always better: the upfront deposit and milestone payment structure described above eliminates most of these
            situations entirely.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Invoice Numbering Best Practices</h2>
          <p className="mb-3">
            Your invoice numbering system should be consistent, sequential, and meaningful. Starting at INV-001 is perfectly
            fine. Some freelancers start at a higher number like INV-100 to appear more established, but this is a personal
            choice with no practical impact.
          </p>
          <p className="mb-3">
            Never reuse an invoice number. If you void an invoice, mark it as void and move on to the next number. Tax
            authorities in many countries require sequential numbering with no gaps, so keep this in mind when voiding.
          </p>
          <p>
            If you work with multiple clients on retainer, consider using client-specific prefixes. For example, ACME-001,
            ACME-002 for one client and BETA-001, BETA-002 for another. This makes it easy to filter and search your
            records when tax season arrives.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Create Your First Invoice Now — Free, No Signup</h2>
          <p className="mb-6">
            Stop overpaying for invoicing software. TooStamply's invoice generator is completely free, requires no account
            or signup, and produces beautiful PDF invoices with your branding, multiple currencies, and full tax support.
            Your data stays in your browser and is never sent to any server. No watermarks, no invoice limits, no hidden
            fees. Just clean, professional invoices that get you paid.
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
            <Link to="/invoice/guide-small-business" className="text-primary hover:underline">Small Business Invoice Guide</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
