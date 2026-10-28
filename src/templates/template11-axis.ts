import type { SignatureData } from '@/types/signature';
import { companyLine, contactItems, fontSize, fontStack, inlineContacts, logoImg, socialIcons, table } from './shared';

/** Everything centered on one axis: logo, name, short accent rule, contacts */
export function renderAxis(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const logo = logoImg(data, 52, 'margin:0 auto;');
  const items = contactItems(data, ff).filter(i => i.kind !== 'address');
  const socials = socialIcons(data, color, 18);
  const company = companyLine(data);
  const sep = '<span style="color:#cccccc;padding:0 6px;">|</span>';
  const center = 'text-align:center;';

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:460px;`)}
  ${logo ? `<tr><td align="center" style="${center}padding-bottom:12px;">${logo}</td></tr>` : ''}
  <tr><td align="center" style="${center}font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};line-height:1.3;">${data.fullName}</td></tr>
  ${data.jobTitle ? `<tr><td align="center" style="${center}font-size:13px;color:${color};font-family:${ff};padding-top:2px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
  ${company ? `<tr><td align="center" style="${center}font-size:12px;color:#888888;font-family:${ff};line-height:1.4;">${company}</td></tr>` : ''}
  ${items.length || data.address || socials ? `<tr><td align="center" style="${center}padding:10px 0;">
    ${table('margin:0 auto;', 'align="center"')}<tr><td width="40" style="width:40px;height:2px;background-color:${color};font-size:0;line-height:0;" height="2">&nbsp;</td></tr></table>
  </td></tr>` : ''}
  ${items.length ? `<tr><td align="center" style="${center}font-size:12px;font-family:${ff};line-height:1.6;">${inlineContacts(items, sep)}</td></tr>` : ''}
  ${data.address ? `<tr><td align="center" style="${center}font-size:11px;color:#999999;font-family:${ff};padding-top:2px;line-height:1.4;">${data.address}</td></tr>` : ''}
  ${socials ? `<tr><td align="center" style="${center}padding-top:10px;">${socials}</td></tr>` : ''}
</table>`;
}
