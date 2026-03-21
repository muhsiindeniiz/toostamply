import type { SignatureData, SocialPlatform } from '@/types/signature';
import { getFontOption } from '@/types/signature';
import { getSocialIconHtml } from './socialIcons';
import { phoneLinkHtml } from '@/lib/utils';

const fontSize = (data: SignatureData) => ({ sm: '13px', md: '14px', lg: '15px' }[data.fontSize]);
const fontStack = (data: SignatureData) => { const f = getFontOption(data.fontFamily); return `'${f.name}', ${f.fallback}`; };

function renderSocials(data: SignatureData): string {
  const entries = Object.entries(data.socials).filter(([, url]) => url.trim() !== '');
  if (entries.length === 0) return '';
  return entries.map(([platform, url]) => getSocialIconHtml(platform as SocialPlatform, url, data.accentColor, 18)).join('');
}

function renderDivider(data: SignatureData): string {
  const color = data.accentColor;
  switch (data.dividerStyle) {
    case 'line': return `<tr><td colspan="3" style="padding:14px 0;"><table cellpadding="0" cellspacing="0" border="0" width="100%" role="presentation"><tr><td style="border-top:1px solid ${color}; opacity:0.25;"></td></tr></table></td></tr>`;
    case 'dots': return `<tr><td colspan="3" style="padding:14px 0;color:${color};opacity:0.35;font-size:12px;letter-spacing:4px;">&#8226; &#8226; &#8226; &#8226; &#8226;</td></tr>`;
    case 'space': return `<tr><td colspan="3" style="padding:16px 0;"></td></tr>`;
    default: return '';
  }
}

export function renderPillar(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const contactItems: string[] = [];
  if (data.email) contactItems.push(`<td style="padding-right:16px;font-size:12px;font-family:${ff};color:#555555;white-space:nowrap;line-height:1.4;"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="${color}" style="vertical-align:middle;margin-right:8px;"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg><a href="mailto:${data.email}" style="color:#555555;text-decoration:none;vertical-align:middle;">${data.email}</a></td>`);
  if (data.phone) contactItems.push(`<td style="padding-right:16px;font-size:12px;font-family:${ff};color:#555555;white-space:nowrap;line-height:1.4;"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="${color}" style="vertical-align:middle;margin-right:8px;"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>${phoneLinkHtml(data.phone, `color:#555555;font-size:12px;font-family:${ff};vertical-align:middle`)}</td>`);
  if (data.mobile) contactItems.push(`<td style="padding-right:16px;font-size:12px;font-family:${ff};color:#555555;white-space:nowrap;line-height:1.4;"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="${color}" style="vertical-align:middle;margin-right:8px;"><path d="M15.5 1h-8A2.5 2.5 0 005 3.5v17A2.5 2.5 0 007.5 23h8a2.5 2.5 0 002.5-2.5v-17A2.5 2.5 0 0015.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z"/></svg>${phoneLinkHtml(data.mobile, `color:#555555;font-size:12px;font-family:${ff};vertical-align:middle`)}</td>`);
  if (data.website) contactItems.push(`<td style="padding-right:16px;font-size:12px;font-family:${ff};color:#555555;white-space:nowrap;line-height:1.4;"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="${color}" style="vertical-align:middle;margin-right:8px;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg><a href="${data.website}" style="color:${color};text-decoration:none;vertical-align:middle;">${data.website.replace(/^https?:\/\//, '')}</a></td>`);

  const socialsHtml = renderSocials(data);

  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:500px;">
  <tr>
    <td style="vertical-align:middle;padding-bottom:4px;">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation">
        <tr><td style="font-size:20px;font-weight:bold;color:#1a1a1a;font-family:${ff};white-space:nowrap;">${data.fullName}</td></tr>
      </table>
    </td>
    <td style="width:20px;vertical-align:middle;padding-bottom:4px;" width="20">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation" style="height:36px;margin:0 auto;">
        <tr><td style="border-left:2px solid ${color};opacity:0.4;width:2px;height:36px;" width="2"></td></tr>
      </table>
    </td>
    <td style="vertical-align:middle;padding-left:12px;padding-bottom:4px;">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation">
        ${data.jobTitle ? `<tr><td style="font-size:${fs};color:#333333;font-family:${ff};font-weight:600;line-height:1.5;">${data.jobTitle}</td></tr>` : ''}
        ${data.company ? `<tr><td style="font-size:12px;color:#888888;font-family:${ff};line-height:1.5;padding-top:2px;">${data.company}${data.department ? ` &middot; ${data.department}` : ''}</td></tr>` : ''}
      </table>
    </td>
  </tr>
  ${renderDivider(data)}
  ${contactItems.length > 0 ? `<tr><td colspan="3" style="padding-top:4px;"><table cellpadding="0" cellspacing="0" border="0" role="presentation"><tr>${contactItems.join('')}</tr></table></td></tr>` : ''}
  ${data.address ? `<tr><td colspan="3" style="padding-top:8px;font-size:12px;color:#888888;font-family:${ff};line-height:1.4;">${data.address}</td></tr>` : ''}
  ${socialsHtml ? `<tr><td colspan="3" style="padding-top:10px;">${socialsHtml}</td></tr>` : ''}
</table>`;
}
