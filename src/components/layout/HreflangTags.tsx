import { Helmet } from 'react-helmet-async';

interface HreflangTagsProps {
  path: string;
}

/**
 * Adds hreflang alternate links for en, en-US, en-GB, en-AU, and x-default.
 * Import and render this in each page that targets multiple English-speaking regions.
 */
export function HreflangTags({ path }: HreflangTagsProps) {
  const base = 'https://www.toostamply.com';
  const url = `${base}${path}`;

  return (
    <Helmet>
      <link rel="alternate" hrefLang="en" href={url} />
      <link rel="alternate" hrefLang="en-US" href={url} />
      <link rel="alternate" hrefLang="en-GB" href={url} />
      <link rel="alternate" hrefLang="en-AU" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />
    </Helmet>
  );
}
