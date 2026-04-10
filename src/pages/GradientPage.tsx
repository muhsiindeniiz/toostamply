import { useMemo, useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { ToolDiscoveryBanner } from '@/components/layout/ToolDiscoveryBanner';
import { Share2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { useGradientState } from '@/hooks/useGradientState';
import { GradientTypeTabs } from '@/components/gradient/GradientTypeTabs';
import { GradientSubNav } from '@/components/gradient/GradientSubNav';
import { ColorStopsBar } from '@/components/gradient/ColorStopsBar';
import { ColorStopEditor } from '@/components/gradient/ColorStopEditor';
import { InterpolationControls } from '@/components/gradient/InterpolationControls';
import { LinearControls } from '@/components/gradient/controls/LinearControls';
import { RadialControls } from '@/components/gradient/controls/RadialControls';
import { ConicControls } from '@/components/gradient/controls/ConicControls';
import { MeshControls } from '@/components/gradient/controls/MeshControls';
import { AnimatedControls } from '@/components/gradient/controls/AnimatedControls';
import { GradientPreviewArea } from '@/components/gradient/preview/GradientPreviewArea';
import { GradientExportPanel } from '@/components/gradient/export/GradientExportPanel';
import { GradientPresetGallery } from '@/components/gradient/presets/GradientPresetGallery';
import {
  computeInterpolatedStops,
  generateGradientCSS,
  generateLinearCSS,
  generateAnimatedCSS,
  generateMeshSVG,
} from '@/lib/gradientCompute';
import { getShareURL } from '@/lib/gradientShare';
import type { GradientState, ColorStop } from '@/types/gradient';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply CSS Gradient Generator',
  description: 'Free CSS gradient generator — visual editor for linear, radial, conic, mesh, and animated gradients. 150+ curated presets. Export to CSS, Tailwind v3/v4, SCSS.',
  url: 'https://www.toostamply.com/gradient',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  image: 'https://www.toostamply.com/toostamply-og.png',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    'Linear, radial, conic, mesh, and animated gradient types',
    'Visual editor with live preview',
    'OKLCH and OKLab color interpolation',
    'Custom color stops with precise positioning',
    '150+ curated gradient presets',
    'Export to CSS, Tailwind v3, Tailwind v4 @theme, SCSS',
    'One-click copy to clipboard',
    'Shareable gradient URLs',
    'No signup required',
    'No watermark',
  ],
  provider: {
    '@type': 'Organization',
    name: 'TooStamply',
    url: 'https://www.toostamply.com',
  },
};

