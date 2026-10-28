import type { SignatureData } from '@/types/signature';
import { companyLine, contactItems, fontSize, fontStack, inlineContacts, logoImg, socialIcons, table, tint } from './shared';

/** Accent strip across the top, name left / logo right, contacts on one line */
export function renderBeacon(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const logo = logoImg(data, 44);
  const items = contactItems(data, ff).filter(i => i.kind !== 'address');
  const socials = socialIcons(data, color, 18);
  const company = companyLine(data);
  const sep = `<span style="color:${tint(color, 0.45)};padding:0 7px;">&#9679;</span>`;

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;`)}
  <tr><td style="background-color:${color};height:4px;font-size:0;line-height:0;border-radius:2px;" height="4">&nbsp;</td></tr>
  <tr><td style="padding-top:14px;">
    ${table('', 'width="100%"')}<tr>
      <td style="vertical-align:middle;">
        ${table()}
          <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
          ${data.jobTitle || company ? `<tr><td style="font-size:13px;color:#666666;font-family:${ff};padding-top:2px;line-height:1.4;">${[data.jobTitle && `<span style="color:${color};font-weight:600;">${data.jobTitle}</span>`, company].filter(Boolean).join(' &middot; ')}</td></tr>` : ''}
        </table>
      </td>
      ${logo ? `<td style="vertical-align:middle;padding-left:24px;text-align:right;" align="right">${logo}</td>` : ''}
    </tr></table>
  </td></tr>
  ${items.length ? `<tr><td style="padding-top:12px;font-size:12px;font-family:${ff};line-height:1.6;">${inlineContacts(items, sep)}</td></tr>` : ''}
  ${data.address ? `<tr><td style="padding-top:4px;font-size:11px;color:#999999;font-family:${ff};line-height:1.4;">${data.address}</td></tr>` : ''}
  ${socials ? `<tr><td style="padding-top:10px;">${socials}</td></tr>` : ''}
</table>`;
}
