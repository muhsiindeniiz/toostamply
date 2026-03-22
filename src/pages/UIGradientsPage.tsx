import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, ChevronRight, Copy, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { uiGradients } from '@/lib/gradientPresets';
import { GradientSubNav } from '@/components/gradient/GradientSubNav';

export default function UIGradientsPage() {
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [reversed, setReversed] = useState(false);

  const current = uiGradients[index];
  const colors = reversed ? [...current.colors].reverse() : current.colors;
  const css = `linear-gradient(135deg, ${colors.join(', ')})`;
  const colorStr = colors.join(' → ');

  const prev = () => setIndex((i) => (i - 1 + uiGradients.length) % uiGradients.length);
  const next = () => setIndex((i) => (i + 1) % uiGradients.length);

  const handleCopy = () => {
    navigator.clipboard.writeText(`background: ${css};`);
    toast.success('CSS copied');
  };

  return (
    <>
      <Helmet>
        <title>UI Gradients — Beautiful Color Gradients for Design | TooStamply</title>
        <meta name="description" content="Browse hundreds of beautiful UI gradients. Copy CSS code instantly. Free, no signup required." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/ui-gradients" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'UI Gradients — Beautiful Color Gradients for Design',
          description: 'Browse hundreds of beautiful UI gradients. Copy CSS code instantly. Free, no signup required.',
          url: 'https://www.toostamply.com/gradient/ui-gradients',
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        })}</script>
      </Helmet>

      <GradientSubNav />

      {/* Hero preview */}
      {!showAll && (
        <div className="relative" style={{ height: '70vh', background: css }}>
          {/* Color display */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/90 text-sm font-mono bg-black/20 backdrop-blur rounded-full px-4 py-1.5">
            {colorStr}
          </div>

          {/* Name */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white text-3xl font-bold">
            {current.name}
          </div>

          {/* Navigation arrows */}
          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 cursor-pointer">
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 cursor-pointer">
            <ChevronRight className="h-8 w-8" />
          </button>

          {/* Actions */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setReversed(!reversed)} className="bg-white/10 border-white/20 text-white backdrop-blur">
              <RotateCw className="h-3.5 w-3.5 mr-1" /> Reverse
            </Button>
            <Button variant="outline" size="sm" onClick={handleCopy} className="bg-white/10 border-white/20 text-white backdrop-blur">
              <Copy className="h-3.5 w-3.5 mr-1" /> Copy CSS
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowAll(true)} className="bg-white/10 border-white/20 text-white backdrop-blur">
              Show all gradients
            </Button>
          </div>
        </div>
      )}

      {/* All gradients grid */}
      {showAll && (
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">All UI Gradients</h2>
            <Button variant="ghost" onClick={() => setShowAll(false)}>Back to preview</Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {uiGradients.map((g, i) => (
              <button
                key={i}
                onClick={() => { setIndex(i); setShowAll(false); }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                style={{ background: `linear-gradient(135deg, ${g.colors.join(', ')})` }}
              >
                <span className="absolute bottom-0 inset-x-0 bg-black/40 text-white text-xs px-2 py-1.5 font-medium">
                  {g.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
