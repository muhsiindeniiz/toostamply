import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useSignatureData } from '@/hooks/useSignatureData';
import { SignatureForm } from '@/components/form/SignatureForm';
import { SignaturePreview } from '@/components/preview/SignaturePreview';
import { CopyButtons } from '@/components/preview/CopyButtons';
import { renderSignature } from '@/templates/index';
import { seoData } from '@/lib/seoData';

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

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const { data, updateData, updateSocial } = useSignatureData();

  useEffect(() => {
    const template = searchParams.get('template');
    if (template) {
      const num = parseInt(template, 10);
      if (num >= 1 && num <= 6) {
        updateData({ template: num as 1 | 2 | 3 | 4 | 5 | 6 });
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
        <link rel="canonical" href={seoData.signatures.canonical} />
        <meta property="og:title" content={seoData.signatures.ogTitle} />
        <meta property="og:description" content={seoData.signatures.ogDescription} />
        <meta property="og:url" content={seoData.signatures.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Desktop: two-panel layout */}
      <div className="hidden lg:flex max-w-7xl mx-auto">
        {/* Left panel - Form */}
        <aside className="w-105 shrink-0 border-r sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-6">
          <SignatureForm data={data} onUpdate={updateData} onUpdateSocial={updateSocial} />
        </aside>

        {/* Right panel - Preview */}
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

        {/* Sticky bottom copy bar */}
        {!isEmpty && (
          <div className="fixed bottom-0 inset-x-0 bg-background/95 backdrop-blur border-t p-3 z-30">
            <CopyButtons html={html} data={data} />
          </div>
        )}
      </div>
    </>
  );
}
