import { useState, useCallback } from 'react';
import { defaultSignatureData } from '@/types/signature';
import type { SignatureData } from '@/types/signature';

const STORAGE_KEY = 'toostamply_data';

export const useSignatureData = () => {
  const [data, setData] = useState<SignatureData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultSignatureData;
    } catch {
      return defaultSignatureData;
    }
  });

  const updateData = useCallback((updates: Partial<SignatureData>) => {
    setData(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const updateSocial = useCallback((platform: keyof SignatureData['socials'], value: string) => {
    setData(prev => {
      const next = { ...prev, socials: { ...prev.socials, [platform]: value } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { data, updateData, updateSocial };
};
