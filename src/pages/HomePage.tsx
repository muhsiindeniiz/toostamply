import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useSignatureData } from '@/hooks/useSignatureData';
import { SignatureForm } from '@/components/form/SignatureForm';
import { SignaturePreview } from '@/components/preview/SignaturePreview';
import { CopyButtons } from '@/components/preview/CopyButtons';
import { renderSignature, templateNames } from '@/templates/index';
import { seoData } from '@/lib/seoData';
import type { SignatureData } from '@/types/signature';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply',
  description: seoData.signatures.description,
  url: seoData.signatures.canonical,
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const sampleData: SignatureData = {
  fullName: 'Alex Morgan',
  jobTitle: 'Senior Product Designer',
  company: 'Studio Collective',
  department: '',
  email: 'alex@studiocollective.co',
  phone: '+1 (415) 555-0123',
  mobile: '',
  website: 'studiocollective.co',
  address: '',
  template: 1,
  accentColor: '#2563EB',
  fontFamily: 'Inter',
  fontSize: 'md',
  dividerStyle: 'line',
  socials: {
    linkedin: '#',
    twitter: '#',
    github: '',
    instagram: '',
    youtube: '',
    facebook: '',
    tiktok: '',
    dribbble: '',
    behance: '',
    medium: '',
  },
};

const templateIds = [1, 2, 3, 4, 5, 6] as const;

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const { data, updateData, updateSocial } = useSignatureData();
  const [showTemplates, setShowTemplates] = useState(false);

  useEffect(() => {
    const template = searchParams.get('template');
    if (template) {
      const num = parseInt(template, 10);
      if (num >= 1 && num <= 6) {
        updateData({ template: num as 1 | 2 | 3 | 4 | 5 | 6 });
        setShowTemplates(false);
      }
    }
  }, [searchParams, updateData]);

  const html = renderSignature(data);
  const isEmpty = !data.fullName.trim();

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
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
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

      {showTemplates ? (
        /* Templates gallery */
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Email Signature Templates
            </h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from 6 free professional designs. Click to start editing.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {templateIds.map((id) => {
              const preview = { ...sampleData, template: id };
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
    </>
  );
}
