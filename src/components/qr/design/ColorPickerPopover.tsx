import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';

interface Props {
  color: string;
  onChange: (color: string) => void;
  presets: string[];
  label: string;
  disabled?: boolean;
}

export function ColorPickerPopover({ color, onChange, presets, label, disabled }: Props) {
  const [open, setOpen] = useState(false);
  const [inputVal, setInputVal] = useState(color);

  const handlePreset = (c: string) => {
    onChange(c);
    setInputVal(c);
  };

  const handleInput = (val: string) => {
    setInputVal(val);
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      onChange(val);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground min-w-[80px]">{label}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              disabled={disabled}
              className="h-8 w-8 rounded-md border border-input shrink-0 disabled:opacity-50 cursor-pointer"
              style={{ backgroundColor: color }}
            />
          }
        />
        <PopoverContent className="w-64 p-3" align="start">
          <div className="grid grid-cols-4 gap-2 mb-3">
            {presets.map((c) => (
              <button
                key={c}
                className="h-8 w-full rounded-md border border-input cursor-pointer transition-transform hover:scale-110"
                style={{ backgroundColor: c }}
                onClick={() => handlePreset(c)}
              />
            ))}
          </div>
          <div className="flex gap-2 items-center">
            <div
              className="h-8 w-8 rounded-md border border-input shrink-0"
              style={{ backgroundColor: color }}
            />
            <Input
              value={inputVal}
              onChange={(e) => handleInput(e.target.value)}
              placeholder="#000000"
              className="font-mono text-xs"
            />
          </div>
        </PopoverContent>
      </Popover>
      <span className="text-xs font-mono text-muted-foreground">{color}</span>
    </div>
  );
}
