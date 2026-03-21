import { useEffect } from 'react';
import { getFontOption, getGoogleFontUrl } from '@/types/signature';

const loadedFonts = new Set<string>();

/**
 * Dynamically loads a Google Font by injecting a <link> tag into <head>.
 * Caches loaded fonts to avoid duplicate requests.
 */
export function useGoogleFont(fontName: string) {
  useEffect(() => {
    const font = getFontOption(fontName);
    const url = getGoogleFontUrl(font);

    if (!url || loadedFonts.has(fontName)) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    link.dataset.font = fontName;
    document.head.appendChild(link);
    loadedFonts.add(fontName);
  }, [fontName]);
}

/**
 * Preloads all Google Fonts so the selector dropdown shows them correctly.
 */
export function usePreloadAllFonts(fonts: Array<{ name: string; googleFamily: string }>) {
  useEffect(() => {
    for (const font of fonts) {
      if (!font.googleFamily || loadedFonts.has(font.name)) continue;

      const url = `https://fonts.googleapis.com/css2?family=${font.googleFamily}:wght@400;600;700&display=swap`;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      link.dataset.font = font.name;
      document.head.appendChild(link);
      loadedFonts.add(font.name);
    }
  }, [fonts]);
}
