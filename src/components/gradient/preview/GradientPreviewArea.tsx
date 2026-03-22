import { Copy, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { GradientState, PreviewTab } from '@/types/gradient';

interface GradientPreviewAreaProps {
  state: GradientState;
  gradientCSS: string;
  animationCSS?: { keyframes: string; element: string };
  meshSVG?: string;
}

const tabs: { value: PreviewTab; label: string }[] = [
  { value: 'fullscreen', label: 'Full' },
  { value: 'ui', label: 'UI' },
  { value: 'browser', label: 'Browser' },
  { value: 'device', label: 'Device' },
];

export function GradientPreviewArea({ state, gradientCSS, animationCSS, meshSVG }: GradientPreviewAreaProps) {
  const isMesh = state.type === 'mesh';
  const isAnimated = state.type === 'animated';

  const bgStyle: React.CSSProperties = isMesh
    ? {}
    : {
        background: gradientCSS,
        ...(isAnimated ? { backgroundSize: '200% 200%', animation: `gradientShift ${state.animationDuration}s ${state.animationTimingFunction} ${state.animationIterations} ${state.animationDirection}` } : {}),
      };

  const handleCopy = () => {
    navigator.clipboard.writeText(`background: ${gradientCSS};`);
    toast.success('CSS copied to clipboard');
  };

  return (
    <div className="space-y-2">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {tabs.map((t) => (
            <span key={t.value} className="px-2 py-0.5 text-xs text-muted-foreground">{t.label}</span>
          ))}
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={handleCopy} className="text-xs">
            <Copy className="h-3.5 w-3.5 mr-1" /> Copy CSS
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Maximize2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Animation keyframes (injected as style tag) */}
      {isAnimated && animationCSS && (
        <style>{`@keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }`}</style>
      )}

      {/* Preview */}
      <div className="rounded-xl overflow-hidden border shadow-lg" style={{ aspectRatio: state.previewAspectRatio.replace(':', ' / ') }}>
        {isMesh && meshSVG ? (
          <div
            className="w-full h-full"
            style={{ filter: `blur(${state.meshBlur * 0.5}px)` }}
            dangerouslySetInnerHTML={{ __html: meshSVG }}
          />
        ) : (
          <div className="w-full h-full" style={bgStyle} />
        )}
      </div>
    </div>
  );
}
