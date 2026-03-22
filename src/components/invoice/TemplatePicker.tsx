import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TemplateNumber } from '@/types/invoice';

interface TemplatePickerProps {
  value: TemplateNumber;
  brandColor: string;
  onChange: (template: TemplateNumber) => void;
}

const mainTemplates: { id: TemplateNumber; name: string }[] = [
  { id: 1, name: 'Classic' },
  { id: 2, name: 'Modern' },
  { id: 3, name: 'Minimal' },
  { id: 4, name: 'Bold' },
  { id: 5, name: 'Professional' },
  { id: 6, name: 'Elegant' },
];

const extraTemplates: { id: TemplateNumber; name: string }[] = [
  { id: 7, name: 'Startup' },
  { id: 8, name: 'Corporate' },
  { id: 9, name: 'Creative' },
  { id: 10, name: 'Clean' },
  { id: 11, name: 'Contrast' },
  { id: 12, name: 'Stripe' },
];

function TemplateThumbnail({ id, brandColor }: { id: TemplateNumber; brandColor: string }) {
  return (
    <svg viewBox="0 0 80 100" className="w-full h-full" fill="none">
      <rect width="80" height="100" fill="white" />
      {id === 1 && (
        <>
          <rect x="6" y="6" width="20" height="10" rx="1" fill="#e5e7eb" />
          <rect x="50" y="6" width="24" height="6" rx="1" fill={brandColor} />
          <rect x="6" y="22" width="68" height="0.5" fill={brandColor} />
          <rect x="6" y="28" width="28" height="4" rx="0.5" fill="#d1d5db" />
          <rect x="6" y="34" width="22" height="3" rx="0.5" fill="#e5e7eb" />
          <rect x="6" y="44" width="68" height="4" rx="0.5" fill={brandColor} opacity="0.15" />
          {[52, 58, 64, 70].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="4" rx="0.5" fill={y % 12 === 0 ? '#f9fafb' : 'white'} stroke="#f3f4f6" strokeWidth="0.3" />
          ))}
          <rect x="48" y="82" width="26" height="5" rx="0.5" fill={brandColor} opacity="0.1" />
        </>
      )}
      {id === 2 && (
        <>
          <rect x="0" y="0" width="80" height="16" fill={brandColor} />
          <rect x="6" y="4" width="30" height="4" rx="0.5" fill="white" />
          <rect x="6" y="22" width="28" height="4" rx="0.5" fill="#d1d5db" />
          <rect x="50" y="22" width="24" height="3" rx="0.5" fill={brandColor} opacity="0.5" />
          {[40, 46, 52, 58, 64].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="0.5" fill="#e5e7eb" />
          ))}
          <rect x="48" y="80" width="26" height="6" rx="1" fill={brandColor} />
        </>
      )}
      {id === 3 && (
        <>
          <rect x="6" y="8" width="30" height="5" rx="0.5" fill="#374151" />
          <rect x="6" y="18" width="68" height="0.5" fill={brandColor} />
          <rect x="6" y="26" width="24" height="3" rx="0.5" fill="#d1d5db" />
          {[40, 48, 56, 64].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="3" rx="0.5" fill="white" />
          ))}
          <rect x="6" y="36" width="68" height="0.5" fill={brandColor} />
          <rect x="50" y="80" width="24" height="4" rx="0.5" fill={brandColor} opacity="0.2" />
        </>
      )}
      {id === 4 && (
        <>
          <rect x="0" y="0" width="22" height="100" fill={brandColor} />
          <rect x="4" y="6" width="14" height="8" rx="1" fill="white" opacity="0.3" />
          <rect x="4" y="18" width="14" height="3" rx="0.5" fill="white" opacity="0.7" />
          <rect x="28" y="8" width="20" height="5" rx="0.5" fill="#374151" />
          <rect x="28" y="20" width="24" height="3" rx="0.5" fill="#d1d5db" />
          {[36, 42, 48, 54, 60].map((y) => (
            <rect key={y} x="28" y={y} width="46" height="4" rx="0.5" fill="#f9fafb" stroke="#f3f4f6" strokeWidth="0.3" />
          ))}
          <rect x="48" y="80" width="26" height="4" rx="0.5" fill={brandColor} opacity="0.2" />
        </>
      )}
      {id === 5 && (
        <>
          <rect x="6" y="6" width="20" height="10" rx="1" fill="#e5e7eb" />
          <rect x="50" y="6" width="24" height="8" rx="0.5" fill="#d1d5db" />
          <rect x="6" y="22" width="68" height="0.5" fill="#e5e7eb" />
          <rect x="6" y="28" width="24" height="5" rx="1" fill={brandColor} />
          {[1, 2].map((_, i) => (
            <rect key={i} x={6 + (i + 1) * 26} y="28" width="18" height="5" rx="1" fill={brandColor} opacity="0.3" />
          ))}
          <rect x="6" y="42" width="68" height="4" rx="0.5" fill={brandColor} />
          {[50, 56, 62, 68].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="4" rx="0.5" fill={y % 12 === 2 ? '#f9fafb' : 'white'} stroke="#f3f4f6" strokeWidth="0.3" />
          ))}
          <rect x="48" y="82" width="26" height="6" rx="1" fill={brandColor} />
        </>
      )}
      {id === 6 && (
        <>
          <rect x="18" y="6" width="44" height="5" rx="0.5" fill="#374151" />
          <rect x="22" y="14" width="36" height="3" rx="0.5" fill="#d1d5db" />
          <rect x="6" y="22" width="68" height="0.5" fill={brandColor} />
          <rect x="6" y="23.5" width="68" height="0.5" fill={brandColor} />
          <rect x="24" y="30" width="32" height="4" rx="0.5" fill="#374151" />
          <rect x="28" y="38" width="24" height="3" rx="0.5" fill="#d1d5db" />
          {[50, 56, 62, 68].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="3" rx="0.5" fill="white" />
          ))}
          <rect x="6" y="46" width="68" height="0.5" fill="#374151" />
          <rect x="50" y="80" width="24" height="4" rx="0.5" fill={brandColor} opacity="0.3" />
        </>
      )}
      {/* Template 7: Startup — top accent line + left-aligned modern */}
      {id === 7 && (
        <>
          <rect x="0" y="0" width="80" height="3" fill={brandColor} />
          <rect x="6" y="10" width="28" height="5" rx="0.5" fill="#374151" />
          <rect x="6" y="18" width="20" height="3" rx="0.5" fill="#d1d5db" />
          <rect x="50" y="10" width="24" height="4" rx="0.5" fill={brandColor} opacity="0.3" />
          {[32, 38, 44, 50, 56].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="4" rx="0.5" fill="white" stroke="#e5e7eb" strokeWidth="0.3" />
          ))}
          <rect x="6" y="28" width="68" height="0.5" fill={brandColor} />
          <rect x="50" y="68" width="24" height="5" rx="0.5" fill={brandColor} opacity="0.15" />
          <rect x="6" y="82" width="68" height="0.5" fill="#e5e7eb" />
          <rect x="24" y="88" width="32" height="3" rx="0.5" fill="#e5e7eb" />
        </>
      )}
      {/* Template 8: Corporate — two-tone header, structured grid */}
      {id === 8 && (
        <>
          <rect x="0" y="0" width="40" height="20" fill={brandColor} />
          <rect x="40" y="0" width="40" height="20" fill="#1f2937" />
          <rect x="6" y="5" width="28" height="4" rx="0.5" fill="white" />
          <rect x="46" y="5" width="28" height="4" rx="0.5" fill="white" opacity="0.7" />
          <rect x="6" y="26" width="30" height="4" rx="0.5" fill="#d1d5db" />
          <rect x="50" y="26" width="24" height="3" rx="0.5" fill="#e5e7eb" />
          <rect x="6" y="36" width="68" height="0.5" fill="#374151" />
          {[42, 48, 54, 60, 66].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="4" rx="0.5" fill={y % 12 === 0 ? '#f3f4f6' : 'white'} stroke="#e5e7eb" strokeWidth="0.3" />
          ))}
          <rect x="48" y="80" width="26" height="6" rx="0.5" fill="#1f2937" />
        </>
      )}
      {/* Template 9: Creative — angled accent, playful */}
      {id === 9 && (
        <>
          <polygon points="0,0 80,0 80,18 0,24" fill={brandColor} opacity="0.12" />
          <rect x="6" y="6" width="16" height="10" rx="2" fill={brandColor} />
          <rect x="26" y="8" width="30" height="4" rx="0.5" fill="#374151" />
          <rect x="26" y="14" width="22" height="3" rx="0.5" fill="#d1d5db" />
          <rect x="6" y="32" width="24" height="4" rx="0.5" fill="#d1d5db" />
          <rect x="6" y="42" width="68" height="5" rx="0.5" fill={brandColor} opacity="0.1" />
          {[50, 56, 62, 68].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="4" rx="0.5" fill="white" stroke="#f3f4f6" strokeWidth="0.3" />
          ))}
          <rect x="48" y="80" width="26" height="5" rx="2" fill={brandColor} />
        </>
      )}
      {/* Template 10: Clean — ultra-minimal, lots of whitespace */}
      {id === 10 && (
        <>
          <rect x="6" y="10" width="40" height="4" rx="0.5" fill="#374151" />
          <rect x="54" y="10" width="20" height="8" rx="0.5" fill={brandColor} opacity="0.08" />
          <rect x="56" y="12" width="16" height="4" rx="0.5" fill={brandColor} />
          <rect x="6" y="24" width="20" height="3" rx="0.5" fill="#e5e7eb" />
          <rect x="6" y="30" width="16" height="2" rx="0.5" fill="#f3f4f6" />
          {[44, 52, 60, 68].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="3" rx="0.5" fill="white" />
          ))}
          <rect x="6" y="40" width="68" height="0.3" fill="#e5e7eb" />
          <rect x="50" y="80" width="24" height="3" rx="0.5" fill="#374151" />
          <rect x="50" y="86" width="24" height="4" rx="0.5" fill={brandColor} opacity="0.15" />
        </>
      )}
      {/* Template 11: Contrast — dark header, high impact */}
      {id === 11 && (
        <>
          <rect x="0" y="0" width="80" height="28" fill="#111827" />
          <rect x="6" y="6" width="26" height="5" rx="0.5" fill="white" />
          <rect x="6" y="14" width="20" height="3" rx="0.5" fill="white" opacity="0.5" />
          <rect x="54" y="6" width="20" height="14" rx="1" fill={brandColor} />
          <rect x="6" y="34" width="24" height="4" rx="0.5" fill="#d1d5db" />
          <rect x="50" y="34" width="24" height="3" rx="0.5" fill="#e5e7eb" />
          {[46, 52, 58, 64, 70].map((y) => (
            <rect key={y} x="6" y={y} width="68" height="4" rx="0.5" fill="white" stroke="#e5e7eb" strokeWidth="0.3" />
          ))}
          <rect x="6" y="42" width="68" height="0.5" fill="#111827" />
          <rect x="48" y="82" width="26" height="6" rx="0.5" fill="#111827" />
        </>
      )}
      {/* Template 12: Stripe — accent stripe on left */}
      {id === 12 && (
        <>
          <rect x="0" y="0" width="4" height="100" fill={brandColor} />
          <rect x="12" y="8" width="28" height="5" rx="0.5" fill="#374151" />
          <rect x="12" y="16" width="20" height="3" rx="0.5" fill="#d1d5db" />
          <rect x="54" y="8" width="20" height="8" rx="1" fill="#e5e7eb" />
          <rect x="12" y="26" width="62" height="0.5" fill={brandColor} opacity="0.4" />
          <rect x="12" y="32" width="24" height="3" rx="0.5" fill="#d1d5db" />
          {[42, 48, 54, 60, 66].map((y) => (
            <rect key={y} x="12" y={y} width="62" height="4" rx="0.5" fill="white" stroke="#f3f4f6" strokeWidth="0.3" />
          ))}
          <rect x="12" y="38" width="62" height="0.5" fill={brandColor} opacity="0.3" />
          <rect x="48" y="80" width="26" height="5" rx="0.5" fill={brandColor} opacity="0.15" />
        </>
      )}
    </svg>
  );
}