export default function GradientPage() {
  const { state, update } = useGradientState();
  const [selectedStopId, setSelectedStopId] = useState<string | null>(state.stops[0]?.id ?? null);

  // Computed intermediate stops
  const computedStops = useMemo(
    () => computeInterpolatedStops(state.stops, state.colorSpace, state.huePath, state.steps),
    [state.stops, state.colorSpace, state.huePath, state.steps]
  );
  const srgbStops = useMemo(
    () => computeInterpolatedStops(state.stops, 'srgb', 'shorter', state.steps),
    [state.stops, state.steps]
  );

  const gradientCSS = useMemo(
    () => generateGradientCSS(state, computedStops),
    [state, computedStops]
  );
  const srgbCSS = useMemo(
    () => generateLinearCSS({ ...state, angle: 90 } as GradientState, srgbStops),
    [state, srgbStops]
  );
  const selectedCSS = useMemo(
    () => generateLinearCSS({ ...state, angle: 90 } as GradientState, computedStops),
    [state, computedStops]
  );

  const animationCSS = useMemo(
    () => state.type === 'animated' ? generateAnimatedCSS(state) : undefined,
    [state]
  );
  const meshSVG = useMemo(
    () => state.type === 'mesh' ? generateMeshSVG(state.meshPoints, state.meshBlur) : undefined,
    [state.type, state.meshPoints, state.meshBlur]
  );

  const selectedStop = state.stops.find((s) => s.id === selectedStopId) ?? null;

  const handleAddStop = useCallback((position: number) => {
    const newStop: ColorStop = {
      id: crypto.randomUUID(),
      hex: '#888888',
      position,
      opacity: 100,
      easing: 'linear',
      bezierP1: { x: 0.42, y: 0 },
      bezierP2: { x: 0.58, y: 1 },
    };
    update({ stops: [...state.stops, newStop].sort((a, b) => a.position - b.position) });
    setSelectedStopId(newStop.id);
  }, [state.stops, update]);

  const handleUpdateStop = useCallback((partial: Partial<ColorStop>) => {
    if (!selectedStopId) return;
    update({
      stops: state.stops.map((s) => s.id === selectedStopId ? { ...s, ...partial } : s),
    });
  }, [selectedStopId, state.stops, update]);

  const handleRemoveStop = useCallback((id: string) => {
    if (state.stops.length <= 2) return;
    update({ stops: state.stops.filter((s) => s.id !== id) });
    setSelectedStopId(state.stops[0]?.id ?? null);
  }, [state.stops, update]);

  const handleUpdatePosition = useCallback((id: string, position: number) => {
    update({
      stops: state.stops.map((s) => s.id === id ? { ...s, position } : s),
    });
  }, [state.stops, update]);

  const handleShare = () => {
    const url = getShareURL(state);
    navigator.clipboard.writeText(url);
    toast.success('Link copied — share to recreate this gradient instantly');
  };

  const handleLoadPreset = useCallback((preset: Partial<GradientState>) => {
    update(preset);
    if (preset.stops && preset.stops.length > 0) {
      setSelectedStopId(preset.stops[0].id);
    }
  }, [update]);

  return (
    <>
      <Helmet>
        <title>Free CSS Gradient Generator — Linear, Radial, Conic, Mesh & Animated | TooStamply</title>
        <meta name="description" content="Free CSS gradient generator. Create linear, radial, conic, and mesh gradients with OKLCH color interpolation. Export to CSS, Tailwind, SCSS, SVG and PNG. No signup." />
        <meta name="keywords" content="css gradient generator, css gradient, gradient generator, linear gradient generator, radial gradient generator, tailwind gradient generator, background gradient generator, free gradient generator" />
        <link rel="canonical" href="https://www.toostamply.com/gradient" />
        <meta property="og:title" content="Free CSS Gradient Generator — All Types, All Exports | TooStamply" />
        <meta property="og:description" content="Linear, radial, conic, and mesh gradients with OKLCH interpolation. Export to CSS, Tailwind v4, SCSS, SVG, PNG. Free, no signup." />
        <meta property="og:url" content="https://www.toostamply.com/gradient" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.toostamply.com/toostamply-og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free CSS Gradient Generator — All Types, All Exports | TooStamply" />
        <meta name="twitter:description" content="Linear, radial, conic, and mesh gradients with OKLCH interpolation. Export to CSS, Tailwind v4, SCSS, SVG, PNG. Free, no signup." />
        <meta name="twitter:image" content="https://www.toostamply.com/toostamply-og.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Top bar */}
      <div className="border-b px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <GradientTypeTabs active={state.type} onChange={(type) => update({ type })} />
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={handleShare} className="text-xs">
              <Share2 className="h-3.5 w-3.5 mr-1" /> Share
            </Button>
            <Button variant="ghost" size="sm" className="text-xs" onClick={() => toast.success('Saved to history')}>
              <Save className="h-3.5 w-3.5 mr-1" /> Save
            </Button>
          </div>
        </div>
      </div>

      <GradientSubNav />

      {/* Desktop two-panel */}
      <div className="hidden lg:flex max-w-7xl mx-auto">
        <aside className="w-[400px] shrink-0 border-r sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4 space-y-4">
          {/* Color stops bar */}
          <ColorStopsBar
            stops={state.stops}
            selectedId={selectedStopId}
            gradientCSS={state.type === 'mesh' ? 'linear-gradient(90deg, #666, #999)' : gradientCSS}
            onSelect={setSelectedStopId}
            onUpdatePosition={handleUpdatePosition}
            onAdd={handleAddStop}
            onRemove={handleRemoveStop}
          />

          {selectedStop && (
            <ColorStopEditor stop={selectedStop} onUpdate={handleUpdateStop} />
          )}

          <Separator />

          <InterpolationControls state={state} update={update} srgbCSS={srgbCSS} selectedCSS={selectedCSS} />

          <Separator />

          {/* Type-specific controls */}
          {state.type === 'linear' && <LinearControls state={state} update={update} />}
          {state.type === 'radial' && <RadialControls state={state} update={update} />}
          {state.type === 'conic' && <ConicControls state={state} update={update} />}
          {state.type === 'mesh' && <MeshControls state={state} update={update} />}
          {state.type === 'animated' && (
            <>
              <LinearControls state={state} update={update} />
              <Separator />
              <AnimatedControls state={state} update={update} />
            </>
          )}
        </aside>

        <div className="flex-1 min-w-0 p-6 space-y-6">
          <GradientPreviewArea state={state} gradientCSS={gradientCSS} animationCSS={animationCSS} meshSVG={meshSVG} />
          <Separator />
          <GradientExportPanel state={state} computedStops={computedStops} />
          <Separator />
          <GradientPresetGallery onLoad={handleLoadPreset} />
        </div>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden p-4 space-y-4">
        <GradientPreviewArea state={state} gradientCSS={gradientCSS} animationCSS={animationCSS} meshSVG={meshSVG} />

        <ColorStopsBar
          stops={state.stops}
          selectedId={selectedStopId}
          gradientCSS={state.type === 'mesh' ? 'linear-gradient(90deg, #666, #999)' : gradientCSS}
          onSelect={setSelectedStopId}
          onUpdatePosition={handleUpdatePosition}
          onAdd={handleAddStop}
          onRemove={handleRemoveStop}
        />

        {selectedStop && <ColorStopEditor stop={selectedStop} onUpdate={handleUpdateStop} />}

        <Separator />
        <InterpolationControls state={state} update={update} srgbCSS={srgbCSS} selectedCSS={selectedCSS} />
        <Separator />

        {state.type === 'linear' && <LinearControls state={state} update={update} />}
        {state.type === 'radial' && <RadialControls state={state} update={update} />}
        {state.type === 'conic' && <ConicControls state={state} update={update} />}
        {state.type === 'mesh' && <MeshControls state={state} update={update} />}
        {state.type === 'animated' && <AnimatedControls state={state} update={update} />}

        <Separator />
        <GradientExportPanel state={state} computedStops={computedStops} />
        <Separator />
        <GradientPresetGallery onLoad={handleLoadPreset} />
      </div>

      <ToolDiscoveryBanner currentPath="/gradient" />
    </>
  );
}
