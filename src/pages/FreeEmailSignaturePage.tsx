import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply — Free Email Signature Generator',
  description: seoData.freeEmailSignature.description,
  url: seoData.freeEmailSignature.canonical,
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Are the free email signature templates really free?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. All 14 templates are completely free. There is no premium tier, no upgrade required, and no hidden cost. You get the same full-featured experience regardless of which template you use.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need to create an account for a free email signature?',
      acceptedAnswer: { '@type': 'Answer', text: 'No. TooStamply requires no account, no email address, and no signup of any kind. Open the tool and start building your signature immediately.' },
    },
    {
      '@type': 'Question',
      name: 'Will there be a watermark on my free email signature?',
      acceptedAnswer: { '@type': 'Answer', text: 'No. TooStamply never adds any watermark, logo, or branding to your email signatures. The HTML you copy contains only your information.' },
    },
    {
      '@type': 'Question',
      name: 'Can I create multiple free email signatures?',
      acceptedAnswer: { '@type': 'Answer', text: "Yes. There are no limits. You can create different signatures for different email accounts, roles, or campaigns. Each signature is saved in your browser's local storage independently." },
    },
    {
      '@type': 'Question',
      name: 'What is the best free email signature template?',
      acceptedAnswer: { '@type': 'Answer', text: 'It depends on your industry and personal style. For corporate and business use, Pillar and Summit work well. For creative professionals, Studio and Prism stand out. For a clean, minimal look, Horizon and Thread are excellent choices.' },
    },
    {
      '@type': 'Question',
      name: 'Can I use a free email signature on my iPhone or Android?',
      acceptedAnswer: { '@type': 'Answer', text: 'You can create your signature on any device including mobile. However, HTML signatures on mobile apps (Gmail app, Outlook app) work differently — you typically need to set them up on desktop first and they sync to mobile automatically.' },
    },
  ],
};

