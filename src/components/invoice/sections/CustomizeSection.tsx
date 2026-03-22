import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { TemplatePicker } from '@/components/invoice/TemplatePicker';
import type { InvoiceState, TemplateNumber, DateFormatOption } from '@/types/invoice';

interface CustomizeSectionProps {
  state: InvoiceState;
  update: (partial: Partial<InvoiceState>) => void;
}

const presetColors = [
  '#2563eb', '#7c3aed', '#dc2626', '#d97706', '#059669', '#0891b2',
  '#db2777', '#374151', '#0f172a', '#047857', '#b45309', '#6366f1',
];

const fontOptions = [
  { value: 'Inter', label: 'Inter' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Merriweather', label: 'Merriweather (Serif)' },
  { value: 'Playfair Display', label: 'Playfair Display (Serif)' },
];

const dateFormatOptions: { value: DateFormatOption; label: string }[] = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
  { value: 'Month DD YYYY', label: 'January 15 2025' },
  { value: 'DD Month YYYY', label: '15 January 2025' },
];

export function CustomizeSection({ state, update }: CustomizeSectionProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Customize</p>

      {/* Template */}
      <div>
        <Label className="text-xs">Template</Label>
        <div className="mt-1">
          <TemplatePicker
            value={state.template}
            brandColor={state.brandColor}
            onChange={(t: TemplateNumber) => update({ template: t })}
          />
        </div>
      </div>

      {/* Brand Color */}
      <div>
        <Label className="text-xs">Brand color</Label>
        <Popover>
          <PopoverTrigger
            render={
              <button
                type="button"
                className="flex items-center gap-2 mt-1 h-8 px-3 rounded-md border border-input text-sm cursor-pointer"
              >
                <span
                  className="w-4 h-4 rounded-full border"
                  style={{ backgroundColor: state.brandColor }}
                />
                {state.brandColor}
              </button>
            }
          />
          <PopoverContent className="w-56 p-3" align="start">
            <div className="grid grid-cols-6 gap-1.5 mb-2">
              {presetColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => update({ brandColor: color })}
                  className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-all ${
                    state.brandColor === color ? 'border-foreground scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <Input
              value={state.brandColor}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9a-fA-F]{0,6}$/.test(v)) update({ brandColor: v });
              }}
              placeholder="#2563eb"
              className="h-7 text-xs font-mono"
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Font */}
      <div>
        <Label className="text-xs">Font</Label>
        <select
          value={state.fontFamily}
          onChange={(e) => update({ fontFamily: e.target.value })}
          className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm mt-1"
        >
          {fontOptions.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>

      {/* Date Format */}
      <div>
        <Label className="text-xs">Date format</Label>
        <select
          value={state.dateFormat}
          onChange={(e) => update({ dateFormat: e.target.value as DateFormatOption })}
          className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm mt-1"
        >
          {dateFormatOptions.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>

      {/* Show/hide toggles */}
      <div>
        <Label className="text-xs mb-2 block">Show / hide</Label>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
          {[
            { key: 'showLogo' as const, label: 'Logo' },
            { key: 'showInvoiceTitle' as const, label: 'Invoice title' },
            { key: 'showPoNumber' as const, label: 'P.O. number' },
            { key: 'showPaymentInstructions' as const, label: 'Payment info' },
            { key: 'showNotes' as const, label: 'Notes' },
            { key: 'showTerms' as const, label: 'Terms' },
            { key: 'showDueDate' as const, label: 'Due date' },
            { key: 'showTaxId' as const, label: 'Tax ID' },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center gap-2">
              <Switch
                id={key}
                checked={state[key]}
                onCheckedChange={(c) => update({ [key]: c })}
              />
              <Label htmlFor={key} className="text-xs text-muted-foreground">
                {label}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
