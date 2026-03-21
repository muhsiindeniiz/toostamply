"use client";

import { useMemo } from "react";
import type { ExtractedColor, ColorRole } from "@/types/palette";
import { getContrastRatio, getWCAGLevel } from "@/lib/wcag";

interface WCAGCheckerProps {
  colors: ExtractedColor[];
}

interface ContrastPair {
  fgLabel: string;
  fgHex: string;
  bgLabel: string;
  bgHex: string;
}

const BADGE_STYLES: Record<string, string> = {
  AAA: "bg-emerald-100 text-emerald-800",
  AA: "bg-blue-100 text-blue-800",
  "AA Large": "bg-amber-100 text-amber-800",
  Fail: "bg-red-100 text-red-800",
};

function findByRole(colors: ExtractedColor[], role: ColorRole): ExtractedColor | undefined {
  return colors.find((c) => c.role === role);
}

function buildPairs(colors: ExtractedColor[]): ContrastPair[] {
  const text = findByRole(colors, "text");
  const bg = findByRole(colors, "background");
  const surface = findByRole(colors, "surface");
  const primary = findByRole(colors, "primary");
  const accent = findByRole(colors, "accent");
  const muted = findByRole(colors, "muted");

  const pairs: ContrastPair[] = [];

  if (text && bg) {
    pairs.push({ fgLabel: "Text", fgHex: text.hex, bgLabel: "Background", bgHex: bg.hex });
  }
  if (text && surface) {
    pairs.push({ fgLabel: "Text", fgHex: text.hex, bgLabel: "Surface", bgHex: surface.hex });
  }
  if (primary && bg) {
    pairs.push({ fgLabel: "Primary", fgHex: primary.hex, bgLabel: "Background", bgHex: bg.hex });
  }
  if (primary && surface) {
    pairs.push({ fgLabel: "Primary", fgHex: primary.hex, bgLabel: "Surface", bgHex: surface.hex });
  }
  if (accent && bg) {
    pairs.push({ fgLabel: "Accent", fgHex: accent.hex, bgLabel: "Background", bgHex: bg.hex });
  }
  if (muted && bg) {
    pairs.push({ fgLabel: "Muted", fgHex: muted.hex, bgLabel: "Background", bgHex: bg.hex });
  }
  if (muted && surface) {
    pairs.push({ fgLabel: "Muted", fgHex: muted.hex, bgLabel: "Surface", bgHex: surface.hex });
  }
  if (primary) {
    pairs.push({ fgLabel: "White", fgHex: "#FFFFFF", bgLabel: "Primary", bgHex: primary.hex });
  }

  return pairs;
}

export function WCAGChecker({ colors }: WCAGCheckerProps) {
  const pairs = useMemo(() => buildPairs(colors), [colors]);

  if (colors.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-8 text-center text-sm text-muted-foreground">
        Extract colors to check accessibility.
      </div>
    );
  }

  if (pairs.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-6 text-center text-sm text-muted-foreground">
        Assign roles (text, background, primary, etc.) to check contrast.
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      {pairs.map((pair, i) => {
        const ratio = getContrastRatio(pair.fgHex, pair.bgHex);
        const level = getWCAGLevel(ratio);
        const badgeClass = BADGE_STYLES[level];

        return (
          <div
            key={`${pair.fgHex}-${pair.bgHex}-${i}`}
            className="flex items-center gap-2.5 rounded-md border px-3 py-2 text-sm"
          >
            {/* Color swatches */}
            <div
              className="h-5 w-5 shrink-0 rounded border border-zinc-300 dark:border-zinc-600"
              style={{ backgroundColor: pair.fgHex }}
              title={pair.fgHex}
            />
            <div
              className="h-5 w-5 shrink-0 rounded border border-zinc-300 dark:border-zinc-600"
              style={{ backgroundColor: pair.bgHex }}
              title={pair.bgHex}
            />

            {/* Label */}
            <span className="min-w-0 truncate text-xs text-muted-foreground">
              {pair.fgLabel} on {pair.bgLabel}
            </span>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Ratio */}
            <span className="shrink-0 text-xs font-mono font-medium tabular-nums">
              {ratio.toFixed(1)}:1
            </span>

            {/* Badge */}
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none ${badgeClass}`}
            >
              {level}
            </span>

            {/* Preview text in actual colors */}
            <span
              className="shrink-0 text-sm font-semibold rounded px-1.5 py-0.5"
              style={{ color: pair.fgHex, backgroundColor: pair.bgHex }}
            >
              Aa
            </span>
          </div>
        );
      })}
    </div>
  );
}
