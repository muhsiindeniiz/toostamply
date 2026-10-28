export const TEMPLATE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;
export type TemplateId = typeof TEMPLATE_IDS[number];

export function isTemplateId(value: unknown): value is TemplateId {
  return TEMPLATE_IDS.includes(value as TemplateId);
}

export interface SignatureData {
  fullName: string;
  jobTitle: string;
  company: string;
  department: string;
  email: string;
  phone: string;
  mobile: string;
  website: string;
  address: string;
  /** Hosted image URL or an embedded data: URL from an upload */
  logoUrl: string;
  /** Natural pixel size of the logo, used to emit explicit width/height for Outlook */
  logoWidth: number;
  logoHeight: number;
  logoSize: 'sm' | 'md' | 'lg';
  logoShape: 'square' | 'rounded' | 'circle';
  template: TemplateId;
  accentColor: string;
  fontFamily: string;
  fontSize: 'sm' | 'md' | 'lg';
  dividerStyle: 'none' | 'line' | 'dots' | 'space';
  socials: {
    linkedin: string;
    twitter: string;
    github: string;
    instagram: string;
    youtube: string;
    facebook: string;
    tiktok: string;
    dribbble: string;
    behance: string;
    medium: string;
  };
}

export const defaultSignatureData: SignatureData = {
  fullName: '',
  jobTitle: '',
  company: '',
  department: '',
  email: '',
  phone: '',
  mobile: '',
  website: '',
  address: '',
  logoUrl: '',
  logoWidth: 0,
  logoHeight: 0,
  logoSize: 'md',
  logoShape: 'rounded',
  template: 1,
  accentColor: '#2563EB',
  fontFamily: 'Inter',
  fontSize: 'md',
  dividerStyle: 'line',
  socials: {
    linkedin: '', twitter: '', github: '', instagram: '',
    youtube: '', facebook: '', tiktok: '', dribbble: '',
    behance: '', medium: ''
  }
};

export type SocialPlatform = keyof SignatureData['socials'];

export const SOCIAL_PLATFORMS: { id: SocialPlatform; label: string; placeholder: string }[] = [
  { id: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
  { id: 'twitter', label: 'Twitter / X', placeholder: 'https://x.com/username' },
  { id: 'github', label: 'GitHub', placeholder: 'https://github.com/username' },
  { id: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/username' },
  { id: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@channel' },
  { id: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/page' },
  { id: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@username' },
  { id: 'dribbble', label: 'Dribbble', placeholder: 'https://dribbble.com/username' },
  { id: 'behance', label: 'Behance', placeholder: 'https://behance.net/username' },
  { id: 'medium', label: 'Medium', placeholder: 'https://medium.com/@username' },
];

export interface FontOption {
  name: string;
  /** Google Fonts family param (e.g. 'Inter' or 'Open+Sans') */
  googleFamily: string;
  /** CSS fallback stack after the Google Font name */
  fallback: string;
  /** Whether it's a serif font */
  serif: boolean;
}

export const FONT_OPTIONS: FontOption[] = [
  { name: 'Inter', googleFamily: 'Inter', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Roboto', googleFamily: 'Roboto', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Open Sans', googleFamily: 'Open+Sans', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Lato', googleFamily: 'Lato', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Montserrat', googleFamily: 'Montserrat', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Poppins', googleFamily: 'Poppins', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Nunito', googleFamily: 'Nunito', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Raleway', googleFamily: 'Raleway', fallback: 'Arial, Helvetica, sans-serif', serif: false },
  { name: 'Georgia', googleFamily: '', fallback: 'Times New Roman, Times, serif', serif: true },
  { name: 'Merriweather', googleFamily: 'Merriweather', fallback: 'Georgia, Times New Roman, serif', serif: true },
  { name: 'Playfair Display', googleFamily: 'Playfair+Display', fallback: 'Georgia, Times New Roman, serif', serif: true },
];

/** Build a Google Fonts CSS URL for a given font */
export function getGoogleFontUrl(font: FontOption): string {
  if (!font.googleFamily) return '';
  return `https://fonts.googleapis.com/css2?family=${font.googleFamily}:wght@400;600;700&display=swap`;
}

/** Get a FontOption by name */
export function getFontOption(name: string): FontOption {
  return FONT_OPTIONS.find(f => f.name === name) ?? FONT_OPTIONS[0];
}

export const COLOR_PRESETS = [
  '#2563EB', '#7C3AED', '#DC2626', '#D97706', '#059669', '#0891B2', '#DB2777', '#111827'
] as const;

export const FONT_SIZE_MAP = { sm: '13px', md: '14px', lg: '15px' } as const;
