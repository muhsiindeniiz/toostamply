"use client";

import type { Algorithm } from "@/types/palette";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALGORITHM_OPTIONS: { value: Algorithm; label: string }[] = [
  { value: "dominant", label: "Dominant \u2014 Most frequent colors" },
  { value: "vibrant", label: "Vibrant \u2014 Saturated colors" },
  { value: "muted", label: "Muted \u2014 Desaturated colors" },
  { value: "all", label: "All Tones \u2014 Balanced mix" },
];

interface AlgorithmSelectorProps {
  value: Algorithm;
  onChange: (v: Algorithm) => void;
}

export function AlgorithmSelector({ value, onChange }: AlgorithmSelectorProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Extraction Method</Label>
      <Select
        value={value}
        onValueChange={(val) => {
          if (val) onChange(val as Algorithm);
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ALGORITHM_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
