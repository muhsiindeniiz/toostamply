import { useState, useEffect, useCallback, useRef } from 'react';
import { defaultQRState, type QRState } from '@/types/qrCode';

const STORAGE_KEY = 'toostamply_qr';

function loadState(): QRState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultQRState;
    const parsed = JSON.parse(raw);
    // Don't let saved empty strings override new non-empty defaults
    const cleaned: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (value !== '' || (defaultQRState as unknown as Record<string, unknown>)[key] === '') {
        cleaned[key] = value;
      }
    }
    return { ...defaultQRState, ...cleaned, logoFile: null };
  } catch {
    return defaultQRState;
  }
}

function serializeState(state: QRState): string {
  const { logoFile, ...rest } = state;
  void logoFile;
  return JSON.stringify(rest);
}

export function useQRState() {
  const [state, setState] = useState<QRState>(loadState);
  const isInitial = useRef(true);

  useEffect(() => {
    if (isInitial.current) {
      isInitial.current = false;
      return;
    }
    localStorage.setItem(STORAGE_KEY, serializeState(state));
  }, [state]);

  const update = useCallback((partial: Partial<QRState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  return { state, update };
}
