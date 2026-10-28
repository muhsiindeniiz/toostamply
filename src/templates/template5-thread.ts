import type { SignatureData } from '@/types/signature';
import { getFontOption } from '@/types/signature';
import { phoneLinkHtml } from '@/lib/utils';
import { logoImg } from './shared';

const fontSize = (data: SignatureData) => ({ sm: '13px', md: '14px', lg: '15px' }[data.fontSize]);
const fontStack = (data: SignatureData) => { const f = getFontOption(data.fontFamily); return `'${f.name}', ${f.fallback}`; };

function renderDivider(data: SignatureData): string {
  const color = data.accentColor;
  switch (data.dividerStyle) {
    case 'line': return `<tr><td style="padding:8px 0;"><table cellpadding="0" cellspacing="0" border="0" width="100%" role="presentation"><tr><td style="border-top:1px solid ${color}; opacity:0.3;"></td></tr></table></td></tr>`;
    case 'dots': return `<tr><td style="padding:8px 0;color:${color};opacity:0.4;font-size:12px;letter-spacing:4px;">&#8226; &#8226; &#8226; &#8226; &#8226;</td></tr>`;
    case 'space': return `<tr><td style="padding:12px 0;"></td></tr>`;
    default: return '';
  }
}

export function renderThread(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  // Title line: title · company · department
  const titleParts: string[] = [];
  if (data.jobTitle) titleParts.push(data.jobTitle);
  if (data.company) titleParts.push(data.company);
  if (data.department) titleParts.push(data.department);
  const titleLine = titleParts.length > 0
    ? `<tr><td style="font-size:12px;color:#888888;font-family:${ff};padding-top:4px;line-height:1.4;">${titleParts.join(' <span style="padding:0 6px;">&middot;</span> ')}</td></tr>`
    : '';

  // Contact line: email | phone | website
  const contactParts: string[] = [];
  if (data.email) contactParts.push(`<a href="mailto:${data.email}" style="color:#555555;text-decoration:none;">${data.email}</a>`);
  if (data.phone) contactParts.push(phoneLinkHtml(data.phone, `color:#555555;font-size:12px;font-family:${ff}`));
  if (data.mobile) contactParts.push(phoneLinkHtml(data.mobile, `color:#555555;font-size:12px;font-family:${ff}`));
  if (data.website) contactParts.push(`<a href="${data.website}" style="color:${color};text-decoration:none;">${data.website.replace(/^https?:\/\//, '')}</a>`);
  const contactLine = contactParts.length > 0
    ? `<tr><td style="font-size:12px;font-family:${ff};padding-top:6px;line-height:1.4;">${contactParts.join(' <span style="color:#cccccc;padding:0 6px;">|</span> ')}</td></tr>`
    : '';

  // Address line
  const addressLine = data.address
    ? `<tr><td style="font-size:11px;color:#999999;font-family:${ff};padding-top:4px;line-height:1.4;">${data.address}</td></tr>`
    : '';

  // Socials as plain text links
  const socialEntries = Object.entries(data.socials).filter(([, url]) => url.trim() !== '');
  const platformLabels: Record<string, string> = {
    linkedin: 'LinkedIn', twitter: 'Twitter', github: 'GitHub',
    instagram: 'Instagram', youtube: 'YouTube', facebook: 'Facebook',
    tiktok: 'TikTok', dribbble: 'Dribbble', behance: 'Behance', medium: 'Medium',
  };
  const socialsLine = socialEntries.length > 0
    ? `<tr><td style="font-size:11px;font-family:${ff};padding-top:8px;line-height:1.4;">${socialEntries.map(([platform, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:${color};text-decoration:none;margin-right:12px;">${platformLabels[platform] || platform}</a>`).join('')}</td></tr>`
    : '';

  const logo = logoImg(data, 32);

  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:500px;">
  ${logo ? `<tr><td style="padding-bottom:10px;">${logo}</td></tr>` : ''}
  <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};white-space:nowrap;">${data.fullName}</td></tr>
  ${renderDivider(data)}
  ${titleLine}
  ${contactLine}
  ${addressLine}
  ${socialsLine}
</table>`;
}
