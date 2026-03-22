import { useState } from 'react';
import { Copy, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { GradientState, ExportTab } from '@/types/gradient';
import {
  generateFullCSS,
  generateTailwindV3,
  generateTailwindV4,
  generateSCSS,
  generateSVGExport,
  generateHTMLExport,
  generateGradientCSS,
} from '@/lib/gradientCompute';

interface GradientExportPanelProps {
  state: GradientState;
  computedStops: string[];
}

const exportTabs: { value: ExportTab; label: string }[] = [
  { value: 'css', label: 'CSS' },
  { value: 'tailwind-v3', label: 'TW v3' },
  { value: 'tailwind-v4', label: 'TW v4' },
  { value: 'scss', label: 'SCSS' },
  { value: 'svg', label: 'SVG' },
  { value: 'png', label: 'PNG' },
  { value: 'html', label: 'HTML' },
];

export function GradientExportPanel({ state, computedStops }: GradientExportPanelProps) {
  const [activeTab, setActiveTab] = useState<ExportTab>('css');

  const getCode = (): string => {
    switch (activeTab) {
      case 'css': return generateFullCSS(state, computedStops);
      case 'tailwind-v3': return generateTailwindV3(state, computedStops);
      case 'tailwind-v4': return generateTailwindV4(state, computedStops);
      case 'scss': return generateSCSS(state, computedStops);
      case 'svg': return generateSVGExport(state, computedStops);
      case 'html': return generateHTMLExport(state, computedStops);
      case 'png': return `Click "Download PNG" to export at ${state.exportSize.w}x${state.exportSize.h}`;
      default: return '';
    }
  };

  const code = getCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    toast.success('Copied to clipboard');
  };

  const handleDownload = () => {
    if (activeTab === 'png') {
      downloadPNG(state, computedStops);
      return;
    }
    const ext = activeTab === 'html' ? 'html' : activeTab === 'svg' ? 'svg' : activeTab === 'scss' ? 'scss' : 'css';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gradient.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Export</p>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {exportTabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setActiveTab(t.value)}
            className={`px-2.5 py-1 rounded text-xs whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === t.value ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Code block */}
      <div className="relative">
        <pre className="bg-muted rounded-lg p-4 text-xs overflow-x-auto max-h-48 font-mono">
          <code>{code}</code>
        </pre>
        <div className="absolute top-2 right-2 flex gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy}>
            <Copy className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleDownload}>
            <Download className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function downloadPNG(state: GradientState, computedStops: string[]) {
  const canvas = document.createElement('canvas');
  canvas.width = state.exportSize.w;
  canvas.height = state.exportSize.h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const css = generateGradientCSS(state, computedStops);

  // For linear gradients, use canvas gradient API
  if (state.type === 'linear' || state.type === 'animated') {
    const rad = (state.angle * Math.PI) / 180;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const len = Math.max(canvas.width, canvas.height);
    const x1 = cx - Math.cos(rad) * len / 2;
    const y1 = cy - Math.sin(rad) * len / 2;
    const x2 = cx + Math.cos(rad) * len / 2;
    const y2 = cy + Math.sin(rad) * len / 2;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    computedStops.forEach((hex, i) => {
      grad.addColorStop(i / (computedStops.length - 1), hex);
    });
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (state.type === 'radial') {
    const cx = (state.radialX / 100) * canvas.width;
    const cy = (state.radialY / 100) * canvas.height;
    const r = Math.max(canvas.width, canvas.height);
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    computedStops.forEach((hex, i) => {
      grad.addColorStop(i / (computedStops.length - 1), hex);
    });
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    // Fallback: render via CSS
    const div = document.createElement('div');
    div.style.width = canvas.width + 'px';
    div.style.height = canvas.height + 'px';
    div.style.background = css;
    div.style.position = 'fixed';
    div.style.left = '-9999px';
    document.body.appendChild(div);
    // Simple fallback — fill with first color
    ctx.fillStyle = computedStops[0] || '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    document.body.removeChild(div);
  }

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gradient.png';
    a.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
