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

function renderDivider(data: SignatureData): string {
  const color = data.accentColor;
  switch (data.dividerStyle) {
    case 'line': return `<tr><td colspan="2" style="padding:10px 0;"><table cellpadding="0" cellspacing="0" border="0" width="100%" role="presentation"><tr><td style="border-top:1px solid ${color}; opacity:0.3;"></td></tr></table></td></tr>`;
    case 'dots': return `<tr><td colspan="2" style="padding:10px 0;color:${color};opacity:0.4;font-size:12px;letter-spacing:4px;">&#8226; &#8226; &#8226; &#8226; &#8226;</td></tr>`;
    case 'space': return `<tr><td colspan="2" style="padding:14px 0;"></td></tr>`;
    default: return '';
  }
}

export function renderPrism(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const leftContact: string[] = [];
  if (data.email) leftContact.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;"><a href="mailto:${data.email}" style="color:#555555;text-decoration:none;">${data.email}</a></td></tr>`);
  if (data.phone) leftContact.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;">${phoneLinkHtml(data.phone, `color:#555555;font-size:12px;font-family:${ff}`)}</td></tr>`);
  if (data.mobile) leftContact.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;">${phoneLinkHtml(data.mobile, `color:#555555;font-size:12px;font-family:${ff}`)}</td></tr>`);

  const rightContact: string[] = [];
  if (data.website) rightContact.push(`<tr><td style="font-size:12px;font-family:${ff};padding:4px 0;line-height:1.4;"><a href="${data.website}" style="color:${color};text-decoration:none;">${data.website.replace(/^https?:\/\//, '')}</a></td></tr>`);
  if (data.address) rightContact.push(`<tr><td style="font-size:12px;color:#555555;font-family:${ff};padding:4px 0;line-height:1.4;">${data.address}</td></tr>`);

  const socialsHtml = renderSocials(data);

  const hasContact = leftContact.length > 0 || rightContact.length > 0;
  const logo = logoImg(data, 44);

  return `<!--[if mso]><table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border:1px solid ${color};border-radius:8px;mso-border-radius:8px;"><tr><td style="padding:16px;"><![endif]-->
<!--[if !mso]><!--><table cellpadding="0" cellspacing="0" border="0" role="presentation" style="font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:500px;border:1px solid ${color};border-radius:8px;overflow:hidden;">
  <tr>
    <td style="padding:18px;" colspan="2">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation" width="100%">
        <tr>
          <td colspan="2">
            <table cellpadding="0" cellspacing="0" border="0" role="presentation"><tr>
            ${logo ? `<td style="vertical-align:middle;padding-right:14px;">${logo}</td>` : ''}
            <td style="vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0" role="presentation">
              <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};padding-bottom:4px;white-space:nowrap;">${data.fullName}</td></tr>
              ${data.jobTitle ? `<tr><td style="font-size:${fs};color:${color};font-family:${ff};">${data.jobTitle}${data.company ? ` &middot; <span style="color:#888888;">${data.company}</span>` : ''}${data.department ? ` <span style="color:#aaaaaa;">&middot; ${data.department}</span>` : ''}</td></tr>` : (data.company ? `<tr><td style="font-size:${fs};color:#888888;font-family:${ff};">${data.company}${data.department ? ` &middot; ${data.department}` : ''}</td></tr>` : '')}
            </table>
            </td></tr></table>
          </td>
        </tr>
        ${renderDivider(data)}
        ${hasContact ? `<tr>
          <td style="vertical-align:top;width:50%;padding-right:16px;">
            <table cellpadding="0" cellspacing="0" border="0" role="presentation">
              ${leftContact.join('')}
            </table>
          </td>
          <td style="vertical-align:top;width:50%;">
            <table cellpadding="0" cellspacing="0" border="0" role="presentation">
              ${rightContact.join('')}
            </table>
          </td>
        </tr>` : ''}
        ${socialsHtml ? `<tr><td colspan="2" style="padding-top:10px;text-align:right;">${socialsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table><!--<![endif]-->
<!--[if mso]></td></tr></table><![endif]-->`;
}
