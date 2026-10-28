import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { renderSignature, templateNames, TEMPLATE_IDS } from '@/templates/index';
import { sampleSignatureData } from '@/templates/sampleData';
import { seoData } from '@/lib/seoData';

export default function TemplatesPage() {
  return (
    <>
      <Helmet>
        <title>{seoData.templates.title}</title>
        <meta name="description" content={seoData.templates.description} />
        <link rel="canonical" href={seoData.templates.canonical} />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Email Signature Templates
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from {TEMPLATE_IDS.length} free professional designs with logo support. Fully customizable, no signup required.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATE_IDS.map((id) => {
            const data = { ...sampleSignatureData, template: id };
            const html = renderSignature(data);
            const info = templateNames[id];

            return (
              <div
                key={id}
                className="group rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                {/* Rendered signature preview */}
                <div className="bg-white rounded-lg p-6 min-h-[180px] mb-4 overflow-hidden">
                  <div dangerouslySetInnerHTML={{ __html: html }} />
                </div>

                {/* Template info */}
                <h2 className="font-semibold text-base">{info.name}</h2>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  {info.description}
                </p>

                <Link
                  to={`/signatures?template=${id}`}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  Use this template &rarr;
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