export function TemplatePicker({ value, brandColor, onChange }: TemplatePickerProps) {
  const [expanded, setExpanded] = useState(false);

  // If user selected a template from the extra set, auto-expand
  const isExtraSelected = value > 6;

  return (
    <div className="space-y-2">
      {/* Main 6 templates */}
      <div className="grid grid-cols-3 gap-2">
        {mainTemplates.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`flex flex-col items-center rounded-lg border-2 p-1.5 transition-all cursor-pointer ${
              value === t.id
                ? 'border-primary ring-2 ring-primary/20'
                : 'border-muted hover:border-muted-foreground/30'
            }`}
          >
            <div className="w-full aspect-[80/100] rounded overflow-hidden border bg-white">
              <TemplateThumbnail id={t.id} brandColor={brandColor} />
            </div>
            <span className="text-[10px] font-medium mt-1">{t.name}</span>
          </button>
        ))}
      </div>

      {/* Expandable extra templates */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1 w-full text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-1"
      >
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded || isExtraSelected ? 'rotate-180' : ''}`} />
        {expanded || isExtraSelected ? 'Hide extra templates' : 'Show 6 more templates'}
      </button>

      {(expanded || isExtraSelected) && (
        <div className="max-h-52 overflow-y-auto rounded-md border p-2">
          <div className="grid grid-cols-3 gap-2">
            {extraTemplates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onChange(t.id)}
                className={`flex flex-col items-center rounded-lg border-2 p-1.5 transition-all cursor-pointer ${
                  value === t.id
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'border-muted hover:border-muted-foreground/30'
                }`}
              >
                <div className="w-full aspect-[80/100] rounded overflow-hidden border bg-white">
                  <TemplateThumbnail id={t.id} brandColor={brandColor} />
                </div>
                <span className="text-[10px] font-medium mt-1">{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
