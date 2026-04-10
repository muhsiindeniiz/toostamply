import { Link, useSearchParams, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, QrCode, Pen, Palette, FileText, Blend, ChevronLeft, ChevronRight } from 'lucide-react';
import { getPaginatedPosts, getTotalBlogPages, type BlogPost } from '@/lib/blogPosts';

const categoryInfo: Record<BlogPost['category'], { label: string; icon: typeof QrCode; color: string }> = {
  qr: { label: 'QR Code', icon: QrCode, color: 'text-blue-600 bg-blue-50' },
  signature: { label: 'Email Signature', icon: Pen, color: 'text-purple-600 bg-purple-50' },
  palette: { label: 'Color Palette', icon: Palette, color: 'text-green-600 bg-green-50' },
  invoice: { label: 'Invoice', icon: FileText, color: 'text-orange-600 bg-orange-50' },
  gradient: { label: 'CSS Gradient', icon: Blend, color: 'text-pink-600 bg-pink-50' },
};

const BASE = 'https://www.toostamply.com';

function pageUrl(p: number) {
  return p === 1 ? '/blog' : `/blog/page/${p}`;
}

export default function BlogPage() {
  const [searchParams] = useSearchParams();
  const { page: pageParam } = useParams<{ page?: string }>();

  // Support both /blog/page/2 (path param) and /blog?page=2 (query string, legacy)
  const rawPage = pageParam ? Number(pageParam) : Number(searchParams.get('page')) || 1;
  const page = Math.max(1, rawPage);
  const totalPages = getTotalBlogPages();
  const safePage = Math.min(page, totalPages);
  const { posts } = getPaginatedPosts(safePage);

  const canonical = safePage === 1
    ? `${BASE}/blog`
    : `${BASE}/blog/page/${safePage}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'TooStamply Blog — Free Tool Guides & Tutorials',
    url: `${BASE}/blog`,
    description: 'Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'TooStamply',
      url: BASE,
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
    inLanguage: 'en-US',
  };

  return (
    <>
      <Helmet>
        <title>{safePage === 1 ? 'Blog — Free Tool Guides & Tutorials | TooStamply' : `Blog — Page ${safePage} | TooStamply`}</title>
        <meta
          name="description"
          content="Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients. Free tools and tips for developers and designers."
        />
        <link rel="canonical" href={canonical} />
        {safePage > 1 && (
          <link rel="prev" href={safePage === 2 ? `${BASE}/blog` : `${BASE}/blog/page/${safePage - 1}`} />
        )}
        {safePage < totalPages && (
          <link rel="next" href={`${BASE}/blog/page/${safePage + 1}`} />
        )}
        <meta property="og:title" content="TooStamply Blog — Free Tool Guides" />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${BASE}/toostamply-og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="TooStamply Blog — Free Tool Guides" />
        <meta name="twitter:description" content="Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients." />
        <meta name="twitter:image" content={`${BASE}/toostamply-og.png`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Blog
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Guides, tutorials, and best practices for creating QR codes, email
            signatures, color palettes, invoices, and CSS gradients.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const cat = categoryInfo[post.category];
            const Icon = cat.icon;
            return (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group rounded-xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/30"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cat.color}`}>
                    <Icon className="h-3 w-3" />
                    {cat.label}
                  </span>
                </div>

                <h2 className="font-semibold text-base leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h2>

                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {post.description}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Blog pagination" className="mt-12 flex items-center justify-center gap-2">
            {safePage > 1 ? (
              <Link
                to={pageUrl(safePage - 1)}
                className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-accent transition-colors"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium text-muted-foreground opacity-50 cursor-not-allowed">
                <ChevronLeft className="h-4 w-4" />
                Previous
              </span>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                to={pageUrl(p)}
                className={`inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition-colors min-w-10 ${
                  p === safePage
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'hover:bg-accent'
                }`}
                aria-label={`Page ${p}`}
                aria-current={p === safePage ? 'page' : undefined}
              >
                {p}
              </Link>
            ))}

            {safePage < totalPages ? (
              <Link
                to={pageUrl(safePage + 1)}
                className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-accent transition-colors"
                aria-label="Next page"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium text-muted-foreground opacity-50 cursor-not-allowed">
                Next
                <ChevronRight className="h-4 w-4" />
              </span>
            )}
          </nav>
        )}
      </div>
    </>
  );
}
