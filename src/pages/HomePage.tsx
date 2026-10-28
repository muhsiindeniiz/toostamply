import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ToolDiscoveryBanner } from '@/components/layout/ToolDiscoveryBanner';
import { useSignatureData } from '@/hooks/useSignatureData';
import { SignatureForm } from '@/components/form/SignatureForm';
import { SignaturePreview } from '@/components/preview/SignaturePreview';
import { CopyButtons } from '@/components/preview/CopyButtons';
import { renderSignature, templateNames, TEMPLATE_IDS } from '@/templates/index';
import { previewData } from '@/templates/sampleData';
import { seoData } from '@/lib/seoData';
import { isTemplateId } from '@/types/signature';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TooStamply Email Signature Generator',
    description: seoData.signatures.description,
    url: seoData.signatures.canonical,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
    image: 'https://www.toostamply.com/toostamply-og.png',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      '14 professional email signature templates',
      'Custom accent colors and fonts',
      'Social media icons (LinkedIn, Twitter, GitHub, Instagram and more)',
      'One-click copy for Gmail, Outlook, and Apple Mail',
      'HTML email signature export',
      'Profile photo upload',
      'Live preview',
      'No signup required',
      'No watermark',
      'Free forever',
    ],
    provider: {
      '@type': 'Organization',
      name: 'TooStamply',
      url: 'https://www.toostamply.com',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is this email signature generator really free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. TooStamply is 100% free with no hidden fees, no signup required, and no watermarks added to your signature. You can create and download unlimited email signatures at no cost.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does it work with Gmail?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Click "Copy for Gmail" and paste directly into Gmail\'s signature editor (Settings → See all settings → Signature). The signature renders with full formatting, colors, and fonts.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does it work with Outlook?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Click "Copy for Outlook" to get an Outlook-optimized version with MSO-specific styles. This ensures correct rendering in Outlook desktop (Windows and Mac), Outlook on the web, and Outlook mobile.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use it with Apple Mail?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Click "Copy HTML" to get the raw HTML source, then install it manually in Apple Mail by editing the .mailsignature file. Our Apple Mail guide walks you through every step.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many email signature templates are there?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'There are 14 professional email signature templates: Horizon (modern minimal), Pillar (classic professional), Summit (bold executive), Studio (creative split), Thread (ultra minimal), Prism (rounded card), Badge (logo or monogram), Meridian (corporate grid), Beacon (accent strip header), Inline (compact), Axis (centered), Regent (executive), Halo (tinted card), and Duo (brand and person columns). All templates support a company logo and are fully customizable.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I add social media icons to my email signature?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. You can add icons for LinkedIn, Twitter/X, GitHub, Instagram, YouTube, Facebook, TikTok, Dribbble, Behance, and Medium. Just enter your profile URL and the icon appears automatically in your signature.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is an HTML email signature?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An HTML email signature is a formatted block of HTML code that appears at the bottom of your emails. Unlike plain-text signatures, HTML signatures support custom fonts, colors, clickable links, social media icons, and branded layouts. TooStamply generates email-safe HTML using table-based layouts that work across all major email clients.',
        },
      },
      {
        '@type': 'Question',
        name: 'What should a professional email signature include?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A professional email signature should include your full name, job title, company name, email address, phone number, website, and optionally your LinkedIn profile. Keep it concise — 4 to 6 lines is ideal. Avoid excessive quotes, multiple images, or too many social links.',
        },
      },
    ],
  },
];

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const { data, updateData, updateSocial } = useSignatureData();
  const [showTemplates, setShowTemplates] = useState(false);

  useEffect(() => {
    const template = searchParams.get('template');
    if (template) {
      const num = parseInt(template, 10);
      if (isTemplateId(num)) {
        updateData({ template: num });
        setShowTemplates(false);
      }
    }
  }, [searchParams, updateData]);

  const html = renderSignature(data);
  const isEmpty = !data.fullName.trim();
  const galleryData = previewData(data);

  return (
    <>
      <Helmet>
        <title>{seoData.signatures.title}</title>
        <meta name="description" content={seoData.signatures.description} />
        <meta name="keywords" content={seoData.signatures.keywords} />
        <link rel="canonical" href={seoData.signatures.canonical} />
        <meta property="og:title" content={seoData.signatures.ogTitle} />
        <meta property="og:description" content={seoData.signatures.ogDescription} />
        <meta property="og:url" content={seoData.signatures.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.toostamply.com/toostamply-og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.signatures.ogTitle} />
        <meta name="twitter:description" content={seoData.signatures.ogDescription} />
        <meta name="twitter:image" content="https://www.toostamply.com/toostamply-og.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      {/* Tab bar */}
      <div className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-4">
          <button
            onClick={() => setShowTemplates(false)}
            className={`py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              !showTemplates
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setShowTemplates(true)}
            className={`py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              showTemplates
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Templates
          </button>
        </div>
      </div>

      {/* Hero SEO section — visible only on the generator tab, above the editor */}
      {!showTemplates && (
        <div className="border-b bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl mb-2">
              Free Email Signature Generator
            </h1>
            <p className="text-muted-foreground max-w-3xl">
              Create a professional email signature in 60 seconds — free, no signup, no watermark.
              Works with <Link to="/how-to-add-to-gmail" className="text-primary hover:underline">Gmail</Link>,{' '}
              <Link to="/how-to-add-to-outlook" className="text-primary hover:underline">Outlook</Link>, and{' '}
              <Link to="/how-to-add-to-apple-mail" className="text-primary hover:underline">Apple Mail</Link>.
              Choose from {TEMPLATE_IDS.length} professional email signature templates, add your company logo, pick your brand color and font, add social media icons, then copy with one click.
            </p>
          </div>
        </div>
      )}

      {showTemplates ? (
        /* Templates gallery */
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Email Signature Templates
            </h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from {TEMPLATE_IDS.length} free professional designs, previewed with your details. Click to start editing.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATE_IDS.map((id) => {
              const preview = { ...galleryData, template: id };
              const previewHtml = renderSignature(preview);
              const info = templateNames[id];

              return (
                <button
                  key={id}
                  onClick={() => {
                    updateData({ template: id });
                    setShowTemplates(false);
                  }}
                  className={`group text-left rounded-xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/30 cursor-pointer ${
                    data.template === id ? 'ring-2 ring-primary border-primary' : ''
                  }`}
                >
                  <div className="bg-white rounded-lg p-6 min-h-[180px] mb-4 overflow-hidden">
                    <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
                  </div>

                  <h3 className="font-semibold text-base">{info.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {info.description}
                  </p>

                  <span className="mt-3 inline-flex items-center text-sm font-medium text-primary group-hover:underline">
                    {data.template === id ? 'Currently active' : 'Use this template'} &rarr;
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {/* Desktop: two-panel layout */}
          <div className="hidden lg:flex max-w-7xl mx-auto">
            <aside className="w-105 shrink-0 border-r sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-6">
              <SignatureForm data={data} onUpdate={updateData} onUpdateSocial={updateSocial} />
            </aside>

            <div className="flex-1 min-w-0 p-6">
              <SignaturePreview data={data} />
            </div>
          </div>

          {/* Mobile: single column */}
          <div className="lg:hidden">
            <div className="p-4 pb-24">
              <SignatureForm data={data} onUpdate={updateData} onUpdateSocial={updateSocial} />
              <div className="mt-8">
                <SignaturePreview data={data} />
              </div>
            </div>

            {!isEmpty && (
              <div className="fixed bottom-0 inset-x-0 bg-background/95 backdrop-blur border-t p-3 z-30">
                <CopyButtons html={html} data={data} />
              </div>
            )}
          </div>
        </>
      )}
      {/* FAQ + SEO content section */}
      <section className="border-t bg-muted/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Feature highlights */}
          <div className="mb-14">
            <h2 className="text-2xl font-bold tracking-tight mb-6 text-center">
              The Best Free Email Signature Generator
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: '14 Professional Templates', body: 'Choose from Horizon, Pillar, Summit, Studio, Thread, Prism, Badge, Meridian, Beacon, Inline, Axis, Regent, Halo, and Duo — modern designs with logo support that work in every email client.' },
                { title: 'Works with Gmail & Outlook', body: 'One-click copy optimized for Gmail, Outlook (with MSO styles), and Apple Mail. No manual HTML editing needed.' },
                { title: 'Social Media Icons', body: 'Add LinkedIn, Twitter/X, GitHub, Instagram, YouTube, Facebook, TikTok, Dribbble, Behance, and Medium icons.' },
                { title: 'Custom Colors & Fonts', body: 'Pick any brand color and choose from 11 fonts including Inter, Roboto, Montserrat, Georgia, and Playfair Display.' },
                { title: 'No Signup, No Watermark', body: 'Completely free forever. No account required, no hidden branding, no expiry. Your signature is yours.' },
                { title: 'HTML Email Safe', body: 'All templates use table-based inline-styled HTML — the industry standard for reliable rendering across all email clients.' },
              ].map(({ title, body }) => (
                <div key={title} className="rounded-lg border bg-card p-5">
                  <h3 className="font-semibold mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick guide links */}
          <div className="mb-14 rounded-xl border bg-card p-8">
            <h2 className="text-xl font-bold mb-4">How to Add Your Email Signature</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link to="/how-to-add-to-gmail" className="group flex items-start gap-3 rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <span className="text-2xl">📧</span>
                <div>
                  <div className="font-medium group-hover:text-primary transition-colors">Gmail Signature Guide</div>
                  <div className="text-sm text-muted-foreground mt-0.5">Add your signature to Gmail in 3 steps</div>
                </div>
              </Link>
              <Link to="/how-to-add-to-outlook" className="group flex items-start gap-3 rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <span className="text-2xl">📨</span>
                <div>
                  <div className="font-medium group-hover:text-primary transition-colors">Outlook Signature Guide</div>
                  <div className="text-sm text-muted-foreground mt-0.5">Desktop, web & mobile Outlook setup</div>
                </div>
              </Link>
              <Link to="/how-to-add-to-apple-mail" className="group flex items-start gap-3 rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <span className="text-2xl">🍎</span>
                <div>
                  <div className="font-medium group-hover:text-primary transition-colors">Apple Mail Guide</div>
                  <div className="text-sm text-muted-foreground mt-0.5">Install HTML signatures on macOS</div>
                </div>
              </Link>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  q: 'Is this email signature generator really free?',
                  a: 'Yes. TooStamply is 100% free with no hidden fees, no signup required, and no watermarks added to your signature. You can create unlimited email signatures at no cost.',
                },
                {
                  q: 'What should a professional email signature include?',
                  a: 'A professional email signature should include your full name, job title, company name, email address, phone number, and optionally a website and LinkedIn profile. Keep it to 4–6 lines. Avoid excessive quotes or too many social links.',
                },
                {
                  q: 'Does it work with Gmail?',
                  a: 'Yes. Click "Copy for Gmail" and paste it directly into Gmail\'s signature editor (Settings → See all settings → Signature). The formatting, colors, and fonts are preserved automatically.',
                },
                {
                  q: 'Does it work with Outlook?',
                  a: 'Yes. Click "Copy for Outlook" to get a version with MSO-specific styles that ensures correct rendering in all Outlook versions — desktop on Windows and Mac, Outlook on the web, and mobile.',
                },
                {
                  q: 'Can I add social media icons?',
                  a: 'Yes. You can add icons for LinkedIn, Twitter/X, GitHub, Instagram, YouTube, Facebook, TikTok, Dribbble, Behance, and Medium. Enter your profile URL and the icon appears automatically.',
                },
                {
                  q: 'What is an HTML email signature?',
                  a: 'An HTML email signature is a formatted block of HTML that appears at the bottom of your emails. Unlike plain text, it supports custom fonts, colors, clickable links, and icons. TooStamply generates email-safe HTML using table-based layouts compatible with all major email clients.',
                },
                {
                  q: 'How many email signature templates are available?',
                  a: 'There are 14 templates: Horizon (modern minimal with vertical accent bar), Pillar (classic professional with clean dividers), Summit (bold executive with color header), Studio (creative split with accent sidebar), Thread (ultra minimal single-column), Prism (rounded card with structured layout), Badge (logo or monogram beside icon contacts), Meridian (corporate grid with logo), Beacon (accent strip header), Inline (compact three-line), Axis (centered), Regent (executive with labelled details), Halo (tinted card with social badges), and Duo (brand column and person column). Every template can include your company logo.',
                },
                {
                  q: 'Can I use a custom brand color?',
                  a: 'Yes. TooStamply includes an in-browser color picker where you can enter any HEX color to match your brand. There are also 8 preset color swatches for quick selection.',
                },
              ].map(({ q, a }) => (
                <div key={q} className="border-b pb-6 last:border-0">
                  <h3 className="font-semibold mb-2">{q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ToolDiscoveryBanner currentPath="/signatures" />
    </>
  );
}
