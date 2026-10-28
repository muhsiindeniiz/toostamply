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
  return entries.map(([platform, url]) => getSocialIconHtml(platform as SocialPlatform, url, '#ffffff', 16)).join('');
}


export function renderStudio(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const socialsHtml = renderSocials(data);

  const contactFields: { label: string; value: string; isLink?: boolean; href?: string; rawHtml?: string }[] = [];
  if (data.email) contactFields.push({ label: 'Email', value: data.email, isLink: true, href: `mailto:${data.email}` });
  if (data.phone) contactFields.push({ label: 'Phone', value: data.phone, rawHtml: phoneLinkHtml(data.phone, `color:#555555;font-size:12px;font-family:${ff}`) });
  if (data.mobile) contactFields.push({ label: 'Mobile', value: data.mobile, rawHtml: phoneLinkHtml(data.mobile, `color:#555555;font-size:12px;font-family:${ff}`) });
  if (data.website) contactFields.push({ label: 'Web', value: data.website.replace(/^https?:\/\//, ''), isLink: true, href: data.website });
  if (data.address) contactFields.push({ label: 'Address', value: data.address });

  const contactHtml = contactFields.map(f => {
    const val = f.rawHtml
      ? f.rawHtml
      : f.isLink
      ? `<a href="${f.href}" style="color:${color};text-decoration:none;font-size:12px;font-family:${ff};">${f.value}</a>`
      : `<span style="color:#555555;font-size:12px;font-family:${ff};">${f.value}</span>`;
    return `<tr>
      <td style="padding:5px 0;">
        <span style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#999999;font-family:${ff};display:block;padding-bottom:3px;line-height:1.3;">${f.label}</span>
        ${val}
      </td>
    </tr>`;
  }).join('');

  const logo = logoImg(data, 36);

  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:500px;">
  <tr>
    <td style="background-color:${color};padding:20px 18px;vertical-align:top;width:170px;border-radius:4px 0 0 4px;" width="170">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation">
        ${logo ? `<tr><td style="padding-bottom:14px;"><table cellpadding="0" cellspacing="0" border="0" role="presentation" style="background-color:#ffffff;border-radius:6px;"><tr><td style="padding:6px;">${logo}</td></tr></table></td></tr>` : ''}
        <tr><td style="font-size:18px;font-weight:bold;color:#ffffff;font-family:${ff};padding-bottom:6px;line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
        ${data.jobTitle ? `<tr><td style="font-size:12px;color:rgba(255,255,255,0.8);font-family:${ff};padding-bottom:4px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
        ${data.company ? `<tr><td style="font-size:11px;color:rgba(255,255,255,0.65);font-family:${ff};line-height:1.4;">${data.company}${data.department ? ` &middot; ${data.department}` : ''}</td></tr>` : ''}
        ${socialsHtml ? `<tr><td style="padding-top:12px;"><table cellpadding="0" cellspacing="0" border="0" role="presentation"><tr><td style="border-top:1px solid rgba(255,255,255,0.3);padding-top:12px;">${socialsHtml}</td></tr></table></td></tr>` : ''}
      </table>
    </td>
    <td style="background-color:#f9f9f9;padding:20px 18px;vertical-align:top;border-radius:0 4px 4px 0;">
      <table cellpadding="0" cellspacing="0" border="0" role="presentation">
        ${contactHtml}
      </table>
    </td>
  </tr>
</table>`;
}
