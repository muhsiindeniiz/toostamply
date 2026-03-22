import type { GradientState } from '@/types/gradient';

export function encodeGradientState(state: GradientState): string {
  const json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json)));
}

export function decodeGradientState(encoded: string): Partial<GradientState> | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function getShareURL(state: GradientState): string {
  const encoded = encodeGradientState(state);
  return `${window.location.origin}/gradient?g=${encoded}`;
}
