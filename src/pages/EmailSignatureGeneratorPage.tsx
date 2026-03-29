import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TooStamply Email Signature Generator',
    description: seoData.emailSignatureGenerator.description,
    url: seoData.emailSignatureGenerator.canonical,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      '6 professional email signature templates',
      'Custom colors and fonts',
      'Social media icons',
      'One-click copy for Gmail, Outlook, and Apple Mail',
      'No signup required',
      'No watermark',
      'Free forever',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is an email signature generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An email signature generator is an online tool that lets you create professional HTML email signatures without coding. You fill in your details, choose a template, customize colors and fonts, and the tool generates ready-to-paste HTML that works in Gmail, Outlook, and Apple Mail.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the best free email signature generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'TooStamply is one of the best free email signature generators because it requires no signup, adds no watermark, offers 6 professional templates, and generates both Gmail-optimized and Outlook-optimized HTML automatically.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I use the email signature generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Enter your name, job title, company, and contact details. Choose one of 6 templates. Pick your brand color and font. Add social media profile URLs. Then click "Copy for Gmail" or "Copy for Outlook" to paste directly into your email client.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does this email signature generator work with Gmail?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Click "Copy for Gmail" to copy a rich-text version that pastes directly into Gmail\'s signature editor with full formatting preserved.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does this email signature generator work with Outlook?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Click "Copy for Outlook" to get an Outlook-specific version with MSO conditional comments and styles that ensure correct rendering across all Outlook desktop and web versions.',
        },
      },
    ],
  },
];

