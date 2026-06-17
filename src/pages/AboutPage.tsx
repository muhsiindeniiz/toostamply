import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About TooStamply',
  url: 'https://www.toostamply.com/about',
  description: 'TooStamply is a suite of free browser-based tools for developers, designers, and freelancers — built on the principle that useful tools should be free, private, and fast.',
  mainEntity: {
    '@type': 'Organization',
    name: 'TooStamply',
    url: 'https://www.toostamply.com',
    foundingDate: '2024',
    description: 'Free online tools for developers, designers, and freelancers. No signup, no watermarks, no limits.',
    sameAs: [
      'https://www.linkedin.com/company/toostamply',
      'https://twitter.com/toostamply',
      'https://github.com/toostamply',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@toostamply.com',
      contactType: 'customer support',
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About TooStamply — Free Tools for Developers & Designers</title>
        <meta name="description" content="TooStamply is a suite of free browser-based tools — QR code generator, email signature maker, color palette extractor, invoice generator, and CSS gradient editor. Built to be free, private, and fast." />
        <link rel="canonical" href="https://www.toostamply.com/about" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold mb-4">About TooStamply</h1>
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          TooStamply is a suite of free, browser-based tools for developers, designers, and freelancers. We build tools on one principle: useful things should be free, private, and fast.
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">What We Build</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: 'QR Code Generator', desc: 'Create custom QR codes with logo, colors, and shapes. 12 QR types. Download PNG or SVG.', to: '/qr' },
              { name: 'Email Signature Maker', desc: 'Professional HTML email signatures for Gmail, Outlook, and Apple Mail. 6 templates.', to: '/email-signature-generator' },
              { name: 'Color Palette Generator', desc: 'Extract color palettes from images and export to Tailwind, SCSS, or CSS.', to: '/color-palette-generator' },
              { name: 'Invoice Generator', desc: 'PDF invoices with 12 templates, 50+ currencies, and tax calculations.', to: '/invoice-generator' },
              { name: 'CSS Gradient Generator', desc: 'Linear, radial, conic, mesh, and animated gradients with OKLCH support.', to: '/gradient' },
            ].map(({ name, desc, to }) => (
              <Link
                key={name}
                to={to}
                className="block border rounded-xl p-4 hover:border-primary/40 transition-colors"
              >
                <div className="font-semibold mb-1">{name}</div>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Our Principles</h2>
          <ul className="space-y-4">
            {[
              { title: 'Free forever', body: 'Every tool on TooStamply is free with no usage limits, no premium tier, and no credit card required. We believe useful tools should not be paywalled.' },
              { title: 'No signup required', body: 'You should not have to create an account to use a tool. Open TooStamply, use the tool, done. Your email address belongs to you.' },
              { title: 'No watermarks', body: 'When you create something with TooStamply, the output is entirely yours. We never add branding or watermarks to your QR codes, signatures, invoices, or exports.' },
              { title: 'Privacy by design', body: 'All tools run entirely in your browser. Nothing you type — passwords, names, invoice amounts — is sent to our servers. Your data stays on your device.' },
            ].map(({ title, body }) => (
              <li key={title} className="flex gap-3">
                <span className="text-primary mt-0.5 text-lg shrink-0">✓</span>
                <div>
                  <div className="font-semibold text-sm mb-0.5">{title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            Have a question, bug report, or feature request? Email us at{' '}
            <a href="mailto:hello@toostamply.com" className="text-primary underline">
              hello@toostamply.com
            </a>
            . We read every message.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Privacy</h2>
          <p className="text-muted-foreground">
            Read our{' '}
            <Link to="/privacy" className="text-primary underline">Privacy Policy</Link>
            {' '}to understand exactly what data we collect (very little) and how we handle it.
          </p>
        </section>
      </div>
    </>
  );
}
