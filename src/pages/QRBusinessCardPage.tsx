import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Contact, QrCode, CreditCard, Smartphone, CheckCircle, Palette } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { HreflangTags } from '@/components/layout/HreflangTags';

const faqItems = [
  { q: 'How do I put a QR code on a business card?', a: 'Generate a vCard QR code with your contact details, then download it as a PNG or SVG. Add the QR code image to your business card in your design tool (Canva, Illustrator, Word, etc.) before sending to print. Place it in a corner or on the back of the card.' },
  { q: 'What is the best QR code for business cards?', a: 'A vCard QR code is the best choice for business cards. When scanned, it automatically offers to save all your contact details — name, phone, email, company, title, and website — directly to the recipient\'s phone contacts with one tap.' },
  { q: 'What size should a QR code be on a business card?', a: 'At least 2 × 2 cm (0.8 × 0.8 inches) for reliable scanning. For standard business cards (85 × 55 mm), a 2.5 × 2.5 cm QR code is ideal. Use SVG export for infinite scaling without quality loss.' },
  { q: 'Do QR codes on business cards expire?', a: 'No. Static QR codes (like those generated here) never expire. The contact data is encoded directly in the pattern — there is no redirect server or subscription that could shut down.' },
  { q: 'Can I add a logo to my business card QR code?', a: 'Yes. The TooStamply QR generator supports logo upload at no cost. Upload your company logo as a PNG or SVG. The generator automatically uses high error correction to ensure the QR code remains scannable with the logo in the center.' },
  { q: 'What information can I encode in a business card QR code?', a: 'A vCard QR code can encode: full name, phone number(s), email address, company name, job title, website URL, physical address, and a note. When scanned, all these details are offered as a contact card to save.' },
];

const designTips = [
  { icon: Palette, title: 'Match your brand colors', desc: 'Change the QR dot color to match your brand. Keep sufficient contrast with the background for reliable scanning.' },
  { icon: QrCode, title: 'Add your logo', desc: 'Upload your company logo to appear in the center of the QR code. Use the logo upload feature in the generator — it\'s free.' },
  { icon: CreditCard, title: 'Size it correctly', desc: 'Print at minimum 2.5 × 2.5 cm. Use SVG export for sharpness at any size. Avoid placing it too close to the card edge.' },
  { icon: CheckCircle, title: 'Test before printing', desc: 'Always scan your QR code with multiple phones before sending to print. Test on both iPhone and Android.' },
];

