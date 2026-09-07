import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { QrCode, Check, ArrowRight } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { HreflangTags } from '@/components/layout/HreflangTags';
import { getQRUseCase, getQRUseCase as _find } from '@/lib/qrUseCases';

const BASE = 'https://www.toostamply.com';

export default function QRUseCasePage() {
  const { useCase: slug } = useParams<{ useCase: string }>();
  const uc = slug ? getQRUseCase(slug) : undefined;

  if (!uc) return <Navigate to="/qr" replace />;

  const url = `${BASE}/qr-code-for/${uc.slug}`;
  const toolLink = `/qr?type=${uc.qrType}`;

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: uc.h1,
    url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    description: uc.description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    provider: { '@type': 'Organization', name: 'TooStamply', url: BASE },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: uc.faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const related = uc.related
    .map((s) => _find(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <Helmet>
        <title>{uc.title}</title>
        <meta name="description" content={uc.description} />
        <meta name="keywords" content={uc.keywords.join(', ')} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={uc.title} />
        <meta property="og:description" content={uc.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${BASE}/toostamply-og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={uc.title} />
        <meta name="twitter:description" content={uc.description} />
        <script type="application/ld+json">{JSON.stringify(appJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>
      <HreflangTags path={`/qr-code-for/${uc.slug}`} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[{ label: 'QR Code Generator', href: '/qr' }, { label: uc.h1 }]} />

        {/* Hero */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-3">{uc.h1}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mb-6">{uc.intro}</p>
          <Link
            to={toolLink}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <QrCode className="h-4 w-4" />
            Create this QR code
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* About */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">What is a {uc.h1.replace('QR Code for ', '')} QR code?</h2>
          <p className="text-muted-foreground leading-relaxed">{uc.about}</p>
        </section>

        {/* Steps */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">How to create it</h2>
          <ol className="list-decimal list-inside space-y-2.5 text-muted-foreground">
            {uc.steps.map((s, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: s }} />
            ))}
          </ol>
        </section>

        {/* Benefits */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Why use it</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {uc.benefits.map((b, i) => (
              <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tips */}
        {uc.tips && uc.tips.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4">Tips</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              {uc.tips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {/* CTA */}
        <section className="mb-10 rounded-xl border bg-primary/5 p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Ready to create your QR code?</h2>
          <p className="text-sm text-muted-foreground mb-4">Free, no signup, no watermark. Add your logo and colors, download PNG or SVG.</p>
          <Link
            to={toolLink}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <QrCode className="h-4 w-4" />
            Open the QR generator
          </Link>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {uc.faq.map(({ q, a }) => (
              <div key={q} className="border-b pb-6 last:border-0">
                <h3 className="font-semibold mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related use cases */}
        <nav className="pt-6 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">More QR code use cases</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/qr-code-for/${r.slug}`}
                className="group rounded-lg border p-3 hover:border-primary/40 transition-colors"
              >
                <span className="text-sm font-medium group-hover:text-primary transition-colors">{r.h1.replace('QR Code for ', '')}</span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link to="/qr" className="text-primary hover:underline">QR Code Generator</Link>
            <Link to="/qr-scanner" className="text-primary hover:underline">QR Code Scanner</Link>
            <Link to="/wifi-qr-code-generator" className="text-primary hover:underline">WiFi QR Code</Link>
            <Link to="/qr-code-business-card" className="text-primary hover:underline">Business Card QR</Link>
            <Link to="/bulk-qr-code-generator" className="text-primary hover:underline">Bulk QR Generator</Link>
          </div>
        </nav>
      </div>
    </>
  );
}