export default function FreeEmailSignaturePage() {
  return (
    <>
      <Helmet>
        <title>{seoData.freeEmailSignature.title}</title>
        <meta name="description" content={seoData.freeEmailSignature.description} />
        <meta name="keywords" content={seoData.freeEmailSignature.keywords} />
        <link rel="canonical" href={seoData.freeEmailSignature.canonical} />
        <meta property="og:title" content={seoData.freeEmailSignature.ogTitle} />
        <meta property="og:description" content={seoData.freeEmailSignature.ogDescription} />
        <meta property="og:url" content={seoData.freeEmailSignature.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Free Email Signature
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Create a beautiful, professional email signature completely free. No signup, no
            watermark, no limits. Works with Gmail, Outlook, and Apple Mail.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create Your Free Email Signature &rarr;
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            No account needed &middot; No watermark &middot; Unlimited use
          </p>
        </div>

        {/* What makes it free */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">What Does "Free Email Signature" Actually Mean?</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Many tools advertise "free" email signatures but hide limitations behind paywalls: watermarks
            on the free plan, a limit of one signature, forced branding, or a required account. TooStamply
            is different. Every feature is free, always.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 mt-6">
            {[
              { label: 'No watermark', detail: 'Your signature contains only your information — no "Made with TooStamply" or any other branding.' },
              { label: 'No signup or account', detail: 'Open the tool and start building immediately. No email, no password, no verification.' },
              { label: 'No usage limits', detail: 'Create as many signatures as you need, for as many email accounts as you have.' },
              { label: 'No expiry', detail: 'Your signatures never expire. There is no free trial, no subscription, and no credit card.' },
              { label: 'No email required', detail: 'We do not collect your email address or any personal information.' },
              { label: 'No ads in your signature', detail: 'The signatures you create are clean HTML with no tracking pixels or injected advertisement links.' },
            ].map(({ label, detail }) => (
              <div key={label} className="flex gap-3 rounded-lg border bg-card p-4">
                <span className="text-green-500 font-bold text-lg flex-shrink-0">✓</span>
                <div>
                  <div className="font-semibold text-sm mb-0.5">{label}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Free Email Signature Features</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { title: '14 Free Templates', body: 'Horizon, Pillar, Summit, Studio, Thread, Prism, Badge, Meridian, Beacon, Inline, Axis, Regent, Halo, and Duo — table-based designs tested for Gmail, Outlook, and Apple Mail.' },
              { title: 'Custom Colors', body: 'Use the color picker to set any HEX color as your brand accent. 8 preset swatches included for quick selection.' },
              { title: '11 Font Choices', body: 'Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Nunito, Raleway, Georgia, Merriweather, and Playfair Display.' },
              { title: '10 Social Media Icons', body: 'LinkedIn, Twitter/X, GitHub, Instagram, YouTube, Facebook, TikTok, Dribbble, Behance, and Medium.' },
              { title: 'Gmail & Outlook Ready', body: 'One-click copy optimized for each email client. The Outlook version includes MSO styles for desktop compatibility.' },
              { title: 'HTML Export', body: 'Copy the raw HTML to use in Apple Mail, Thunderbird, or any other email client that supports HTML signatures.' },
            ].map(({ title, body }) => (
              <div key={title} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Free Email Signature vs Paid Tools</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 pr-4 font-semibold">Feature</th>
                  <th className="py-3 px-4 font-semibold text-primary">TooStamply (Free)</th>
                  <th className="py-3 pl-4 font-semibold text-muted-foreground">Typical Paid Tools</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  ['Watermark-free', '✓', '✗ on free plan'],
                  ['No signup required', '✓', '✗'],
                  ['Unlimited signatures', '✓', 'Limited on free plan'],
                  ['Gmail-optimized copy', '✓', '✓'],
                  ['Outlook-optimized copy', '✓', 'Paid only'],
                  ['Custom brand colors', '✓', 'Paid only'],
                  ['Social media icons', '✓ (10 platforms)', 'Limited on free plan'],
                  ['HTML export', '✓', 'Paid only'],
                  ['Price', 'Free forever', '$5–$15/month'],
                ].map(([feature, us, them]) => (
                  <tr key={feature}>
                    <td className="py-3 pr-4 text-muted-foreground">{feature}</td>
                    <td className="py-3 px-4 text-center font-medium text-green-600">{us}</td>
                    <td className="py-3 pl-4 text-center text-muted-foreground">{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Guide links */}
        <section className="mb-14 rounded-xl border bg-card p-8">
          <h2 className="text-xl font-bold mb-4">How to Add Your Free Email Signature</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Link to="/how-to-add-to-gmail" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Gmail Guide</span>
              <span className="text-xs text-muted-foreground">Paste directly into Gmail Settings</span>
            </Link>
            <Link to="/how-to-add-to-outlook" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Outlook Guide</span>
              <span className="text-xs text-muted-foreground">Works on desktop, web & mobile</span>
            </Link>
            <Link to="/how-to-add-to-apple-mail" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Apple Mail Guide</span>
              <span className="text-xs text-muted-foreground">HTML installation on macOS</span>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-8">Free Email Signature — FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: 'Are the free email signature templates really free?',
                a: 'Yes. All 14 templates are completely free. There is no premium tier, no upgrade required, and no hidden cost. You get the same full-featured experience regardless of whether you use one template or all six.',
              },
              {
                q: 'Do I need to create an account for a free email signature?',
                a: 'No. TooStamply requires no account, no email address, and no signup of any kind. Open the tool and start building your signature immediately.',
              },
              {
                q: 'Will there be a watermark on my free email signature?',
                a: 'No. TooStamply never adds any watermark, logo, or branding to your email signatures. The HTML you copy contains only your information.',
              },
              {
                q: 'Can I create multiple free email signatures?',
                a: 'Yes. There are no limits. You can create different signatures for different email accounts, roles, or campaigns. Each signature is saved in your browser\'s local storage independently.',
              },
              {
                q: 'What is the best free email signature template?',
                a: 'It depends on your industry and personal style. For corporate and business use, Pillar and Summit work well. For creative professionals, Studio and Prism stand out. For a clean, minimal look, Horizon and Thread are excellent choices.',
              },
              {
                q: 'Can I use a free email signature on my iPhone or Android?',
                a: 'You can create your signature on any device including mobile. However, HTML signatures on mobile apps (Gmail app, Outlook app) work differently — you typically need to set them up on desktop first and they sync to mobile automatically.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-b pb-6 last:border-0">
                <h3 className="font-semibold mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-xl bg-muted/50 p-10 text-center">
          <h2 className="text-2xl font-bold mb-3">Get Your Free Email Signature</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            No signup. No watermark. No limits. Start designing your professional email signature right now.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create Free Email Signature &rarr;
          </Link>
        </section>
      </div>
    </>
  );
}