export default function QRBusinessCardPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'QR Code Business Card Generator — TooStamply',
    url: 'https://www.toostamply.com/qr-code-business-card',
    applicationCategory: 'UtilityApplication',
    description: 'Free QR code business card generator. Create a vCard QR code for your business card. Custom logo, colors & design. No signup, no watermark.',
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
    name: 'How to Put a QR Code on Your Business Card',
    description: 'Create a vCard QR code for your business card in minutes.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Open the QR Generator', text: 'Go to TooStamply QR Code Generator and select the vCard tab.' },
      { '@type': 'HowToStep', position: 2, name: 'Enter your contact details', text: 'Fill in your name, phone, email, company, title, and website.' },
      { '@type': 'HowToStep', position: 3, name: 'Customize the design', text: 'Add your logo, match brand colors, and choose a frame style.' },
      { '@type': 'HowToStep', position: 4, name: 'Download and add to card', text: 'Download as PNG or SVG and insert into your business card design before printing.' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>QR Code Business Card Generator Free — vCard QR for Business Cards | TooStamply</title>
        <meta
          name="description"
          content="Free QR code business card generator. Create a vCard QR code for your business card — save all your contact details with one scan. Custom logo & colors. No signup."
        />
        <meta
          name="keywords"
          content="qr code business card, qr code business card generator, vcard qr code, qr code for business card, business card qr code generator free"
        />
        <link rel="canonical" href="https://www.toostamply.com/qr-code-business-card" />
        <meta property="og:title" content="QR Code Business Card Generator — Free vCard QR | TooStamply" />
        <meta property="og:description" content="Create a vCard QR code for your business card. One scan saves all your contact details. Free, custom design." />
        <meta property="og:url" content="https://www.toostamply.com/qr-code-business-card" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(howToJsonLd)}</script>
      </Helmet>
      <HreflangTags path="/qr-code-business-card" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        <Breadcrumb items={[
          { label: 'QR Code Generator', href: '/qr' },
          { label: 'QR Code Business Card', href: '/qr-code-business-card' },
        ]} />

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Contact className="h-4 w-4" />
            Free Business Card QR Generator
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            QR Code Business Card Generator
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
            Create a vCard QR code for your business card. When someone scans it, all your contact details
            save directly to their phone in one tap. Free, custom design, no signup.
          </p>
        </div>

        {/* CTA */}
        <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 mb-12 text-center">
          <h2 className="text-xl font-bold mb-2">Create Your Business Card QR Code</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-lg mx-auto">
            Open the QR generator and select the <strong>vCard tab</strong>. Enter your name, phone, email, company and title.
            Add your logo and brand colors, then download as PNG or SVG for print.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/qr?type=vcard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Contact className="h-4 w-4" />
              Generate vCard QR Code
            </Link>
            <Link
              to="/qr"
              className="inline-flex items-center justify-center gap-2 rounded-full border px-8 py-3 text-sm font-medium hover:bg-muted transition-colors"
            >
              <QrCode className="h-4 w-4" />
              All QR types
            </Link>
          </div>
        </div>

        {/* Why vCard QR */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-2">Why Add a QR Code to Your Business Card?</h2>
          <p className="text-muted-foreground text-sm mb-6">A QR code transforms a paper business card into an interactive digital contact.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: Smartphone, title: 'Instant contact saving', desc: 'One scan saves your name, phone, email, and company to their contacts — no manual typing required.' },
              { icon: Contact, title: 'Never lose a contact', desc: 'Even if someone loses your physical card, anyone who scanned it already has your details saved on their phone.' },
              { icon: CheckCircle, title: 'Always up to date', desc: 'Regenerate a new QR code with updated details whenever you need. Static QR codes never expire.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border p-5 text-center">
                <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-2">How to Put a QR Code on Your Business Card</h2>
          <p className="text-muted-foreground text-sm mb-6">Takes about 2 minutes.</p>
          <ol className="space-y-4">
            {[
              { n: '1', title: 'Open the QR Code Generator and select vCard', desc: 'Click the button above to go directly to the vCard tab in TooStamply\'s QR generator.' },
              { n: '2', title: 'Enter your contact details', desc: 'Fill in name, phone, email, company, job title, and website. All fields are optional — use what\'s relevant.' },
              { n: '3', title: 'Customize the design', desc: 'Upload your logo, change the QR dot color to match your brand, select a frame style. Preview updates in real time.' },
              { n: '4', title: 'Download PNG or SVG', desc: 'Download at 2048px for high-resolution printing, or SVG for vector printing at any size.' },
              { n: '5', title: 'Add to your business card design', desc: 'Insert the QR code image into your design (Canva, Illustrator, Word, etc.) and place it on the back or corner of the card.' },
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

        {/* Design tips */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6">Business Card QR Code Design Tips</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {designTips.map((tip) => (
              <div key={tip.title} className="rounded-xl border p-5 flex gap-4">
                <div className="rounded-lg bg-primary/10 p-2.5 h-fit shrink-0">
                  <tip.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold mb-1">{tip.title}</p>
                  <p className="text-sm text-muted-foreground">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-4">vCard QR vs URL QR for Business Cards</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Feature</th>
                  <th className="text-left px-4 py-3 font-semibold">vCard QR</th>
                  <th className="text-left px-4 py-3 font-semibold">URL QR</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feat: 'Saves contact to phone', vcard: '✅ Yes — one tap', url: '❌ Opens website only' },
                  { feat: 'Works offline', vcard: '✅ Always', url: '⚠️ Requires internet' },
                  { feat: 'Can update details later', vcard: '❌ Regenerate needed', url: '✅ Update website' },
                  { feat: 'Requires account/server', vcard: '❌ Fully static', url: '❌ Fully static' },
                  { feat: 'Best for', vcard: 'Networking, saving contacts', url: 'Portfolio, booking page' },
                ].map((row) => (
                  <tr key={row.feat} className="border-t">
                    <td className="px-4 py-3 font-medium">{row.feat}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.vcard}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.url}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Print-ready checklist */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-4">Before You Print — QR Code Checklist</h2>
          <div className="rounded-xl border bg-card p-6">
            <ul className="space-y-3">
              {[
                { done: true,  text: 'QR code is at least 2.5 × 2.5 cm (1 × 1 inch) on the printed card' },
                { done: true,  text: 'Downloaded as SVG for sharp printing at any size' },
                { done: true,  text: 'Tested with iPhone Camera app (iOS 11+)' },
                { done: true,  text: 'Tested with Android Camera / Google Lens' },
                { done: true,  text: 'High contrast between QR dots and background (dark on light or light on dark)' },
                { done: false, text: 'Quiet zone (white border) is at least 4 modules wide around the QR code' },
                { done: false, text: 'Not placed too close to card edges or fold lines' },
                { done: false, text: 'All vCard fields verified: name, phone, email, website, company, title' },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-sm">
                  <span className={`mt-0.5 shrink-0 text-base ${item.done ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {item.done ? '✓' : '○'}
                  </span>
                  <span className={item.done ? 'text-foreground' : 'text-muted-foreground'}>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visiting card note */}
        <section className="mb-16 rounded-xl bg-muted/40 border p-6">
          <h2 className="text-lg font-semibold mb-2">Name Card QR Code / Visiting Card QR Code</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A <strong className="text-foreground">name card QR code</strong> (also called a <strong className="text-foreground">visiting card QR code</strong>) is exactly the same as a business card QR code.
            All three terms refer to a vCard QR code — the standard format for sharing contact details via QR scan.
            The TooStamply generator creates all three: print it on a business card, name card, or visiting card and it works identically.
          </p>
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
              { to: '/qr', label: 'QR Code Generator', desc: 'Create any type of QR code with logo & custom design' },
              { to: '/blog/qr-code-for-business-card-free', label: 'QR Code for Business Card — Guide', desc: 'Complete guide to business card QR codes' },
              { to: '/blog/vcard-qr-code-generator-free', label: 'vCard QR Code Guide', desc: 'How to create and use vCard QR codes' },
              { to: '/bulk-qr-code-generator', label: 'Bulk QR Code Generator', desc: 'Generate hundreds of QR codes at once' },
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
