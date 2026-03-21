import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Palette, Zap, UserX, ShieldCheck } from 'lucide-react';
import { seoData } from '@/lib/seoData';

const tools = [
  {
    icon: Mail,
    name: 'Email Signature Generator',
    description: 'Create professional email signatures in 60 seconds',
    features: [
      '6 stunning templates',
      'Works with Gmail, Outlook & Apple Mail',
      'Live preview',
      'One-click copy',
    ],
    link: '/signatures',
    badge: 'Free',
  },
  {
    icon: Palette,
    name: 'Color Palette Generator',
    description: 'Extract color palettes from any image',
    features: [
      'Export to Tailwind, SCSS, Bootstrap & more',
      'WCAG contrast checker',
      '9 export formats',
      'Live UI mockup preview',
    ],
    link: '/palette',
    badge: 'No Signup',
  },
] as const;

const whyItems = [
  {
    icon: Zap,
    title: '100% Free',
    description: 'No hidden paywalls, no premium tier. Every feature is free forever.',
  },
  {
    icon: UserX,
    title: 'No Signup',
    description: 'No account needed. Just open the tool and start creating.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    description: 'Everything runs in your browser. We never upload or store your data.',
  },
] as const;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'TooStamply',
      url: 'https://toostamply.com',
      description: seoData.home.description,
    },
    {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Email Signature Generator',
          url: 'https://toostamply.com/signatures',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Color Palette Generator',
          url: 'https://toostamply.com/palette',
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

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Free Developer &amp; Design Tools
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Beautiful, fast, no-signup tools for developers and designers. Create
          email signatures, extract color palettes, and more &mdash; all free,
          forever.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            Email Signatures &rarr;
          </Link>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-6 py-3 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Color Palette &rarr;
          </Link>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl">
          Our Tools
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="relative rounded-xl border bg-card p-8 transition-shadow hover:shadow-lg"
            >
              <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                {tool.badge}
              </span>
              <tool.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold">{tool.name}</h3>
              <p className="mt-2 text-muted-foreground">{tool.description}</p>
              <ul className="mt-4 space-y-2">
                {tool.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {feat}
                  </li>
                ))}
              </ul>
              <Link
                to={tool.link}
                className="mt-6 inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Try it free &rarr;
              </Link>
            </div>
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
            <Link to="/signatures" className="text-primary hover:underline">
              email signature generator
            </Link>{' '}
            lets you create professional HTML signatures in 60 seconds. Choose
            from 6 beautiful templates, customize colors and fonts, and copy your
            signature directly into Gmail, Outlook, or Apple Mail. Need help? Read
            our step-by-step guides for{' '}
            <Link to="/how-to-add-to-gmail" className="text-primary hover:underline">
              Gmail
            </Link>
            ,{' '}
            <Link to="/how-to-add-to-outlook" className="text-primary hover:underline">
              Outlook
            </Link>
            , and{' '}
            <Link to="/how-to-add-to-apple-mail" className="text-primary hover:underline">
              Apple Mail
            </Link>
            .
          </p>
          <p>
            The{' '}
            <Link to="/palette" className="text-primary hover:underline">
              color palette generator
            </Link>{' '}
            extracts harmonious color palettes from any image you upload. Export
            your palette instantly to Tailwind CSS, SCSS variables, CSS custom
            properties, Bootstrap, and more. It also includes a built-in WCAG
            contrast checker and live UI mockup preview. Learn more about{' '}
            <Link to="/color-palette-from-image" className="text-primary hover:underline">
              extracting colors from images
            </Link>{' '}
            or generating a{' '}
            <Link to="/tailwind-color-palette-generator" className="text-primary hover:underline">
              custom Tailwind color palette
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
