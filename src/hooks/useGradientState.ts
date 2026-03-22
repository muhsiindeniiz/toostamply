import { useState, useCallback, useEffect, useRef } from 'react';
import type { GradientState } from '@/types/gradient';
import { defaultGradientState } from '@/types/gradient';

const STORAGE_KEY = 'toostamply_gradient';

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* quota */ }
}

function getInitialState(): GradientState {
  // Check URL share param first
  try {
    const params = new URLSearchParams(window.location.search);
    const g = params.get('g');
    if (g) {
      const json = decodeURIComponent(escape(atob(g)));
      const parsed = JSON.parse(json);
      // Clean URL
      window.history.replaceState(null, '', window.location.pathname);
      return { ...defaultGradientState, ...parsed };
    }
  } catch { /* invalid share param */ }

  const saved = loadJSON<GradientState | null>(STORAGE_KEY, null);
  if (saved) return { ...defaultGradientState, ...saved };
  return { ...defaultGradientState };
}

export function useGradientState() {
  const [state, setState] = useState<GradientState>(getInitialState);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Debounced save to localStorage
  useEffect(() => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveJSON(STORAGE_KEY, state);
    }, 300);
    return () => clearTimeout(saveTimer.current);
  }, [state]);

  const update = useCallback((partial: Partial<GradientState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  return { state, update, setState };
}
