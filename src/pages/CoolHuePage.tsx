import { Helmet } from 'react-helmet-async';
import { Copy, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { coolHueGradients } from '@/lib/gradientPresets';
import { GradientSubNav } from '@/components/gradient/GradientSubNav';

export default function CoolHuePage() {
  return (
    <>
      <Helmet>
        <title>CoolHue — 120 Cool Color Gradients | TooStamply</title>
        <meta name="description" content="120 beautiful cool-toned gradients. Copy CSS3 code with one click or download as PNG." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/coolhue" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'CoolHue — 120 Cool Color Gradients',
          description: '120 beautiful cool-toned gradients. Copy CSS3 code with one click or download as PNG.',
          url: 'https://www.toostamply.com/gradient/coolhue',
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        })}</script>
      </Helmet>

      <GradientSubNav />

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2">CoolHue</h1>
        <p className="text-muted-foreground mb-6">120 cool color gradients for your designs</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {coolHueGradients.map((g) => {
            const css = `linear-gradient(${g.deg}deg, ${g.colors.join(', ')})`;
            return (
              <div key={g.id} className="group bg-card rounded-xl overflow-hidden border">
                {/* Preview */}
                <div className="aspect-[4/3] relative" style={{ background: css }}>
                  <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 bg-black/30 text-white hover:bg-black/50 hover:text-white"
                      onClick={() => {
                        navigator.clipboard.writeText(`background: ${css};`);
                        toast.success('CSS3 code copied');
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 bg-black/30 text-white hover:bg-black/50 hover:text-white"
                      onClick={() => {
                        const canvas = document.createElement('canvas');
                        canvas.width = 600; canvas.height = 400;
                        const ctx = canvas.getContext('2d');
                        if (ctx) {
                          const grad = ctx.createLinearGradient(0, 0, 600, 400);
                          g.colors.forEach((c, i) => grad.addColorStop(i / (g.colors.length - 1), c));
                          ctx.fillStyle = grad;
                          ctx.fillRect(0, 0, 600, 400);
                          const a = document.createElement('a');
                          a.href = canvas.toDataURL('image/png');
                          a.download = `coolhue-${g.id}.png`;
                          a.click();
                        }
                      }}
                    >
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Colors */}
                <div className="p-2.5 space-y-0.5">
                  {g.colors.map((c, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full border" style={{ backgroundColor: c }} />
                      <span className="text-[11px] font-mono text-muted-foreground">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
