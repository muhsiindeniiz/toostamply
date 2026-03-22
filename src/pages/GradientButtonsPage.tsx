import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Copy, Code, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { gradientButtons } from '@/lib/gradientPresets';
import { GradientSubNav } from '@/components/gradient/GradientSubNav';

function getGradientCSS(colors: string[]) {
  return `linear-gradient(to right, ${colors[0]} 0%, ${colors[colors.length - 1]} 51%, ${colors[0]} 100%)`;
}

function getFullCode(colors: string[]) {
  const bg = getGradientCSS(colors);
  return `.btn-grad {
  background-image: ${bg};
}

.btn-grad {
  margin: 10px;
  padding: 15px 45px;
  text-align: center;
  text-transform: uppercase;
  transition: 0.5s;
  background-size: 200% auto;
  color: white;
  box-shadow: 0 0 20px #eee;
  border-radius: 10px;
  display: block;
  outline: none;
  border: none;
}

.btn-grad:hover {
  background-position: right center;
  color: #fff;
  text-decoration: none;
}`;
}

export default function GradientButtonsPage() {
  const [modal, setModal] = useState<{ name: string; colors: string[] } | null>(null);

  return (
    <>
      <Helmet>
        <title>Gradient Buttons — 200+ CSS Gradient Button Styles | TooStamply</title>
        <meta name="description" content="Browse 200+ beautiful CSS gradient buttons. Copy code with one click. Hover effects included." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/buttons" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Gradient Buttons — 200+ CSS Gradient Button Styles',
          description: 'Browse 200+ beautiful CSS gradient buttons. Copy code with one click. Hover effects included.',
          url: 'https://www.toostamply.com/gradient/buttons',
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        })}</script>
      </Helmet>

      <GradientSubNav />

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2">Gradient Buttons</h1>
        <p className="text-muted-foreground mb-6">200+ beautiful gradient button styles with hover effects</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {gradientButtons.map((btn, i) => {
            const bg = getGradientCSS(btn.colors);
            const cssCode = `background-image: ${bg};`;
            return (
              <div key={i} className="bg-card rounded-xl border p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium">{btn.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => {
                      navigator.clipboard.writeText(cssCode);
                      toast.success('CSS copied');
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Button preview */}
                <div className="flex justify-center mb-4">
                  <button
                    className="px-8 py-3 rounded-xl text-white font-medium uppercase text-sm tracking-wider transition-all duration-500 cursor-pointer"
                    style={{
                      backgroundImage: bg,
                      backgroundSize: '200% auto',
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.backgroundPosition = 'right center'; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.backgroundPosition = 'left center'; }}
                  >
                    {btn.name}
                  </button>
                </div>

                {/* Actions */}
                <div className="flex justify-between">
                  <Button variant="ghost" size="sm" className="text-xs" onClick={() => setModal(btn)}>
                    <Code className="h-3.5 w-3.5 mr-1" /> Show code
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                    onClick={() => {
                      navigator.clipboard.writeText(cssCode);
                      toast.success('CSS copied');
                    }}
                  >
                    <Copy className="h-3.5 w-3.5 mr-1" /> Copy CSS
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Code Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setModal(null)}>
          <div className="bg-background rounded-xl border shadow-2xl w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">{modal.name} — CSS Code</h3>
              <Button variant="ghost" size="icon" onClick={() => setModal(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-4">
              <pre className="bg-muted rounded-lg p-4 text-xs font-mono overflow-x-auto whitespace-pre-wrap">
                {getFullCode(modal.colors)}
              </pre>
              <Button
                className="w-full mt-3"
                onClick={() => {
                  navigator.clipboard.writeText(getFullCode(modal.colors));
                  toast.success('Full code copied');
                }}
              >
                <Copy className="h-4 w-4 mr-2" /> Copy full code
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
