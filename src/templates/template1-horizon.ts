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


export function renderHorizon(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const contactLines: string[] = [];
  if (data.email) contactLines.push(`<a href="mailto:${data.email}" style="color:#555555;text-decoration:none;font-size:12px;font-family:${ff};">${data.email}</a>`);
  if (data.phone) contactLines.push(phoneLinkHtml(data.phone, `color:#555555;font-size:12px;font-family:${ff}`));
  if (data.mobile) contactLines.push(phoneLinkHtml(data.mobile, `color:#555555;font-size:12px;font-family:${ff}`));
  if (data.website) contactLines.push(`<a href="${data.website}" style="color:${color};text-decoration:none;font-size:12px;font-family:${ff};">${data.website.replace(/^https?:\/\//, '')}</a>`);
  if (data.address) contactLines.push(`<span style="color:#555555;font-size:12px;font-family:${ff};">${data.address}</span>`);

  const socialsHtml = renderSocials(data);

  const rightContent = contactLines.map(line => `<tr><td style="padding:4px 0;line-height:1.4;">${line}</td></tr>`).join('');
  const logo = logoImg(data, 44);
  const hasRight = rightContent !== '' || socialsHtml !== '';

  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:500px;">
  <tr>
    <td style="vertical-align:top;">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation">
        <tr>
          <td style="width:4px;background-color:${color};border-radius:2px;" width="4"></td>
          <td style="padding-left:16px;vertical-align:top;">
            <table cellpadding="0" cellspacing="0" border="0" role="presentation">
              ${logo ? `<tr><td style="padding-bottom:10px;">${logo}</td></tr>` : ''}
              <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};padding-bottom:4px;white-space:nowrap;">${data.fullName}</td></tr>
              ${data.jobTitle ? `<tr><td style="font-size:13px;color:${color};font-family:${ff};padding-bottom:2px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
              ${data.company ? `<tr><td style="font-size:13px;color:#888888;font-family:${ff};line-height:1.4;">${data.company}${data.department ? ` &middot; ${data.department}` : ''}</td></tr>` : ''}
            </table>
          </td>
          ${hasRight ? `<td style="width:24px;" width="24"></td>
          <td style="vertical-align:top;padding-left:16px;">
            <table cellpadding="0" cellspacing="0" border="0" role="presentation">
              ${rightContent}
              ${socialsHtml ? `<tr><td style="padding-top:8px;">${socialsHtml}</td></tr>` : ''}
            </table>
          </td>` : ''}
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}
