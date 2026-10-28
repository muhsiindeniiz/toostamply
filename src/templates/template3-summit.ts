import type { SignatureData, SocialPlatform } from '@/types/signature';
import { getFontOption } from '@/types/signature';
import { getSocialIconHtml } from './socialIcons';
import { phoneLinkHtml } from '@/lib/utils';
import { logoImg } from './shared';

const fontSize = (data: SignatureData) => ({ sm: '13px', md: '14px', lg: '15px' }[data.fontSize]);
const fontStack = (data: SignatureData) => { const f = getFontOption(data.fontFamily); return `'${f.name}', ${f.fallback}`; };

function renderSocials(data: SignatureData): string {
  const entries = Object.entries(data.socials).filter(([, url]) => url.trim() !== '');
  if (entries.length === 0) return '';
  return entries.map(([platform, url]) => getSocialIconHtml(platform as SocialPlatform, url, data.accentColor, 18)).join('');
}


export function renderSummit(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const leftItems: string[] = [];
  if (data.email) leftItems.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;"><a href="mailto:${data.email}" style="color:#555555;text-decoration:none;">${data.email}</a></td></tr>`);
  if (data.phone) leftItems.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;">${phoneLinkHtml(data.phone, `color:#555555;font-size:12px;font-family:${ff}`)}</td></tr>`);
  if (data.mobile) leftItems.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;">${phoneLinkHtml(data.mobile, `color:#555555;font-size:12px;font-family:${ff}`)}</td></tr>`);

  const rightItems: string[] = [];
  if (data.website) rightItems.push(`<tr><td style="font-size:12px;font-family:${ff};padding:4px 0;line-height:1.4;"><a href="${data.website}" style="color:${color};text-decoration:none;">${data.website.replace(/^https?:\/\//, '')}</a></td></tr>`);
  if (data.address) rightItems.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;">${data.address}</td></tr>`);

  const socialsHtml = renderSocials(data);
  const logo = logoImg(data, 38);
  const hasContact = leftItems.length > 0 || rightItems.length > 0;

  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:500px;border-collapse:collapse;">
  <tr>
    <td style="background-color:${color};padding:16px 20px;border-radius:4px 4px 0 0;" colspan="2">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation" width="100%">
        <tr><td style="vertical-align:middle;">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation">
        <tr><td style="font-size:20px;font-weight:bold;color:#ffffff;font-family:${ff};padding-bottom:4px;line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
        ${data.jobTitle ? `<tr><td style="font-size:13px;color:rgba(255,255,255,0.8);font-family:${ff};line-height:1.4;">${data.jobTitle}${data.company ? ` at ${data.company}` : ''}${data.department ? ` &middot; ${data.department}` : ''}</td></tr>` : (data.company ? `<tr><td style="font-size:13px;color:rgba(255,255,255,0.8);font-family:${ff};line-height:1.4;">${data.company}${data.department ? ` &middot; ${data.department}` : ''}</td></tr>` : '')}
      </table>
        </td>
        ${logo ? `<td style="vertical-align:middle;text-align:right;padding-left:16px;" align="right"><table cellpadding="0" cellspacing="0" border="0" role="presentation" align="right" style="background-color:#ffffff;border-radius:6px;"><tr><td style="padding:6px;">${logo}</td></tr></table></td>` : ''}
        </tr>
      </table>
    </td>
  </tr>
  ${hasContact ? `<tr>
    <td colspan="2" style="padding:14px 20px 0 20px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" role="presentation">
        <tr>
          ${leftItems.length > 0 ? `<td style="vertical-align:top;width:50%;padding-right:16px;"><table cellpadding="0" cellspacing="0" border="0" role="presentation">${leftItems.join('')}</table></td>` : ''}
          ${rightItems.length > 0 ? `<td style="vertical-align:top;width:50%;"><table cellpadding="0" cellspacing="0" border="0" role="presentation">${rightItems.join('')}</table></td>` : ''}
        </tr>
      </table>
    </td>
  </tr>` : ''}
  ${socialsHtml ? `<tr><td colspan="2" style="padding:12px 20px 6px 20px;">${socialsHtml}</td></tr>` : ''}
</table>`;
}
