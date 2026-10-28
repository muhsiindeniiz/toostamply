import { useState, useCallback } from 'react';
import { defaultSignatureData, isTemplateId } from '@/types/signature';
import type { SignatureData } from '@/types/signature';

const STORAGE_KEY = 'toostamply_data';

// Saved data may predate newer fields (logo, extra templates), so merge over defaults
function loadSaved(): SignatureData {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultSignatureData;
  const parsed = JSON.parse(saved) as Partial<SignatureData>;
  return {
    ...defaultSignatureData,
    ...parsed,
    template: isTemplateId(parsed.template) ? parsed.template : defaultSignatureData.template,
    socials: { ...defaultSignatureData.socials, ...parsed.socials },
  };
}

function persist(data: SignatureData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Quota exceeded (e.g. a large embedded logo) — keep working in memory
  }
}

export const useSignatureData = () => {
  const [data, setData] = useState<SignatureData>(() => {
    try {
      return loadSaved();
    } catch {
      return defaultSignatureData;
    }
  });

  const updateData = useCallback((updates: Partial<SignatureData>) => {
    setData(prev => {
      const next = { ...prev, ...updates };
      persist(next);
      return next;
    });
  }, []);

  const updateSocial = useCallback((platform: keyof SignatureData['socials'], value: string) => {
    setData(prev => {
      const next = { ...prev, socials: { ...prev.socials, [platform]: value } };
      persist(next);
      return next;
    });
  }, []);

  return { data, updateData, updateSocial };
};
