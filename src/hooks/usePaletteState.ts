import { useState, useCallback, useRef } from 'react';
import type { PaletteState, ExtractedColor, ExportFormat, Algorithm, MockupView, MockupDevice } from '@/types/palette';
import { defaultPaletteState } from '@/types/palette';

const STORAGE_KEY = 'toostamply_palette';

export function usePaletteState() {
  const [state, setState] = useState<PaletteState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PaletteState>;
        return { ...defaultPaletteState, ...parsed, isExtracting: false };
      }
    } catch { /* ignore */ }
    return defaultPaletteState;
  });

  // Keep a ref for the latest state so callbacks never go stale
  const stateRef = useRef(state);
  stateRef.current = state;

  const getState = useCallback(() => stateRef.current, []);

  const persist = useCallback((next: PaletteState) => {
    setState(next);
    try {
      const toSave = { ...next };
      if (toSave.imageSource && toSave.imageSource.length > 2_000_000) {
        toSave.imageSource = null;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch { /* quota exceeded */ }
  }, []);

  const updateState = useCallback((updates: Partial<PaletteState>) => {
    setState(prev => {
      const next = { ...prev, ...updates };
      try {
        const toSave = { ...next };
        if (toSave.imageSource && toSave.imageSource.length > 2_000_000) {
          toSave.imageSource = null;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      } catch { /* quota exceeded */ }
      return next;
    });
  }, []);

  const setColors = useCallback((colors: ExtractedColor[]) => {
    updateState({ colors });
  }, [updateState]);

  const updateColor = useCallback((id: string, updates: Partial<ExtractedColor>) => {
    setState(prev => {
      const colors = prev.colors.map(c => c.id === id ? { ...c, ...updates } : c);
      const next = { ...prev, colors };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const removeColor = useCallback((id: string) => {
    setState(prev => {
      const colors = prev.colors.filter(c => c.id !== id);
      const next = { ...prev, colors };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const setFormat = useCallback((format: ExportFormat) => updateState({ activeFormat: format }), [updateState]);
  const setAlgorithm = useCallback((algorithm: Algorithm) => updateState({ algorithm }), [updateState]);
  const setMockupView = useCallback((mockupView: MockupView) => updateState({ mockupView }), [updateState]);
  const setMockupDevice = useCallback((mockupDevice: MockupDevice) => updateState({ mockupDevice }), [updateState]);

  return {
    state,
    getState,
    updateState,
    setColors,
    updateColor,
    removeColor,
    setFormat,
    setAlgorithm,
    setMockupView,
    setMockupDevice,
    persist,
  };
}
