import type { SignatureData } from '@/types/signature';
import { FONT_OPTIONS } from '@/types/signature';
import { renderSignature, templateNames, TEMPLATE_IDS } from '@/templates/index';
import { previewData } from '@/templates/sampleData';
import { TemplateThumbnail } from './TemplateThumbnail';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ColorPicker } from './ColorPicker';
import { usePreloadAllFonts } from '@/hooks/useGoogleFont';

interface DesignSectionProps {
  data: SignatureData;
  onUpdate: (updates: Partial<SignatureData>) => void;
}

const FONT_SIZE_OPTIONS = [
  { value: 'sm' as const, label: 'Small', size: '13px' },
  { value: 'md' as const, label: 'Medium', size: '14px' },
  { value: 'lg' as const, label: 'Large', size: '15px' },
];

const DIVIDER_OPTIONS = [
  { value: 'none' as const, label: 'None' },
  { value: 'line' as const, label: 'Line' },
  { value: 'dots' as const, label: 'Dots' },
  { value: 'space' as const, label: 'Space' },
];

export function DesignSection({ data, onUpdate }: DesignSectionProps) {
  // Preload all Google Fonts so dropdown items render in their own typeface
  usePreloadAllFonts(FONT_OPTIONS);
  const thumbData = previewData(data);

  return (
    <div className="space-y-6">
      {/* Template selector — live thumbnails of the user's own details */}
      <div className="space-y-2">
        <Label>Template</Label>
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATE_IDS.map((id) => {
            const tmpl = templateNames[id];
            const isActive = data.template === id;
            return (
              <button
                key={id}
                type="button"
                title={tmpl.description}
                className={`rounded-lg border p-1.5 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'ring-2 ring-primary border-primary'
                    : 'hover:border-foreground/20'
                }`}
                onClick={() => onUpdate({ template: id })}
              >
                <TemplateThumbnail html={renderSignature({ ...thumbData, template: id })} />
                <div className="px-1 pt-1.5 pb-0.5 text-xs font-medium">{tmpl.name}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand color */}
      <div className="space-y-2">
        <Label>Brand Color</Label>
        <ColorPicker
          value={data.accentColor}
          onChange={(color) => onUpdate({ accentColor: color })}
        />
      </div>

      {/* Font family */}
      <div className="space-y-2">
        <Label>Font Family</Label>
        <Select
          value={data.fontFamily}
          onValueChange={(val) => { if (val) onUpdate({ fontFamily: val }); }}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select font" />
          </SelectTrigger>
          <SelectContent>
            {FONT_OPTIONS.map((font) => (
              <SelectItem key={font.name} value={font.name}>
                <span style={{ fontFamily: `'${font.name}', ${font.fallback}` }}>
                  {font.name}
                </span>
                {font.serif && (
                  <span className="ml-2 text-xs text-muted-foreground">(serif)</span>
                )}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font size */}
      <div className="space-y-2">
        <Label>Font Size</Label>
        <div className="flex rounded-lg border overflow-hidden">
          {FONT_SIZE_OPTIONS.map((opt) => (
            <Button
              key={opt.value}
              type="button"
              variant={data.fontSize === opt.value ? 'default' : 'ghost'}
              size="sm"
              className="flex-1 rounded-none text-xs"
              onClick={() => onUpdate({ fontSize: opt.value })}
            >
              {opt.label} ({opt.size})
            </Button>
          ))}
        </div>
      </div>

      {/* Divider style */}
      <div className="space-y-2">
        <Label>Divider Style</Label>
        <div className="flex rounded-lg border overflow-hidden">
          {DIVIDER_OPTIONS.map((opt) => (
            <Button
              key={opt.value}
              type="button"
              variant={data.dividerStyle === opt.value ? 'default' : 'ghost'}
              size="sm"
              className="flex-1 rounded-none text-xs"
              onClick={() => onUpdate({ dividerStyle: opt.value })}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
