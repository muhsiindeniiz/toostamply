"use client";

import { useState, useRef } from "react";
import { Lock, Unlock, X } from "lucide-react";
import { toast } from "sonner";
import type { ExtractedColor } from "@/types/palette";
import { COLOR_ROLES } from "@/types/palette";
import { generateShades } from "@/lib/shadeGenerator";
import { getColorName } from "@/lib/colorNamer";

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleaned = hex.replace("#", "");
  return {
    r: parseInt(cleaned.substring(0, 2), 16),
    g: parseInt(cleaned.substring(2, 4), 16),
    b: parseInt(cleaned.substring(4, 6), 16),
  };
}

function rgbToHsl(
  r: number,
  g: number,
  b: number
): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l: l * 100 };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  if (max === rn) {
    h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  } else if (max === gn) {
    h = ((bn - rn) / d + 2) / 6;
  } else {
    h = ((rn - gn) / d + 4) / 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

interface SwatchRowProps {
  color: ExtractedColor;
  onUpdate: (id: string, updates: Partial<ExtractedColor>) => void;
  onRemove: (id: string) => void;
}

export function SwatchRow({ color, onUpdate, onRemove }: SwatchRowProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editName, setEditName] = useState(color.name);
  const colorInputRef = useRef<HTMLInputElement>(null);

  function handleColorChange(e: React.ChangeEvent<HTMLInputElement>) {
    const hex = e.target.value;
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const name = getColorName(hsl);
    const shades = generateShades(hex);

    onUpdate(color.id, { hex, rgb, hsl, name, shades });
  }

  function handleNameSave() {
    setIsEditingName(false);
    if (editName.trim() && editName.trim() !== color.name) {
      onUpdate(color.id, { name: editName.trim() });
    } else {
      setEditName(color.name);
    }
  }

  function handleCopyHex() {
    navigator.clipboard.writeText(color.hex).then(() => {
      toast.success(`Copied ${color.hex}`);
    });
  }

  function handleCycleRole() {
    const currentIndex = COLOR_ROLES.indexOf(color.role);
    const nextIndex = (currentIndex + 1) % COLOR_ROLES.length;
    onUpdate(color.id, { role: COLOR_ROLES[nextIndex] });
  }

  function handleToggleLock() {
    onUpdate(color.id, { locked: !color.locked });
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border p-2 transition-colors hover:bg-muted/30">
      {/* Color square */}
      <button
        type="button"
        onClick={() => colorInputRef.current?.click()}
        className="size-12 shrink-0 rounded-lg border border-border shadow-sm"
        style={{ backgroundColor: color.hex }}
        aria-label={`Change color ${color.hex}`}
      />
      <input
        ref={colorInputRef}
        type="color"
        value={color.hex}
        onChange={handleColorChange}
        className="hidden"
      />

      {/* Name and hex */}
      <div className="min-w-0 flex-1">
        {isEditingName ? (
          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleNameSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleNameSave();
            }}
            autoFocus
            className="w-full border-b border-primary bg-transparent text-sm font-medium outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setEditName(color.name);
              setIsEditingName(true);
            }}
            className="block truncate text-sm font-medium hover:underline"
          >
            {color.name}
          </button>
        )}
        <button
          type="button"
          onClick={handleCopyHex}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          {color.hex}
        </button>
      </div>

      {/* Role badge */}
      <button
        type="button"
        onClick={handleCycleRole}
        className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
      >
        {color.role}
      </button>

      {/* Lock toggle */}
      <button
        type="button"
        onClick={handleToggleLock}
        className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
        aria-label={color.locked ? "Unlock color" : "Lock color"}
      >
        {color.locked ? (
          <Lock className="size-4" />
        ) : (
          <Unlock className="size-4" />
        )}
      </button>

      {/* Remove button */}
      <button
        type="button"
        onClick={() => onRemove(color.id)}
        className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
        aria-label="Remove color"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
