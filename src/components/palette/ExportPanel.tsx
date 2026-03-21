"use client";

import { useCallback, useMemo } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { saveAs } from "file-saver";
import type { ExtractedColor, ExportFormat } from "@/types/palette";
import { Button } from "@/components/ui/button";
import { ExportCodeBlock } from "@/components/palette/ExportCodeBlock";
import {
  exportTailwindV3,
  exportTailwindV4,
  exportCssVars,
  exportScss,
  exportBootstrap,
  exportFlutter,
  exportReactNative,
  exportSwift,
  exportJson,
  exportZip,
} from "@/lib/exporters/index";

interface ExportPanelProps {
  colors: ExtractedColor[];
  activeFormat: ExportFormat;
  onFormatChange: (format: ExportFormat) => void;
}

interface FormatConfig {
  label: string;
  fn: (colors: ExtractedColor[]) => string;
  lang: string;
  file: string;
}

const FORMAT_MAP: Record<ExportFormat, FormatConfig> = {
  "tailwind-v3": { label: "Tailwind v3", fn: exportTailwindV3, lang: "javascript", file: "tailwind.config.js" },
  "tailwind-v4": { label: "Tailwind v4", fn: exportTailwindV4, lang: "css", file: "tailwind-v4.css" },
  "css-vars": { label: "CSS Vars", fn: exportCssVars, lang: "css", file: "css-variables.css" },
  "scss": { label: "SCSS", fn: exportScss, lang: "scss", file: "_colors.scss" },
  "bootstrap": { label: "Bootstrap", fn: exportBootstrap, lang: "scss", file: "bootstrap-override.scss" },
  "flutter": { label: "Flutter", fn: exportFlutter, lang: "dart", file: "colors.dart" },
  "react-native": { label: "React Native", fn: exportReactNative, lang: "javascript", file: "colors.js" },
  "swift": { label: "SwiftUI", fn: exportSwift, lang: "swift", file: "ColorPalette.swift" },
  "json": { label: "JSON", fn: exportJson, lang: "json", file: "palette.json" },
};

const FORMAT_KEYS = Object.keys(FORMAT_MAP) as ExportFormat[];

export function ExportPanel({ colors, activeFormat, onFormatChange }: ExportPanelProps) {
  const config = FORMAT_MAP[activeFormat];

  const generatedCode = useMemo(() => {
    if (colors.length === 0) return "";
    return config.fn(colors);
  }, [colors, config]);

  const handleDownloadAll = useCallback(async () => {
    if (colors.length === 0) {
      toast.error("No colors to export");
      return;
    }
    try {
      const blob = await exportZip(colors);
      saveAs(blob, "toostamply-palette.zip");
      toast.success("Downloaded all formats as ZIP");
    } catch {
      toast.error("Failed to generate ZIP");
    }
  }, [colors]);

  return (
    <div className="space-y-4">
      {/* Format tab row */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {FORMAT_KEYS.map((format) => (
          <Button
            key={format}
            variant="secondary"
            size="sm"
            className={
              activeFormat === format
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shrink-0 text-xs"
                : "bg-secondary shrink-0 text-xs"
            }
            onClick={() => onFormatChange(format)}
          >
            {FORMAT_MAP[format].label}
          </Button>
        ))}
      </div>

      {/* Code block or placeholder */}
      {colors.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-8 text-center text-sm text-muted-foreground">
          Extract colors from an image to generate export code.
        </div>
      ) : (
        <ExportCodeBlock
          code={generatedCode}
          language={config.lang}
          filename={config.file}
        />
      )}

      {/* Download all button */}
      <Button
        variant="outline"
        className="w-full"
        onClick={handleDownloadAll}
        disabled={colors.length === 0}
      >
        <Download className="h-4 w-4 mr-2" />
        Download All Formats (.zip)
      </Button>
    </div>
  );
}
