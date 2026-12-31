import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { getBlogPostBySlug, getRelatedPosts } from '@/lib/blogPosts';

const categoryLinks: Record<string, { label: string; to: string }> = {
  qr: { label: 'QR Code Generator', to: '/qr' },
  signature: { label: 'Email Signature Generator', to: '/signatures' },
  palette: { label: 'Color Palette Generator', to: '/palette' },
  invoice: { label: 'Invoice Generator', to: '/invoice' },
  gradient: { label: 'CSS Gradient Generator', to: '/gradient' },
};

const trToolLabels: Record<string, string> = {
  qr: 'QR Kod Oluşturucu',
  signature: 'E-posta İmzası Oluşturucu',
  palette: 'Renk Paleti Oluşturucu',
  invoice: 'Fatura Oluşturucu',
  gradient: 'CSS Gradyan Oluşturucu',
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) return <Navigate to="/blog" replace />;

  const related = getRelatedPosts(post);
  const tr = post.lang === 'tr';
  const toolLink = {
    to: categoryLinks[post.category].to,
    label: tr ? trToolLabels[post.category] : categoryLinks[post.category].label,
  };

  const BASE = 'https://www.toostamply.com';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T00:00:00+00:00`,
    dateModified: `${post.updatedAt ?? post.date}T00:00:00+00:00`,
    image: {
      '@type': 'ImageObject',
      url: `${BASE}/toostamply-og.png`,
      width: 1200,
      height: 630,
    },
    url: `${BASE}/blog/${post.slug}`,
    keywords: post.keywords.join(', '),
    wordCount: post.content.split(/\s+/).length,
    articleSection: post.category === 'qr' ? 'QR Codes' : post.category === 'signature' ? 'Email Signatures' : post.category === 'palette' ? 'Color Palettes' : post.category === 'invoice' ? 'Invoices' : 'CSS Gradients',
    inLanguage: tr ? 'tr-TR' : 'en-US',
    author: {
      '@type': 'Person',
      name: 'TooStamply Team',
      url: BASE,
      worksFor: {
        '@type': 'Organization',
        name: 'TooStamply',
        url: BASE,
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'TooStamply',
      url: BASE,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE}/blog/${post.slug}`,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['article h1', 'article header p'],
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.toostamply.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.toostamply.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://www.toostamply.com/blog/${post.slug}` },
    ],
  };

  const faqJsonLd = post.faq && post.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  } : null;

  return (
    <>
      <Helmet>
        <html lang={post.lang ?? 'en'} />
        <title>{post.title} | TooStamply</title>
        <meta name="description" content={post.description} />
        <meta name="keywords" content={post.keywords.join(', ')} />
        <link rel="canonical" href={`https://www.toostamply.com/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={`https://www.toostamply.com/blog/${post.slug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`${BASE}/toostamply-og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="article:published_time" content={`${post.date}T00:00:00+00:00`} />
        <meta property="article:modified_time" content={`${post.date}T00:00:00+00:00`} />
        <meta property="article:section" content={post.category === 'qr' ? 'QR Codes' : post.category === 'signature' ? 'Email Signatures' : post.category === 'palette' ? 'Color Palettes' : post.category === 'invoice' ? 'Invoices' : 'CSS Gradients'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={`${BASE}/toostamply-og.png`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        {faqJsonLd && (
          <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        )}
      </Helmet>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {tr ? 'Bloga dön' : 'Back to Blog'}
          </Link>
          {post.translation && (
            <Link
              to={`/blog/${post.translation}`}
              hrefLang={tr ? 'en' : 'tr'}
              lang={tr ? 'en' : 'tr'}
              className="float-right text-sm text-primary hover:underline"
            >
              {tr ? 'Read in English' : 'Türkçe oku'}
            </Link>
          )}
        </nav>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString(tr ? 'tr-TR' : 'en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime} {tr ? 'okuma' : 'read'}
            </span>
          </div>
        </header>

        {/* CTA Banner */}
        <div className="rounded-lg border bg-primary/5 p-4 mb-8">
          <p className="text-sm font-medium">
            {tr ? 'Aracı deneyin:' : 'Try the tool:'}{' '}
            <Link to={toolLink.to} className="text-primary hover:underline">
              {toolLink.label} &rarr;
            </Link>
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral max-w-none [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul_li]:text-muted-foreground [&_ul_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol_li]:text-muted-foreground [&_ol_li]:mb-1 [&_strong]:text-foreground [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_pre]:bg-muted [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:mb-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_table]:w-full [&_table]:border-collapse [&_table]:mb-4 [&_th]:border [&_th]:px-3 [&_th]:py-2 [&_th]:bg-muted [&_th]:text-left [&_th]:text-sm [&_th]:font-medium [&_td]:border [&_td]:px-3 [&_td]:py-2 [&_td]:text-sm [&_td]:text-muted-foreground [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground [&_hr]:my-8 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2">
          {renderMarkdown(post.content)}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-xl border bg-primary/5 p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">{tr ? 'Denemeye hazır mısınız?' : 'Ready to try it?'}</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {toolLink.label} — {tr ? 'ücretsiz, üyeliksiz, filigransız.' : 'free, no signup, no watermarks.'}
          </p>
          <Link
            to={toolLink.to}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {tr ? `${toolLink.label} aracını aç` : `Open ${toolLink.label}`} &rarr;
          </Link>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <div className="mt-12">
            <h3 className="text-lg font-semibold mb-4">{tr ? 'İlgili Yazılar' : 'Related Articles'}</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  className="rounded-lg border p-4 hover:shadow-md transition-shadow"
                >
                  <h4 className="text-sm font-medium leading-snug line-clamp-2 hover:text-primary">
                    {r.title}
                  </h4>
                  <p className="mt-1 text-xs text-muted-foreground">{r.readTime} {tr ? 'okuma' : 'read'}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}

/** Convert inline markdown (bold, code, links) to HTML */
function inlineMd(text: string): string {
  return text
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}

/** Simple markdown renderer; keeps every block in source order */
function renderMarkdown(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    // Code blocks
    if (line.startsWith('```')) {
      const lang = line.slice(3);
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(
        <pre key={`code-${i}`}>
          <code className={lang ? `language-${lang}` : ''}>
            {codeLines.join('\n')}
          </code>
        </pre>
      );
      continue;
    }

    // Unordered lists
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`}>
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: inlineMd(item) }} />
          ))}
        </ul>
      );
      continue;
    }

    // Ordered lists
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`}>
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: inlineMd(item) }} />
          ))}
        </ol>
      );
      continue;
    }

    // Tables
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = lines[i].trim();
        if (!row.startsWith('|---')) {
          rows.push(row.split('|').filter(Boolean).map((c) => c.trim()));
        }
        i++;
      }
      if (rows.length > 0) {
        const [header, ...body] = rows;
        elements.push(
          <table key={`table-${i}`}>
            <thead>
              <tr>{header.map((h, j) => <th key={j}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((row, j) => (
                <tr key={j}>{row.map((c, k) => <td key={k} dangerouslySetInnerHTML={{ __html: inlineMd(c) }} />)}</tr>
              ))}
            </tbody>
          </table>
        );
      }
      continue;
    }

    // Headings and paragraphs
    if (line.startsWith('### ')) {
      elements.push(<h3 key={`h3-${i}`}>{line.slice(4)}</h3>);
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={`h2-${i}`}>{line.slice(3)}</h2>);
    } else if (line) {
      elements.push(<p key={`p-${i}`} dangerouslySetInnerHTML={{ __html: inlineMd(line) }} />);
    }

    i++;
  }

  return <>{elements}</>;
}
