import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { gradientPresets } from '@/lib/gradientPresets';
import { GradientSubNav } from '@/components/gradient/GradientSubNav';

type ViewType = 'linear-gradient' | 'linear-swatches' | 'angular-gradient' | 'angular-swatches';

const viewOptions: { value: ViewType; label: string }[] = [
  { value: 'linear-gradient', label: 'Linear Gradient' },
  { value: 'linear-swatches', label: 'Linear Swatches' },
  { value: 'angular-gradient', label: 'Angular Gradient' },
  { value: 'angular-swatches', label: 'Angular Swatches' },
];

export default function GrabientPage() {
  const [angle, setAngle] = useState(135);
  const [viewType, setViewType] = useState<ViewType>('linear-gradient');

  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  const getGradient = (stops: { hex: string; position: number }[]) => {
    const stopsStr = stops.map((s) => `${s.hex} ${s.position}%`).join(', ');
    if (viewType.startsWith('angular')) {
      return `conic-gradient(from ${angle}deg, ${stopsStr})`;
    }
    return `linear-gradient(${angle}deg, ${stopsStr})`;
  };

  return (
    <>
      <Helmet>
        <title>Grabient — Gradient Palettes & Swatches | TooStamply</title>
        <meta name="description" content="Beautiful gradient palettes with customizable angles and types. Linear, angular, swatches views." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/grabient" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Grabient — Gradient Palettes & Swatches',
          description: 'Beautiful gradient palettes with customizable angles and types. Linear, angular, swatches views.',
          url: 'https://www.toostamply.com/gradient/grabient',
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        })}</script>
      </Helmet>

      <GradientSubNav />

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Grabient</h1>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Angle selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Angle:</span>
            <div className="flex gap-1">
              {angles.map((a) => (
                <button
                  key={a}
                  onClick={() => setAngle(a)}
                  className={`w-8 h-8 rounded text-xs cursor-pointer ${
                    angle === a ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {a}°
                </button>
              ))}
            </div>
          </div>

          {/* View type */}
          <select
            value={viewType}
            onChange={(e) => setViewType(e.target.value as ViewType)}
            className="h-8 rounded-md border border-input px-3 text-sm"
          >
            {viewOptions.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gradientPresets.filter((p) => p.type === 'linear').map((preset) => {
            const css = getGradient(preset.stops);
            const isSwatches = viewType.includes('swatches');

            return (
              <div key={preset.id} className="group rounded-xl overflow-hidden border bg-card">
                {isSwatches ? (
                  <div className="flex h-32">
                    {preset.stops.map((s, i) => (
                      <div key={i} className="flex-1" style={{ backgroundColor: s.hex }} />
                    ))}
                  </div>
                ) : (
                  <div className="h-32" style={{ background: css }} />
                )}
                <div className="p-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{preset.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {preset.stops.map((s) => s.hex).join(' → ')}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => {
                      navigator.clipboard.writeText(`background: ${css};`);
                      toast.success('CSS copied');
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
