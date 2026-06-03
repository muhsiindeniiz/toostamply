import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Pen,
  QrCode,
  Palette,
  FileText,
  Blend,
  Zap,
  UserX,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { seoData } from '@/lib/seoData';

const tools = [
  {
    icon: Pen,
    name: 'Email Signature Generator',
    description: 'Professional HTML email signatures in 60 seconds',
    features: [
      '6 stunning templates',
      'Works with Gmail, Outlook & Apple Mail',
      'Live preview & one-click copy',
    ],
    link: '/signatures',
    cta: 'Create Signature',
    badge: 'Popular',
  },
  {
    icon: QrCode,
    name: 'QR Code Generator',
    description: 'Custom QR codes with your logo, brand colors & frames',
    features: [
      '12 QR types — URL, WiFi, vCard, WhatsApp & more',
      '10 shape presets, 12 frame styles',
      'PNG & SVG export, batch generation',
    ],
    link: '/qr',
    cta: 'Create QR Code',
    badge: 'New',
  },
  {
    icon: Palette,
    name: 'Color Palette Generator',
    description: 'Extract beautiful color palettes from any image',
    features: [
      'Export to Tailwind, SCSS, Bootstrap & more',
      'WCAG contrast checker',
      'Live UI mockup preview',
    ],
    link: '/palette',
    cta: 'Extract Colors',
    badge: 'Free',
  },
  {
    icon: FileText,
    name: 'Invoice Generator',
    description: 'Create professional PDF invoices in seconds',
    features: [
      '12 beautiful templates',
      'Multi-currency & tax support',
      'Instant PDF download',
    ],
    link: '/invoice',
    cta: 'Create Invoice',
    badge: 'New',
  },
  {
    icon: Blend,
    name: 'CSS Gradient Generator',
    description: 'Linear, radial, conic, mesh & animated gradients',
    features: [
      'Visual editor with live preview',
      'Copy CSS with one click',
      '150+ curated gradient presets',
    ],
    link: '/gradient',
    cta: 'Create Gradient',
    badge: 'New',
  },
] as const;

const whyItems = [
  {
    icon: Zap,
    title: '100% Free',
    description:
      'No hidden paywalls, no premium tier, no watermarks. Every feature is free forever.',
  },
  {
    icon: UserX,
    title: 'No Signup',
    description:
      'No account needed, no email required. Just open the tool and start creating.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    description:
      'Everything runs in your browser. We never upload or store your data.',
  },
] as const;

const BASE = 'https://www.toostamply.com';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BASE}/#organization`,
      name: 'TooStamply',
      url: BASE,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE}/logo.png`,
        width: 512,
        height: 512,
      },
      description: 'Free online tools for developers, designers, and freelancers. QR code generator, email signature generator, color palette generator, invoice generator, and CSS gradient generator. No signup required.',
      email: 'mnknsro413@gmail.com',
      sameAs: [
        'https://www.linkedin.com/company/toostamply',
        'https://x.com/toostamply',
        'https://github.com/toostamply',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'mnknsro413@gmail.com',
        availableLanguage: 'English',
      },
      knowsAbout: [
        'QR Code Generation',
        'Email Signature Design',
        'Color Palette Generation',
        'Invoice Generation',
        'CSS Gradient Design',
        'Web Development Tools',
        'Design Tools',
      ],
      founder: {
        '@type': 'Person',
        '@id': `${BASE}/#founder`,
        name: 'TooStamply Team',
        url: BASE,
        worksFor: { '@id': `${BASE}/#organization` },
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE}/#website`,
      name: 'TooStamply',
      alternateName: 'TooStamply — Free Tools for Developers & Designers',
      url: BASE,
      description: seoData.home.description,
      publisher: { '@id': `${BASE}/#organization` },
      author: { '@id': `${BASE}/#organization` },
      inLanguage: 'en-US',
      datePublished: '2024-01-01',
      dateModified: '2026-06-01',
    },
    {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Email Signature Generator',
          url: `${BASE}/signatures`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'QR Code Generator',
          url: `${BASE}/qr`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Color Palette Generator',
          url: `${BASE}/palette`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Invoice Generator',
          url: `${BASE}/invoice`,
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'CSS Gradient Generator',
          url: `${BASE}/gradient`,
        },
      ],
    },
  ],
};

