import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GradientGuideMeshPage() {
  return (
    <>
      <Helmet>
        <title>CSS Mesh Gradient Generator — How to Create Blurry Figma-Style Backgrounds | TooStamply</title>
        <meta name="description" content="Step-by-step guide to creating mesh gradients for web. Includes a free mesh gradient generator and explains the SVG and CSS techniques used." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/guide-mesh" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'CSS Mesh Gradient Generator — How to Create Blurry Figma-Style Backgrounds',
          description: 'Step-by-step guide to creating mesh gradients for web. Includes a free mesh gradient generator and explains the SVG and CSS techniques used.',
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/gradient/guide-mesh' },
        })}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          How to Create Blurry Figma-Style Mesh Gradient Backgrounds
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Mesh gradients are the blurry, multi-color backgrounds that have taken over modern UI design. You see them in
          Apple's marketing, Figma's interface, Linear's landing page, and hundreds of startup websites. Unlike traditional
          linear or radial gradients, mesh gradients blend multiple colors at arbitrary positions across a surface, creating
          an organic, fluid feel that cannot be achieved with standard CSS gradients alone. This guide explains what they
          are, how they work, and exactly how to create them for the web.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">What Are Mesh Gradients and Why They're Trending</h2>
          <p className="mb-3">
            A mesh gradient is a gradient defined by a grid of control points, where each point has a position and a color.
            The gradient is computed by interpolating between these control points in two dimensions, with optional blur
            applied to soften the transitions. The result is a soft, organic color field that feels natural and three-dimensional.
          </p>
          <p className="mb-3">
            The trend started when Apple began using mesh gradients extensively in macOS Big Sur and iOS 14. Figma added
            a mesh gradient tool in 2021. Since then, they have become the default background style for modern SaaS landing
            pages, glass-morphism UIs, and premium brand identities. The organic quality of mesh gradients conveys a sense
            of depth and sophistication that flat colors and simple linear gradients cannot match.
          </p>
          <p>
            The challenge is that CSS has no native mesh gradient property. Creating mesh gradients for the web requires
            creative workarounds using multiple radial gradients, SVG filters, or canvas rendering. Each approach has
            trade-offs in terms of quality, performance, and compatibility.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How Figma's Mesh Gradient Tool Works</h2>
          <p className="mb-3">
            In Figma, mesh gradients are rendered using a technique called bilinear interpolation across a control point
            grid. The designer places color points anywhere on the canvas, and Figma computes the color at every pixel by
            blending the nearby control points using distance-weighted interpolation. The closer a pixel is to a control
            point, the more that point's color influences the result.
          </p>
          <p className="mb-3">
            Figma then applies a Gaussian blur to smooth out the transitions between control points. The blur radius
            controls how soft or sharp the color boundaries are. A high blur (60-80) produces the classic smooth mesh
            look, while a low blur (10-20) creates more defined color regions with visible boundaries.
          </p>
          <p>
            The key to good mesh gradients in Figma is color harmony. The best mesh gradients use analogous colors (colors
            that are close on the color wheel) with one or two accent colors for contrast. Using too many contrasting
            colors creates a chaotic result. The grid size also matters: 3x3 grids are the most common, providing enough
            complexity for interesting patterns without overwhelming visual noise.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">CSS Radial-Gradient Layer Approach</h2>
          <p className="mb-3">
            The most widely used technique for mesh gradients in CSS is stacking multiple radial gradients. Each control
            point becomes a radial-gradient layer positioned at that point's coordinates, with the point's color at the
            center fading to transparent at the edges:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`.mesh-gradient {
  background:
    radial-gradient(at 20% 30%, #6366f1 0%, transparent 60%),
    radial-gradient(at 80% 20%, #ec4899 0%, transparent 60%),
    radial-gradient(at 50% 80%, #f59e0b 0%, transparent 60%),
    radial-gradient(at 30% 60%, #10b981 0%, transparent 60%);
  background-color: #1a1a2e;
}`}</pre>
          <p>
            This approach works in all browsers, is lightweight, and requires no JavaScript. The limitation is that the
            gradients are circular and the overlap blending is additive, which can produce unexpected brightness in areas
            where multiple gradients overlap. Adjusting the opacity and transparent fade distance for each layer helps
            control this.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">The SVG feGaussianBlur Approach</h2>
          <p className="mb-3">
            For higher quality mesh gradients, SVG filters provide more control. The technique is to create large colored
            circles positioned at the control points, then apply an SVG feGaussianBlur filter to blend them together:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`<svg viewBox="0 0 1200 630">
  <defs>
    <filter id="blur">
      <feGaussianBlur stdDeviation="80"/>
    </filter>
  </defs>
  <rect width="1200" height="630" fill="#1a1a2e"/>
  <g filter="url(#blur)">
    <circle cx="240" cy="190" r="300" fill="#6366f1" opacity="0.8"/>
    <circle cx="960" cy="130" r="300" fill="#ec4899" opacity="0.8"/>
    <circle cx="600" cy="500" r="300" fill="#f59e0b" opacity="0.8"/>
  </g>
</svg>`}</pre>
          <p>
            The SVG approach produces smoother results than CSS radial gradients because the Gaussian blur operates on the
            entire composited layer rather than individual gradient circles. It also gives you direct control over the
            blur radius, circle sizes, and opacity. The SVG can be used as a background-image, embedded inline, or
            exported as a standalone image.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">When to Use SVG vs CSS vs Static PNG</h2>
          <p className="mb-3">
            Use the CSS radial-gradient approach when you need a lightweight, code-only solution that works everywhere
            and you don't need pixel-perfect quality. It is the best choice for hero backgrounds, card backgrounds, and
            any context where slight imperfections are acceptable.
          </p>
          <p className="mb-3">
            Use the SVG approach when you need high-quality output, want to export the gradient as an image file, or need
            precise control over the blur and blending. SVG is also the better choice when the gradient will be viewed at
            large sizes (full-screen backgrounds) where the CSS approach might show visible banding.
          </p>
          <p className="mb-6">
            Use a static PNG or WebP only when performance is critical and the gradient does not need to be responsive.
            A 1920x1080 PNG of a mesh gradient is typically 50-200KB after compression. This is larger than the CSS or
            SVG approach but renders faster because the browser does not need to compute the gradient — it just displays
            the image. Use responsive image techniques (srcset) to serve appropriate sizes.
          </p>
          <Link to="/gradient">
            <Button size="lg">
              Create a mesh gradient
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>
      </article>
    </>
  );
}
