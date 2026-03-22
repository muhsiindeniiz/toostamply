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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'TooStamply',
      url: 'https://www.toostamply.com',
      description: seoData.home.description,
    },
    {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Email Signature Generator',
          url: 'https://www.toostamply.com/signatures',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'QR Code Generator',
          url: 'https://www.toostamply.com/qr',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Color Palette Generator',
          url: 'https://www.toostamply.com/palette',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Invoice Generator',
          url: 'https://www.toostamply.com/invoice',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'CSS Gradient Generator',
          url: 'https://www.toostamply.com/gradient',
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
            <Link
              to="/signatures"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Email Signatures
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/qr"
              className="inline-flex items-center justify-center rounded-full border bg-secondary px-8 py-3 text-sm font-medium text-secondary-foreground shadow-sm hover:bg-secondary/80 transition-colors"
            >
              QR Codes
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/palette"
              className="inline-flex items-center justify-center rounded-full border bg-secondary px-8 py-3 text-sm font-medium text-secondary-foreground shadow-sm hover:bg-secondary/80 transition-colors"
            >
              Color Palette
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/invoice"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              Invoices
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/gradient"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              Gradients
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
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
          Professional-grade tools that other sites charge $10–60/month for —
          completely free, forever.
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
          Free Tools for Developers and Designers
        </h2>
        <div className="mt-8 max-w-3xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
          <p>
            TooStamply is a collection of free, privacy-first tools built for
            developers and designers who value speed and simplicity. Every tool
            runs entirely in your browser &mdash; no data is uploaded, no account
            is required, and there are no hidden paywalls.
          </p>
          <p>
            Our{' '}
            <Link to="/signatures" className="text-primary underline underline-offset-2 hover:text-primary/80">
              email signature generator
            </Link>{' '}
            lets you create professional HTML signatures in 60 seconds. Choose
            from 6 beautiful templates, customize colors and fonts, and copy your
            signature directly into Gmail, Outlook, or Apple Mail. Need help?
            Read our step-by-step guides for{' '}
            <Link
              to="/how-to-add-to-gmail"
              className="text-primary underline underline-offset-2 hover:text-primary/80"
            >
              Gmail
            </Link>
            ,{' '}
            <Link
              to="/how-to-add-to-outlook"
              className="text-primary underline underline-offset-2 hover:text-primary/80"
            >
              Outlook
            </Link>
            , and{' '}
            <Link
              to="/how-to-add-to-apple-mail"
              className="text-primary underline underline-offset-2 hover:text-primary/80"
            >
              Apple Mail
            </Link>
            .
          </p>
          <p>
            The{' '}
            <Link to="/qr" className="text-primary underline underline-offset-2 hover:text-primary/80">
              QR code generator
            </Link>{' '}
            creates fully customized QR codes with your logo, brand colors, 10
            shape presets, and 12 frame styles including market bag, ticket,
            stamp, and ribbon. It supports 12 data types including URL, WiFi,
            vCard, WhatsApp, Email, and SMS. Download as high-resolution PNG or
            scalable SVG &mdash; no watermarks, no scan limits, no expiry.
          </p>
          <p>
            The{' '}
            <Link to="/palette" className="text-primary underline underline-offset-2 hover:text-primary/80">
              color palette generator
            </Link>{' '}
            extracts harmonious color palettes from any image you upload. Export
            your palette instantly to Tailwind CSS, SCSS variables, CSS custom
            properties, Bootstrap, and more. It also includes a built-in WCAG
            contrast checker and live UI mockup preview.
          </p>
          <p>
            The{' '}
            <Link to="/invoice" className="text-primary underline underline-offset-2 hover:text-primary/80">
              invoice generator
            </Link>{' '}
            lets you create professional PDF invoices with 12 templates,
            multi-currency support, and automatic tax calculations. Perfect for
            freelancers and small businesses.
          </p>
          <p>
            The{' '}
            <Link to="/gradient" className="text-primary underline underline-offset-2 hover:text-primary/80">
              CSS gradient generator
            </Link>{' '}
            provides a visual editor for linear, radial, conic, mesh, and
            animated gradients. Browse 150+ curated presets or build your own.
            Copy production-ready CSS with one click.
          </p>
        </div>
      </section>
    </>
  );
}
