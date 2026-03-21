"use client";

import { useState, useCallback } from "react";
import { Copy, Check, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface ExportCodeBlockProps {
  code: string;
  language: string;
  filename: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function highlightCode(code: string, _language: string): string {
  // _language accepted for future per-language refinement
  void _language;

  const escaped = escapeHtml(code);
  const lines = escaped.split("\n");

  const highlighted = lines.map((line) => {
    let result = line;

    // Comments: // ...
    result = result.replace(
      /(\/\/.*$)/gm,
      '<span class="text-zinc-500">$1</span>'
    );

    // Block comments: /* ... */
    result = result.replace(
      /(\/\*[\s\S]*?\*\/)/g,
      '<span class="text-zinc-500">$1</span>'
    );

    // Strings: &quot;...&quot; and &#39;...&#39;
    result = result.replace(
      /(&quot;(?:[^&]|&(?!quot;))*?&quot;|&#39;(?:[^&]|&(?!#39;))*?&#39;)/g,
      '<span class="text-emerald-400">$1</span>'
    );

    // Keywords
    result = result.replace(
      /\b(const|export|import|module|function|class|static|return|var|let)\b/g,
      '<span class="text-violet-400">$1</span>'
    );

    // Properties/keys before colons
    result = result.replace(
      /^(\s*)([\w-]+)(\s*:)/gm,
      '$1<span class="text-sky-400">$2</span>$3'
    );

    // Numbers
    result = result.replace(
      /\b(\d+\.?\d*)\b/g,
      '<span class="text-orange-400">$1</span>'
    );

    return result;
  });

  return highlighted.join("\n");
}

const MIME_MAP: Record<string, string> = {
  javascript: "text/javascript",
  css: "text/css",
  scss: "text/x-scss",
  dart: "text/x-dart",
  swift: "text/x-swift",
  json: "application/json",
};

export function ExportCodeBlock({ code, language, filename }: ExportCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lineCount = code.split("\n").length;
  const html = highlightCode(code, language);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Failed to copy");
    }
  }, [code]);

  const handleDownload = useCallback(() => {
    const mime = MIME_MAP[language] ?? "text/plain";
    const blob = new Blob([code], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${filename}`);
  }, [code, filename, language]);

  return (
    <div className="relative rounded-lg overflow-hidden border border-zinc-800">
      {/* Top bar */}
      <div className="flex items-center justify-between bg-zinc-900 px-4 py-2 border-b border-zinc-800">
        <span className="text-xs text-zinc-400 font-mono">{filename}</span>
        <span className="text-xs text-zinc-500">
          {lineCount} {lineCount === 1 ? "line" : "lines"}
        </span>
      </div>

      {/* Code block */}
      <div className="relative">
        <pre className="bg-zinc-950 text-zinc-100 rounded-b-lg p-4 overflow-x-auto text-xs font-mono leading-relaxed">
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>

        {/* Action buttons */}
        <div className="absolute top-2 right-2 flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300"
            onClick={handleDownload}
          >
            <Download className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
