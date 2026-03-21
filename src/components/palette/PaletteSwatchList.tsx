"use client";

import { RefreshCw, Plus, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExtractedColor } from "@/types/palette";
import { SwatchRow } from "./SwatchRow";

interface PaletteSwatchListProps {
  colors: ExtractedColor[];
  onUpdateColor: (id: string, updates: Partial<ExtractedColor>) => void;
  onRemoveColor: (id: string) => void;
  onRegenerate: () => void;
  onAddColor: () => void;
  onShuffleRoles: () => void;
}

export function PaletteSwatchList({
  colors,
  onUpdateColor,
  onRemoveColor,
  onRegenerate,
  onAddColor,
  onShuffleRoles,
}: PaletteSwatchListProps) {
  if (colors.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        Upload an image to extract colors
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        {colors.map((color) => (
          <SwatchRow
            key={color.id}
            color={color}
            onUpdate={onUpdateColor}
            onRemove={onRemoveColor}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={onRegenerate}>
          <RefreshCw className="mr-1.5 size-3.5" />
          Regenerate
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={onAddColor}>
          <Plus className="mr-1.5 size-3.5" />
          Add Color
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={onShuffleRoles}>
          <Shuffle className="mr-1.5 size-3.5" />
          Shuffle Roles
        </Button>
      </div>
    </div>
  );
}
