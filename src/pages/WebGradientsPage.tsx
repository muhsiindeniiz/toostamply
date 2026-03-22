import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { Copy, Download, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { webGradients } from '@/lib/gradientPresets';
import { GradientSubNav } from '@/components/gradient/GradientSubNav';

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function getCSS(g: typeof webGradients[0]) {
  const stops = g.colors.map((c) => `${c.hex} ${c.pos}%`).join(', ');
  return `linear-gradient(${g.deg}deg, ${stops})`;
}

// ── Detail view ──
function WebGradientDetail({ gradient }: { gradient: typeof webGradients[0] }) {
  const css = getCSS(gradient);
  const cssCode = `background-image: ${css};`;

  const similar = webGradients
    .filter((g) => g.name !== gradient.name)
    .slice(0, 6);

  return (
    <div>
      {/* Full-width preview */}
      <div className="w-full" style={{ height: '50vh', background: css }} />

      <div className="max-w-5xl mx-auto p-6">
        {/* Back button */}
        <Link to="/gradient/web-gradients" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to all gradients
        </Link>

        {/* Color palette */}
        <div className="flex gap-2 mb-4">
          {gradient.colors.map((c, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded border" style={{ backgroundColor: c.hex }} />
              <div>
                <div className="text-xs font-mono">{c.hex}</div>
                <div className="text-[10px] text-muted-foreground">
                  rgb({parseInt(c.hex.slice(1, 3), 16)}, {parseInt(c.hex.slice(3, 5), 16)}, {parseInt(c.hex.slice(5, 7), 16)})
                </div>
              </div>
            </div>
          ))}
          <Button variant="ghost" size="sm" className="ml-auto" onClick={() => { navigator.clipboard.writeText(cssCode); toast.success('CSS copied'); }}>
            <Copy className="h-3.5 w-3.5 mr-1" /> Copy CSS
          </Button>
        </div>

        {/* CSS code */}
        <pre className="bg-muted rounded-lg p-4 text-xs font-mono mb-6 overflow-x-auto">
          {cssCode}
        </pre>

        {/* Description */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">{gradient.name} Gradient</h1>
          <p className="text-muted-foreground text-sm">
            {gradient.description || `${gradient.name} is a linear CSS gradient built from ${gradient.colors.length} colors: ${gradient.colors.map((c) => c.hex).join(', ')}. It works well for hero sections, UI surfaces, marketing pages, and subtle background treatments. Use the palette table above to grab exact HEX and RGB values, then copy the raw CSS snippet and drop it straight into your project.`}
          </p>
        </div>

        {/* Related */}
        <h2 className="text-lg font-semibold mb-3">Related Gradients</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {similar.map((g, i) => (
            <Link
              key={i}
              to={`/gradient/web-gradients/${slugify(g.name)}`}
              className="group rounded-xl overflow-hidden border hover:ring-2 hover:ring-primary/50 transition-all"
            >
              <div className="h-24" style={{ background: getCSS(g) }} />
              <div className="p-2 text-xs font-medium">{g.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── List view ──
export default function WebGradientsPage() {
  const params = useParams<{ slug?: string }>();

  // If we have a slug param, show detail
  if (params.slug) {
    const gradient = webGradients.find((g) => slugify(g.name) === params.slug);
    if (gradient) return (
      <>
        <Helmet>
          <title>{gradient.name} Gradient — CSS Code & Preview | TooStamply</title>
          <meta name="description" content={`${gradient.name} CSS gradient. Copy the code and use it in your project.`} />
        </Helmet>
        <GradientSubNav />
        <WebGradientDetail gradient={gradient} />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Web Gradients — 200+ Free CSS Gradients | TooStamply</title>
        <meta name="description" content="Collection of 200+ beautiful web gradients. Copy CSS code with one click. Free for personal and commercial use." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/web-gradients" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Web Gradients — 200+ Free CSS Gradients',
          description: 'Collection of 200+ beautiful web gradients. Copy CSS code with one click. Free for personal and commercial use.',
          url: 'https://www.toostamply.com/gradient/web-gradients',
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        })}</script>
      </Helmet>

      <GradientSubNav />

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2">Web Gradients</h1>
        <p className="text-muted-foreground mb-6">200+ beautiful gradient cards for your projects</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {webGradients.map((g, i) => {
            const css = getCSS(g);
            const cssCode = `background-image: ${css};`;
            return (
              <Link
                key={i}
                to={`/gradient/web-gradients/${slugify(g.name)}`}
                className="group bg-card rounded-xl overflow-hidden border hover:shadow-lg transition-all"
              >
                <div className="p-4 flex items-center justify-between">
                  <span className="text-sm font-medium">{g.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const a = document.createElement('a');
                      const canvas = document.createElement('canvas');
                      canvas.width = 600; canvas.height = 400;
                      const ctx = canvas.getContext('2d');
                      if (ctx) {
                        const grad = ctx.createLinearGradient(0, 0, 600, 400);
                        g.colors.forEach((c) => grad.addColorStop(c.pos / 100, c.hex));
                        ctx.fillStyle = grad;
                        ctx.fillRect(0, 0, 600, 400);
                        a.href = canvas.toDataURL('image/png');
                        a.download = `${g.name}.png`;
                        a.click();
                      }
                    }}
                  >
                    <Download className="h-3 w-3" />
                  </Button>
                </div>

                {/* Gradient circle + colors */}
                <div className="px-4 pb-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full shrink-0" style={{ background: css }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-mono text-muted-foreground truncate">
                      {g.colors.map((c) => c.hex).join('→')}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs shrink-0"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigator.clipboard.writeText(cssCode);
                      toast.success('CSS copied');
                    }}
                  >
                    <Copy className="h-3 w-3 mr-1" /> Copy CSS
                  </Button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