export default function EmailSignatureGeneratorPage() {
  return (
    <>
      <Helmet>
        <title>{seoData.emailSignatureGenerator.title}</title>
        <meta name="description" content={seoData.emailSignatureGenerator.description} />
        <meta name="keywords" content={seoData.emailSignatureGenerator.keywords} />
        <link rel="canonical" href={seoData.emailSignatureGenerator.canonical} />
        <meta property="og:title" content={seoData.emailSignatureGenerator.ogTitle} />
        <meta property="og:description" content={seoData.emailSignatureGenerator.ogDescription} />
        <meta property="og:url" content={seoData.emailSignatureGenerator.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Email Signature Generator
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Create a professional email signature in 60 seconds. Free, no signup, no watermark.
            Works with Gmail, Outlook, and Apple Mail.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create Your Free Email Signature &rarr;
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">No signup required &middot; No watermark &middot; Free forever</p>
        </div>

        {/* Template previews */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2 text-center">6 Professional Email Signature Templates</h2>
          <p className="text-center text-muted-foreground mb-8">
            Every template is fully customizable — change colors, fonts, and social icons to match your brand.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Horizon', desc: 'Modern minimal with vertical accent bar. Clean and contemporary.' },
              { name: 'Pillar', desc: 'Classic professional with clean dividers. Timeless and corporate.' },
              { name: 'Summit', desc: 'Bold executive with a color header block. Authoritative and strong.' },
              { name: 'Studio', desc: 'Creative split with accent sidebar. Perfect for designers and creatives.' },
              { name: 'Thread', desc: 'Ultra minimal single-column. Simple, elegant, distraction-free.' },
              { name: 'Prism', desc: 'Rounded card with structured layout. Modern and approachable.' },
            ].map(({ name, desc }) => (
              <Link
                key={name}
                to={`/signatures?template=${['Horizon','Pillar','Summit','Studio','Thread','Prism'].indexOf(name) + 1}`}
                className="group rounded-xl border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="font-semibold mb-1 group-hover:text-primary transition-colors">{name}</div>
                <p className="text-sm text-muted-foreground">{desc}</p>
                <span className="mt-3 inline-block text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">Use this template &rarr;</span>
              </Link>
            ))}
          </div>
        </section>

        {/* How to use */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">How to Use the Email Signature Generator</h2>
          <ol className="space-y-5">
            {[
              { step: '1', title: 'Enter your details', body: 'Fill in your full name, job title, company, email, phone, and website. All fields are optional — include only what you want to appear in your signature.' },
              { step: '2', title: 'Choose a template', body: 'Select from 6 professional email signature templates. Click "Templates" to preview all designs side-by-side before choosing.' },
              { step: '3', title: 'Customize colors and fonts', body: 'Set your brand accent color using the color picker. Choose from 11 fonts including Inter, Roboto, Montserrat, Georgia, and Playfair Display.' },
              { step: '4', title: 'Add social media icons', body: 'Toggle on LinkedIn, Twitter/X, GitHub, Instagram, YouTube, Facebook, TikTok, Dribbble, Behance, or Medium. Enter your profile URL for each.' },
              { step: '5', title: 'Copy and paste into your email client', body: 'Click "Copy for Gmail" and paste into Gmail Settings → Signature. Click "Copy for Outlook" for Outlook desktop or web. Or click "Copy HTML" for the raw code.' },
            ].map(({ step, title, body }) => (
              <li key={step} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">{step}</span>
                <div>
                  <div className="font-semibold mb-0.5">{title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Email client guides */}
        <section className="mb-16 rounded-xl border bg-card p-8">
          <h2 className="text-xl font-bold mb-4">Installation Guides</h2>
          <p className="text-muted-foreground mb-6 text-sm">Step-by-step instructions for adding your generated signature to each email client:</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <Link to="/how-to-add-to-gmail" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Gmail Signature Guide</span>
              <span className="text-xs text-muted-foreground">3-step setup for Gmail web</span>
            </Link>
            <Link to="/how-to-add-to-outlook" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Outlook Signature Guide</span>
              <span className="text-xs text-muted-foreground">Desktop, web & mobile</span>
            </Link>
            <Link to="/how-to-add-to-apple-mail" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Apple Mail Guide</span>
              <span className="text-xs text-muted-foreground">macOS HTML signature setup</span>
            </Link>
          </div>
        </section>

        {/* Why section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Why Use TooStamply as Your Email Signature Generator?</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { title: 'Truly free, no signup', body: 'No account, no credit card, no email required. Open the tool and start designing immediately.' },
              { title: 'No watermarks ever', body: 'Unlike many signature tools, TooStamply never adds branding to your signature. It is 100% yours.' },
              { title: 'Email-client compatible HTML', body: 'Signatures use table-based inline-styled HTML — the industry standard that renders correctly in Gmail, Outlook, Apple Mail, Yahoo Mail, and more.' },
              { title: 'Outlook-specific optimization', body: 'The "Copy for Outlook" button generates MSO conditional styles that fix Outlook\'s rendering quirks without affecting other clients.' },
              { title: 'Works in the browser', body: 'No installation, no extension, no app download. The entire generator runs locally in your browser — your data never leaves your device.' },
              { title: 'Instant live preview', body: 'See exactly how your signature will look in a realistic email client frame as you type. What you see is what you get.' },
            ].map(({ title, body }) => (
              <div key={title} className="flex gap-3">
                <span className="text-primary mt-0.5 text-lg flex-shrink-0">✓</span>
                <div>
                  <div className="font-semibold text-sm mb-0.5">{title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Email Signature Generator — FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: 'What is an email signature generator?',
                a: 'An email signature generator is an online tool that lets you create professional HTML email signatures without writing any code. You fill in your details, pick a design, and the tool generates HTML that works in Gmail, Outlook, and Apple Mail.',
              },
              {
                q: 'What is the best free email signature generator?',
                a: 'TooStamply is one of the top free email signature generators because it requires no signup, adds no watermark, offers 6 professional templates, custom colors and fonts, and generates both Gmail-optimized and Outlook-optimized HTML automatically.',
              },
              {
                q: 'How do I create an email signature for Gmail?',
                a: 'Use TooStamply to build your signature, click "Copy for Gmail", open Gmail Settings → See all settings → Signature, create a new signature, and paste. See our full Gmail signature guide for step-by-step screenshots.',
              },
              {
                q: 'How do I create an email signature for Outlook?',
                a: 'Use TooStamply to build your signature, click "Copy for Outlook", then open Outlook → File → Options → Mail → Signatures. Create a new signature and paste. The Outlook-optimized copy ensures correct rendering even in desktop Outlook.',
              },
              {
                q: 'Can I use the email signature generator on mobile?',
                a: 'Yes. The TooStamply signature generator is fully responsive and works on phones and tablets. You can create your signature on mobile and then copy it to your email app.',
              },
              {
                q: 'What is the ideal email signature size?',
                a: 'A professional email signature should be no wider than 600px and no taller than 150–200px. Keep the file size under 10KB for fast loading. All TooStamply templates follow these best practices by default.',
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
          <h2 className="text-2xl font-bold mb-3">Create Your Email Signature Now</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Join thousands of professionals using TooStamply to create polished email signatures.
            Free, instant, no signup required.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open the Free Email Signature Generator &rarr;
          </Link>
        </section>
      </div>
    </>
  );
}
