import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, QrCode, Pen, Palette, FileText, Blend } from 'lucide-react';
import { blogPosts, type BlogPost } from '@/lib/blogPosts';

const categoryInfo: Record<BlogPost['category'], { label: string; icon: typeof QrCode; color: string }> = {
  qr: { label: 'QR Code', icon: QrCode, color: 'text-blue-600 bg-blue-50' },
  signature: { label: 'Email Signature', icon: Pen, color: 'text-purple-600 bg-purple-50' },
  palette: { label: 'Color Palette', icon: Palette, color: 'text-green-600 bg-green-50' },
  invoice: { label: 'Invoice', icon: FileText, color: 'text-orange-600 bg-orange-50' },
  gradient: { label: 'CSS Gradient', icon: Blend, color: 'text-pink-600 bg-pink-50' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'TooStamply Blog',
  url: 'https://www.toostamply.com/blog',
  description: 'Guides, tutorials, and tips for QR codes, email signatures, color palettes, invoices, and CSS gradients.',
  publisher: {
    '@type': 'Organization',
    name: 'TooStamply',
    url: 'https://www.toostamply.com',
  },
};

export default function BlogPage() {
  return (
    <>
      <Helmet>
        <title>Blog — Free Tool Guides & Tutorials | TooStamply</title>
        <meta
          name="description"
          content="Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients. Free tools and tips for developers and designers."
        />
        <link rel="canonical" href="https://www.toostamply.com/blog" />
        <meta property="og:title" content="TooStamply Blog — Free Tool Guides" />
        <meta property="og:url" content="https://www.toostamply.com/blog" />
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
          {blogPosts.map((post) => {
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
      </div>
    </>
  );
}
