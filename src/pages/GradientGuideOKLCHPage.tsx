import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GradientGuideOKLCHPage() {
  return (
    <>
      <Helmet>
        <title>What Is OKLCH and Why It Makes Better CSS Gradients | TooStamply</title>
        <meta name="description" content="Learn why OKLCH color interpolation produces smoother, more vibrant CSS gradients than sRGB. Includes live examples and a free gradient generator." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/guide-oklch" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'What Is OKLCH and Why It Makes Better CSS Gradients',
          description: 'Learn why OKLCH color interpolation produces smoother, more vibrant CSS gradients than sRGB. Includes live examples and a free gradient generator.',
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/gradient/guide-oklch' },
        })}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          What Is OKLCH and Why It Makes Better CSS Gradients
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          If you have ever created a CSS gradient between two vibrant colors and watched it turn into a muddy gray in the
          middle, you have experienced the gray dead zone. This is the single biggest problem with CSS gradients on the web
          today, and OKLCH is the solution. This guide explains what causes the problem, how OKLCH fixes it, and how to use
          it in your CSS today.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">The Gray Dead Zone: Why CSS Gradients Look Muddy</h2>
          <p className="mb-3">
            When a browser renders a CSS gradient like <code className="bg-muted px-1.5 py-0.5 rounded text-sm">linear-gradient(90deg, #ff0000, #00ff00)</code>,
            it interpolates between the two colors using the sRGB color space. sRGB treats each channel (red, green, blue)
            independently and linearly mixes them. The problem is that sRGB is not perceptually uniform. When you mix
            saturated red and green in sRGB, the midpoint is a desaturated olive-brown, not the vibrant yellow a human eye
            would expect. The gradient passes through colors that have lower perceived saturation and lightness than the
            endpoints.
          </p>
          <p className="mb-3">
            This happens because sRGB was designed for CRT monitors in the 1990s. It encodes light intensity, not human
            color perception. Two colors that are numerically equidistant in sRGB can look dramatically different to the
            human eye. The result: gradients that look washed out, gray, or muddy in the transition zone between two
            otherwise beautiful colors.
          </p>
          <p>
            The effect is most visible when transitioning between complementary colors (red to cyan, blue to yellow,
            purple to green) or between any two highly saturated colors that are far apart on the color wheel. The more
            chromatic distance between the stops, the worse the gray dead zone becomes.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How OKLCH and OKLab Solve the Problem</h2>
          <p className="mb-3">
            OKLCH is a perceptually uniform color space designed by Bjorn Ottosson in 2020. Unlike sRGB, OKLCH encodes
            colors in a way that matches how humans actually see color differences. The three channels are Lightness (L),
            Chroma (C, similar to saturation), and Hue (H, the color angle). When you interpolate between two colors in
            OKLCH, each of these three perceptual properties transitions smoothly and independently.
          </p>
          <p className="mb-3">
            The key insight is that OKLCH keeps chroma (saturation) high throughout the transition. Instead of passing
            through the desaturated center of the color space like sRGB does, OKLCH interpolation travels along the outer
            edge of the color gamut, maintaining vibrancy. A gradient from red to green in OKLCH passes through vivid
            yellow, not muddy brown.
          </p>
          <p>
            OKLab is the rectangular coordinate version of the same color space (L, a, b channels instead of L, C, H).
            Both produce similar results for gradients, but OKLCH is generally preferred because it gives you direct
            control over the hue path, which matters when transitioning between colors on opposite sides of the hue wheel.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">OKLCH vs HSL: Which Is Better for Gradients?</h2>
          <p className="mb-3">
            HSL (Hue, Saturation, Lightness) was the first widely available alternative to sRGB for gradient interpolation.
            While HSL does a better job than sRGB at avoiding the gray dead zone — because it interpolates hue as an
            angle — it has its own problems. HSL is not perceptually uniform. Two colors with the same HSL lightness
            value can look dramatically different in perceived brightness. Yellow at 50% lightness looks much brighter
            than blue at 50% lightness, even though HSL says they are equal.
          </p>
          <p className="mb-3">
            This means HSL gradients can have unexpected brightness bumps or dips. A gradient from a dark blue to a
            light yellow might suddenly become very bright in the green area, even though the lightness values are
            transitioning linearly. OKLCH avoids this entirely because its lightness channel is calibrated to match
            human perception. Equal lightness values in OKLCH actually look equally bright.
          </p>
          <p>
            For most use cases, OKLCH produces the best results. Use HSL only if you specifically need the hue transition
            to follow the HSL color wheel exactly, which is rare outside of artistic or educational applications.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Using color-mix() in OKLCH in Modern CSS</h2>
          <p className="mb-3">
            Modern browsers now support native OKLCH interpolation in CSS gradients using the <code className="bg-muted px-1.5 py-0.5 rounded text-sm">in oklch</code> syntax:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`background: linear-gradient(in oklch, 135deg, #ff0000, #00ff00);
background: radial-gradient(in oklch, circle, #6366f1, #ec4899);`}
          </pre>
          <p className="mb-3">
            You can also control the hue interpolation path to avoid unexpected color shifts when transitioning between
            colors on opposite sides of the hue wheel:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`background: linear-gradient(in oklch shorter hue, 135deg, #ff0000, #0000ff);
background: linear-gradient(in oklch longer hue, 135deg, #ff0000, #0000ff);`}
          </pre>
          <p>
            The <code className="bg-muted px-1.5 py-0.5 rounded text-sm">shorter</code> keyword takes the shortest arc
            around the hue wheel, while <code className="bg-muted px-1.5 py-0.5 rounded text-sm">longer</code> takes the
            longest arc, passing through more colors. The default is <code className="bg-muted px-1.5 py-0.5 rounded text-sm">shorter</code>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Browser Support and Fallback Strategies</h2>
          <p className="mb-3">
            As of 2025, the <code className="bg-muted px-1.5 py-0.5 rounded text-sm">in oklch</code> syntax is supported
            in Chrome 111+, Safari 16.2+, Firefox 113+, and Edge 111+. This covers approximately 88% of global browser
            traffic. However, older browsers and some corporate environments may still use versions that do not support it.
          </p>
          <p className="mb-3">
            The recommended fallback strategy is to generate multiple intermediate color stops in sRGB that approximate
            the OKLCH interpolation. Our gradient generator does this automatically: it computes 12 intermediate stops
            using OKLCH math, then outputs those stops as plain hex colors in the CSS gradient. Every browser can render
            these hex stops, so the gradient looks nearly identical to the native OKLCH version.
          </p>
          <p className="mb-6">
            For production use, include both: the modern <code className="bg-muted px-1.5 py-0.5 rounded text-sm">in oklch</code> version
            first (which modern browsers will use), followed by the multi-stop fallback that older browsers will use.
            Our tool generates both automatically.
          </p>
          <Link to="/gradient">
            <Button size="lg">
              Try the gradient generator
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>
      </article>
    </>
  );
}
