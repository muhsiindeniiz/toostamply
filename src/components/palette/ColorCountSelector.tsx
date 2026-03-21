"use client";

import { Label } from "@/components/ui/label";

type ColorCount = 5 | 6 | 8 | 10;

const COUNT_OPTIONS: ColorCount[] = [5, 6, 8, 10];

interface ColorCountSelectorProps {
  value: ColorCount;
  onChange: (v: ColorCount) => void;
}

export function ColorCountSelector({ value, onChange }: ColorCountSelectorProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Number of Colors</Label>
      <div className="flex gap-2">
        {COUNT_OPTIONS.map((count) => (
          <button
            key={count}
            type="button"
            onClick={() => onChange(count)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              value === count
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {count}
          </button>
        ))}
      </div>
    </div>
  );
}
