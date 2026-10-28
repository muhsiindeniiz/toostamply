import type { SignatureData } from '@/types/signature';
import { defaultSignatureData } from '@/types/signature';

/** Placeholder brand mark so template previews show where a logo goes */
export function sampleLogoUrl(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="26" fill="${color}"/><path d="M30 84 52 38l14 28 8-14 16 32z" fill="#ffffff"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const sampleSignatureData: SignatureData = {
  ...defaultSignatureData,
  fullName: 'Alex Morgan',
  jobTitle: 'Senior Product Designer',
  company: 'Studio Collective',
  email: 'alex@studiocollective.co',
  phone: '+1 (415) 555-0123',
  website: 'studiocollective.co',
  logoUrl: sampleLogoUrl(defaultSignatureData.accentColor),
  logoWidth: 120,
  logoHeight: 120,
  socials: { ...defaultSignatureData.socials, linkedin: '#', twitter: '#' },
};

/**
 * Data for template previews: the user's own details once they've started,
 * otherwise the sample person rendered in the user's chosen style.
 */
export function previewData(data: SignatureData): SignatureData {
  if (data.fullName.trim()) return data;
  return {
    ...sampleSignatureData,
    accentColor: data.accentColor,
    fontFamily: data.fontFamily,
    fontSize: data.fontSize,
    dividerStyle: data.dividerStyle,
    logoSize: data.logoSize,
    logoShape: data.logoShape,
    ...(data.logoUrl
      ? { logoUrl: data.logoUrl, logoWidth: data.logoWidth, logoHeight: data.logoHeight }
      : { logoUrl: sampleLogoUrl(data.accentColor) }),
  };
}