export default function LandingPage() {
  return (
    <>
      <Helmet>
        <title>{seoData.home.title}</title>
        <meta name="description" content={seoData.home.description} />
        <link rel="canonical" href={seoData.home.canonical} />
        <meta property="og:title" content={seoData.home.ogTitle} />
        <meta property="og:description" content={seoData.home.ogDescription} />
        <meta property="og:url" content={seoData.home.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${BASE}/toostamply-og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.home.ogTitle} />
        <meta name="twitter:description" content={seoData.home.ogDescription} />
        <meta name="twitter:image" content={`${BASE}/toostamply-og.png`} />
        <meta name="author" content="TooStamply" />
        <meta name="publisher" content="TooStamply" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--muted))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_70%,transparent_100%)]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-muted/60 px-4 py-1.5 text-xs font-medium text-muted-foreground mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            5 free tools — no signup, no limits
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Free Tools for Developers
            <br />
            <span className="text-muted-foreground">&amp; Designers</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Email signatures, QR codes, color palettes, invoices, CSS gradients
            — all running in your browser. No accounts, no paywalls, no data
            uploaded.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              { to: '/signatures', label: 'Email Signatures', icon: Pen, primary: true },
              { to: '/qr', label: 'QR Codes', icon: QrCode, primary: false },
              { to: '/palette', label: 'Color Palette', icon: Palette, primary: false },
              { to: '/invoice', label: 'Invoices', icon: FileText, primary: false },
              { to: '/gradient', label: 'Gradients', icon: Blend, primary: false },
            ].map(({ to, label, icon: Icon, primary }) => (
              <Link
                key={to}
                to={to}
                className={`group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium shadow-sm border transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  primary
                    ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90'
                    : 'bg-card text-foreground border-border hover:border-primary/40 hover:bg-muted/60'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
                <ArrowRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground">5</span>
              Free Tools
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground">0</span>
              Signups Required
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground">100%</span>
              Client-Side
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl">
          Everything You Need
        </h2>
        <p className="mt-3 text-center text-muted-foreground max-w-xl mx-auto">
          Professional-grade tools comparable to paid services like HubSpot Signature Generator, Canva, and DocuSign — which typically charge $10–60/month — completely free, forever on TooStamply.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              to={tool.link}
              className="group relative rounded-xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/30"
            >
              <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                {tool.badge}
              </span>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <tool.icon className="h-5 w-5 text-primary" />
              </div>

              <h3 className="text-lg font-semibold">{tool.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {tool.description}
              </p>

              <ul className="mt-4 space-y-1.5">
                {tool.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
                {tool.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why TooStamply */}
      <section className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl">
            Why TooStamply?
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {whyItems.map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl">
          Free Online Tools for Designers, Developers &amp; Freelancers
        </h2>
        <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
          Every tool runs 100% in your browser — no signup, no watermark, no paywall. Trusted by thousands of freelancers, small businesses, and design teams worldwide.
        </p>
        <div className="mt-10 max-w-3xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
          <p>
            TooStamply is a free suite of professional tools for designers, developers, and freelancers. No subscriptions,
            no accounts, no data uploaded to any server. Open a tool, create what you need, and download — in seconds.
          </p>

          <h3 className="text-lg font-semibold text-foreground">Free Email Signature Generator</h3>
          <p>
            The{' '}
            <Link to="/signatures" className="text-primary underline underline-offset-2 hover:text-primary/80">
              free email signature generator
            </Link>{' '}
            creates professional HTML signatures in 60 seconds. Six templates, live preview, one-click copy. Works with{' '}
            <Link to="/how-to-add-to-gmail" className="text-primary underline underline-offset-2 hover:text-primary/80">Gmail</Link>,{' '}
            <Link to="/how-to-add-to-outlook" className="text-primary underline underline-offset-2 hover:text-primary/80">Outlook</Link>, and{' '}
            <Link to="/how-to-add-to-apple-mail" className="text-primary underline underline-offset-2 hover:text-primary/80">Apple Mail</Link>.
            No watermark, no signup, works on mobile too.
          </p>

          <h3 className="text-lg font-semibold text-foreground">Free QR Code Generator with Logo</h3>
          <p>
            The{' '}
            <Link to="/qr" className="text-primary underline underline-offset-2 hover:text-primary/80">
              free QR code generator
            </Link>{' '}
            supports 12 data types: URL, WiFi, vCard, WhatsApp, email, SMS, and more. Upload your logo, pick colors,
            choose from 10 dot shapes and 12 frame styles. Download PNG (up to 2048px) or SVG for print.
            Also available:{' '}
            <Link to="/wifi-qr-code-generator" className="text-primary underline underline-offset-2 hover:text-primary/80">WiFi QR code generator</Link>,{' '}
            <Link to="/qr-code-business-card" className="text-primary underline underline-offset-2 hover:text-primary/80">QR code for business cards</Link>,{' '}
            <Link to="/bulk-qr-code-generator" className="text-primary underline underline-offset-2 hover:text-primary/80">bulk QR code generator</Link>.
          </p>

          <h3 className="text-lg font-semibold text-foreground">Free Color Palette Generator from Image</h3>
          <p>
            The{' '}
            <Link to="/palette" className="text-primary underline underline-offset-2 hover:text-primary/80">
              color palette generator
            </Link>{' '}
            extracts dominant colors from any image and exports to Tailwind CSS, SCSS, CSS variables, Bootstrap, and Flutter.
            Built-in WCAG contrast checker. Also explore curated color palettes:{' '}
            <Link to="/soft-summer-color-palette" className="text-primary underline underline-offset-2 hover:text-primary/80">soft summer</Link>,{' '}
            <Link to="/pink-color-palette" className="text-primary underline underline-offset-2 hover:text-primary/80">pink</Link>,{' '}
            <Link to="/pastel-color-palette" className="text-primary underline underline-offset-2 hover:text-primary/80">pastel</Link>,{' '}
            <Link to="/autumn-color-palette" className="text-primary underline underline-offset-2 hover:text-primary/80">autumn</Link>,{' '}
            <Link to="/blue-color-palette" className="text-primary underline underline-offset-2 hover:text-primary/80">blue</Link>, and{' '}
            <Link to="/color-schemes" className="text-primary underline underline-offset-2 hover:text-primary/80">color schemes</Link>.
          </p>

          <h3 className="text-lg font-semibold text-foreground">Free Invoice Generator for Freelancers &amp; Small Business</h3>
          <p>
            The{' '}
            <Link to="/invoice" className="text-primary underline underline-offset-2 hover:text-primary/80">
              free invoice generator
            </Link>{' '}
            creates professional PDF invoices with 12 templates, 50+ currencies, VAT &amp; two-line tax support, logo upload,
            and instant PDF download. No signup, no watermark, no invoice limit.
            See also:{' '}
            <Link to="/invoice/guide-freelancer" className="text-primary underline underline-offset-2 hover:text-primary/80">freelancer invoice guide</Link>{' '}
            and{' '}
            <Link to="/invoice/guide-small-business" className="text-primary underline underline-offset-2 hover:text-primary/80">small business invoice guide</Link>.
          </p>

          <h3 className="text-lg font-semibold text-foreground">Free CSS Gradient Generator</h3>
          <p>
            The{' '}
            <Link to="/gradient" className="text-primary underline underline-offset-2 hover:text-primary/80">
              CSS gradient generator
            </Link>{' '}
            is a visual editor for linear, radial, conic, mesh, and animated gradients. 150+ curated presets.
            Exports to CSS, Tailwind v3, Tailwind v4 @theme, and SCSS. Copy production-ready code with one click.
          </p>
        </div>

        {/* Secondary tool links grid */}
        <div className="mt-12 max-w-3xl mx-auto">
          <h3 className="text-base font-semibold text-foreground mb-4">More Free Tools</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            {[
              { to: '/qr-scanner', label: 'QR Code Scanner' },
              { to: '/wifi-qr-code-generator', label: 'WiFi QR Generator' },
              { to: '/qr-code-business-card', label: 'Business Card QR' },
              { to: '/bulk-qr-code-generator', label: 'Bulk QR Generator' },
              { to: '/free-invoice-template', label: 'Free Invoice Templates' },
              { to: '/how-to-make-an-invoice', label: 'How to Make an Invoice' },
              { to: '/color-palette-from-image', label: 'Color Palette from Image' },
              { to: '/tailwind-color-palette-generator', label: 'Tailwind Color Palette' },
              { to: '/soft-summer-color-palette', label: 'Soft Summer Palette' },
              { to: '/pink-color-palette', label: 'Pink Color Palette' },
              { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
              { to: '/autumn-color-palette', label: 'Autumn Color Palette' },
              { to: '/blue-color-palette', label: 'Blue Color Palette' },
              { to: '/green-color-palette', label: 'Green Color Palette' },
              { to: '/gradient/guide-oklch', label: 'OKLCH Gradients' },
              { to: '/color-wheel', label: 'Color Wheel' },
              { to: '/color-schemes', label: 'Color Schemes' },
              { to: '/blog', label: 'Free Tool Guides & Blog' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex items-center rounded-full border px-3 py-1 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
