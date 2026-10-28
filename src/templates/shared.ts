import type { SignatureData, SocialPlatform } from '@/types/signature';
import { getFontOption } from '@/types/signature';
import { getSocialIconSvg } from './socialIcons';
import { phoneLinkHtml } from '@/lib/utils';

export const fontSize = (data: SignatureData) => ({ sm: '13px', md: '14px', lg: '15px' }[data.fontSize]);
export const fontStack = (data: SignatureData) => { const f = getFontOption(data.fontFamily); return `'${f.name}', ${f.fallback}`; };

const TABLE = 'cellpadding="0" cellspacing="0" border="0" role="presentation"';
export const table = (style = '', attrs = '') => `<table ${TABLE}${attrs ? ` ${attrs}` : ''}${style ? ` style="${style}"` : ''}>`;

export const attr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function websiteHref(url: string): string {
  if (!url) return '';
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export const websiteLabel = (url: string) => url.replace(/^https?:\/\//i, '').replace(/\/$/, '');

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** Mix a hex color with white. amount=0 → original, amount=1 → white. */
export function tint(hex: string, amount: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#f5f5f5';
  const n = parseInt(m[1], 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  const r = mix((n >> 16) & 255), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export const companyLine = (data: SignatureData, sep = ' &middot; ') =>
  [data.company, data.department].filter(Boolean).join(sep);

// ── Socials ──────────────────────────────────────────────────────────────

export const socialEntries = (data: SignatureData) =>
  (Object.entries(data.socials) as [SocialPlatform, string][]).filter(([, url]) => url.trim() !== '');

export function socialIcons(data: SignatureData, color: string, size = 18, margin = '0 8px 0 0'): string {
  return socialEntries(data).map(([platform, url]) =>
    `<a href="${attr(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;vertical-align:middle;margin:${margin};text-decoration:none;">${getSocialIconSvg(platform, color, size)}</a>`
  ).join('');
}

/** Social icons inside solid colored circles */
export function socialBadges(data: SignatureData, bg: string, fg = '#ffffff', size = 24): string {
  const icon = Math.round(size * 0.5);
  const pad = Math.round((size - icon) / 2);
  return socialEntries(data).map(([platform, url]) =>
    `<a href="${attr(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;vertical-align:middle;margin-right:6px;text-decoration:none;">` +
    table(`background-color:${bg};border-radius:50%;`) +
    `<tr><td width="${size}" height="${size}" style="width:${size}px;height:${size}px;padding:0;text-align:center;vertical-align:middle;line-height:0;">` +
    `<div style="padding:${pad}px;line-height:0;">${getSocialIconSvg(platform, fg, icon)}</div>` +
    `</td></tr></table></a>`
  ).join('');
}

// ── Logo ─────────────────────────────────────────────────────────────────

const LOGO_SCALE = { sm: 0.75, md: 1, lg: 1.3 } as const;

export const hasLogo = (data: SignatureData) => data.logoUrl.trim() !== '';

/** Wordmark-style logos read better stacked above the name than squeezed into a side column */
export const isWideLogo = (data: SignatureData) =>
  hasLogo(data) && data.logoShape !== 'circle' && data.logoHeight > 0 && data.logoWidth / data.logoHeight >= 1.6;

/**
 * Fit the logo into a box. `box` is the template's base logo height; wide
 * logos may grow horizontally up to ~2.6× that so wordmarks stay legible.
 */
export function logoDims(data: SignatureData, box: number) {
  const maxH = Math.round(box * LOGO_SCALE[data.logoSize]);
  if (data.logoShape === 'circle') return { w: maxH, h: maxH };
  const maxW = Math.round(maxH * 2.6);
  const w = data.logoWidth || maxH;
  const h = data.logoHeight || maxH;
  const r = Math.min(maxH / h, maxW / w);
  return { w: Math.max(1, Math.round(w * r)), h: Math.max(1, Math.round(h * r)) };
}

export function logoImg(data: SignatureData, box: number, extraStyle = ''): string {
  if (!hasLogo(data)) return '';
  const { w, h } = logoDims(data, box);
  const radius = data.logoShape === 'circle' ? '50%' : data.logoShape === 'rounded' ? `${Math.max(4, Math.round(Math.min(w, h) * 0.16))}px` : '0';
  const alt = attr(data.company || data.fullName || 'Logo');
  const img = `<img src="${attr(data.logoUrl)}" alt="${alt}" width="${w}" height="${h}" style="display:block;width:${w}px;height:${h}px;max-width:${w}px;border:0;outline:none;text-decoration:none;border-radius:${radius};${extraStyle}">`;
  const href = websiteHref(data.website);
  return href
    ? `<a href="${attr(href)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;text-decoration:none;">${img}</a>`
    : img;
}

/** Logo if present, otherwise a circular monogram of the person's initials */
export function logoOrMonogram(data: SignatureData, box: number, ff: string): string {
  if (hasLogo(data)) return logoImg(data, box);
  const size = Math.round(box * LOGO_SCALE[data.logoSize]);
  const text = initials(data.fullName);
  if (!text) return '';
  return table(`background-color:${data.accentColor};border-radius:50%;`) +
    `<tr><td width="${size}" height="${size}" style="width:${size}px;height:${size}px;text-align:center;vertical-align:middle;color:#ffffff;font-family:${ff};font-size:${Math.round(size * 0.38)}px;font-weight:bold;letter-spacing:1px;line-height:${size}px;">${text}</td></tr></table>`;
}

// ── Contact items ───────────────────────────────────────────────────────

export type ContactKind = 'email' | 'phone' | 'mobile' | 'website' | 'address';

export const ICON_PATHS: Record<ContactKind, string> = {
  email: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  phone: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
  mobile: 'M15.5 1h-8A2.5 2.5 0 005 3.5v17A2.5 2.5 0 007.5 23h8a2.5 2.5 0 002.5-2.5v-17A2.5 2.5 0 0015.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z',
  website: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
  address: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
};

export const CONTACT_LABELS: Record<ContactKind, { long: string; short: string }> = {
  email: { long: 'Email', short: 'E' },
  phone: { long: 'Phone', short: 'T' },
  mobile: { long: 'Mobile', short: 'M' },
  website: { long: 'Web', short: 'W' },
  address: { long: 'Address', short: 'A' },
};

export interface ContactItem {
  kind: ContactKind;
  html: string;
}

/**
 * Contact fields as ready-to-place HTML. `textColor` is used for plain values,
 * `linkColor` for the website (the one link worth highlighting).
 */
export function contactItems(data: SignatureData, ff: string, textColor = '#555555', linkColor = data.accentColor, size = '12px'): ContactItem[] {
  // nowrap keeps each value whole; inline layouts still wrap between items
  const base = `color:${textColor};font-size:${size};font-family:${ff};white-space:nowrap`;
  const items: ContactItem[] = [];
  if (data.email) items.push({ kind: 'email', html: `<a href="mailto:${attr(data.email)}" style="${base};text-decoration:none;">${data.email}</a>` });
  if (data.phone) items.push({ kind: 'phone', html: phoneLinkHtml(data.phone, base) });
  if (data.mobile) items.push({ kind: 'mobile', html: phoneLinkHtml(data.mobile, base) });
  if (data.website) items.push({ kind: 'website', html: `<a href="${attr(websiteHref(data.website))}" target="_blank" rel="noopener noreferrer" style="color:${linkColor};font-size:${size};font-family:${ff};white-space:nowrap;text-decoration:none;">${websiteLabel(data.website)}</a>` });
  if (data.address) items.push({ kind: 'address', html: `<span style="color:${textColor};font-size:${size};font-family:${ff};">${data.address}</span>` });
  return items;
}

export const iconSvg = (kind: ContactKind, color: string, size = 12) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" style="display:block;"><path d="${ICON_PATHS[kind]}"/></svg>`;

/** A single contact row: small colored icon + value */
export function iconRow(item: ContactItem, color: string, pad = '3px 0'): string {
  return `<tr><td style="padding:${pad};vertical-align:middle;width:20px;" width="20">${iconSvg(item.kind, color)}</td>` +
    `<td style="padding:${pad};vertical-align:middle;line-height:1.4;">${item.html}</td></tr>`;
}

/** A single contact row: short letter label + value */
export function labelRow(item: ContactItem, color: string, ff: string, pad = '3px 0'): string {
  return `<tr><td style="padding:${pad};padding-right:10px;vertical-align:top;font-size:11px;font-weight:bold;color:${color};font-family:${ff};line-height:1.6;white-space:nowrap;">${CONTACT_LABELS[item.kind].short}</td>` +
    `<td style="padding:${pad};vertical-align:top;line-height:1.5;">${item.html}</td></tr>`;
}

/**
 * Lay out contact rows in one column, or two once there are enough of them
 * to make a single column feel tall. Address always spans the full width.
 */
export function contactBlock(items: ContactItem[], row: (item: ContactItem) => string, twoColumnsFrom = 4): string {
  if (items.length === 0) return '';
  const main = items.filter(i => i.kind !== 'address');
  const address = items.filter(i => i.kind === 'address');
  if (main.length < twoColumnsFrom) return table() + items.map(row).join('') + '</table>';
  const half = Math.ceil(main.length / 2);
  return table() +
    `<tr><td style="vertical-align:top;padding-right:20px;">${table()}${main.slice(0, half).map(row).join('')}</table></td>` +
    `<td style="vertical-align:top;">${table()}${main.slice(half).map(row).join('')}</table></td></tr>` +
    (address.length ? `<tr><td colspan="2">${table()}${address.map(row).join('')}</table></td></tr>` : '') +
    '</table>';
}

/** Contacts on a single wrapped line with a separator between them */
export const inlineContacts = (items: ContactItem[], separator: string) => items.map(i => i.html).join(separator);

export function dividerRow(data: SignatureData, colspan = 1, pad = 10): string {
  const color = data.accentColor;
  const cs = colspan > 1 ? ` colspan="${colspan}"` : '';
  switch (data.dividerStyle) {
    case 'line': return `<tr><td${cs} style="padding:${pad}px 0;">${table('', 'width="100%"')}<tr><td style="border-top:1px solid ${tint(color, 0.7)};font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>`;
    case 'dots': return `<tr><td${cs} style="padding:${pad}px 0;color:${tint(color, 0.5)};font-size:12px;letter-spacing:4px;line-height:1;">&#8226; &#8226; &#8226; &#8226; &#8226;</td></tr>`;
    case 'space': return `<tr><td${cs} style="padding:${Math.round(pad * 1.4)}px 0;"></td></tr>`;
    default: return '';
  }
}
