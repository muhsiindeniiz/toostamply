/**
 * Shared template for seasonal / named color palette landing pages.
 * Used by: soft-autumn, deep-autumn, soft-summer, deep-winter, pastel
 */
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export interface SeasonalPaletteConfig {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  h1: string;
  intro: string;
  /** Core palette swatches: { hex, name, description } */
  swatches: { hex: string; name: string; description: string }[];
  /** What makes this palette unique */
  characteristics: string[];
  /** Use cases */
  useCases: { title: string; body: string }[];
  /** Combinations */
  combinations: { label: string; colors: string[] }[];
  /** Related palette links */
  related: { to: string; label: string }[];
  faq: { q: string; a: string }[];
}

export default function SeasonalColorPalettePage({ config }: { config: SeasonalPaletteConfig }) {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: config.h1,
      description: config.description,
      author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
      publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': config.canonical },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: config.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];

  return (
    <>
      <Helmet>
        <title>{config.title}</title>
        <meta name="description" content={config.description} />
        <meta name="keywords" content={config.keywords} />
        <link rel="canonical" href={config.canonical} />
        <meta property="og:title" content={config.ogTitle} />
        <meta property="og:description" content={config.ogDescription} />
        <meta property="og:url" content={config.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">{config.h1}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-6">{config.intro}</p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Generate Your Own Palette &rarr;
          </Link>
        </div>

        {/* Main swatches */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Color Swatches & HEX Codes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {config.swatches.map(({ hex, name, description }) => (
              <div key={hex} className="rounded-xl border bg-card overflow-hidden">
                <div className="h-24 w-full" style={{ backgroundColor: hex }} />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{name}</span>
                    <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded">{hex}</code>
                  </div>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Full palette strip */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Full Palette Overview</h2>
          <div className="flex h-16 rounded-xl overflow-hidden">
            {config.swatches.map(({ hex, name }) => (
              <div
                key={hex}
                className="flex-1 group relative"
                style={{ backgroundColor: hex }}
                title={`${name}: ${hex}`}
              >
                <div className="absolute inset-0 flex items-end justify-center pb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-mono bg-black/60 text-white px-1 rounded">{hex}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex mt-1">
            {config.swatches.map(({ hex, name }) => (
              <div key={hex} className="flex-1 text-center">
                <span className="text-xs text-muted-foreground truncate block px-0.5">{name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Characteristics */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Palette Characteristics</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {config.characteristics.map((char) => (
              <li key={char} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5 flex-shrink-0">✓</span>
                {char}
              </li>
            ))}
          </ul>
        </section>

        {/* Use cases */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">When to Use This Color Palette</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {config.useCases.map(({ title, body }) => (
              <div key={title} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Color combinations */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Color Combinations</h2>
          <div className="space-y-4">
            {config.combinations.map(({ label, colors }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="flex gap-2 flex-shrink-0">
                  {colors.map((c) => (
                    <div
                      key={c}
                      className="w-10 h-10 rounded-lg border border-black/5 shadow-sm"
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                  ))}
                </div>
                <div>
                  <span className="font-medium text-sm">{label}</span>
                  <div className="text-xs text-muted-foreground font-mono">{colors.join(' · ')}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA - generate */}
        <section className="mb-14 rounded-xl border bg-card p-8">
          <h2 className="text-xl font-bold mb-2">Create a Custom Version of This Palette</h2>
          <p className="text-muted-foreground mb-4 text-sm">
            Upload a photo that matches this aesthetic and TooStamply will extract the exact colors
            for your project. Export to Tailwind CSS, SCSS, CSS Variables, and 6 more formats — free.
          </p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open Free Color Palette Generator &rarr;
          </Link>
        </section>

        {/* Related palettes */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Related Color Palettes</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {config.related.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="group rounded-lg border p-4 hover:border-primary/40 transition-colors"
              >
                <span className="font-medium text-sm group-hover:text-primary transition-colors">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {config.faq.map(({ q, a }) => (
              <div key={q} className="border-b pb-6 last:border-0">
                <h3 className="font-semibold mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom links */}
        <nav className="pt-6 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">More tools</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/palette" className="text-primary hover:underline">Color Palette Generator</Link>
            <Link to="/color-palette-generator" className="text-primary hover:underline">Palette Generator Guide</Link>
            <Link to="/color-palette-from-image" className="text-primary hover:underline">Extract Colors from Image</Link>
            <Link to="/tailwind-color-palette-generator" className="text-primary hover:underline">Tailwind Color Palette</Link>
            <Link to="/color-schemes" className="text-primary hover:underline">Color Schemes</Link>
            <Link to="/color-wheel" className="text-primary hover:underline">Color Wheel</Link>
          </div>
        </nav>
      </div>
    </>
  );
}
