import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { renderSignature, templateNames } from '@/templates/index';
import { seoData } from '@/lib/seoData';
import type { SignatureData } from '@/types/signature';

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
            Choose from 6 free professional designs. Fully customizable, no signup required.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {templateIds.map((id) => {
            const data = { ...sampleData, template: id };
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
