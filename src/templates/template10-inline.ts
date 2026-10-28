import type { SignatureData } from '@/types/signature';
import { companyLine, contactItems, fontSize, fontStack, inlineContacts, logoImg, socialIcons, table, tint } from './shared';

/** Compact three-line signature with the logo (or an accent rule) on the left */
export function renderInline(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const logo = logoImg(data, 40);
  const items = contactItems(data, ff, '#555555', color, '12px').filter(i => i.kind !== 'address');
  const socials = socialIcons(data, color, 14);
  const role = [data.jobTitle, companyLine(data, ', ')].filter(Boolean).join(' &middot; ');
  const sep = `<span style="color:${color};padding:0 6px;">&middot;</span>`;

  // Without a logo the vertical rule itself carries the accent
  const contentStyle = logo
    ? 'padding-left:14px;'
    : `border-left:3px solid ${color};padding-left:12px;`;

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;`)}
  <tr>
    ${logo ? `<td style="vertical-align:middle;padding-right:14px;border-right:1px solid ${tint(color, 0.7)};">${logo}</td>` : ''}
    <td style="vertical-align:middle;${contentStyle}">
      ${table()}
        <tr><td style="font-family:${ff};line-height:1.4;">
          <span style="font-size:15px;font-weight:bold;color:#1a1a1a;">${data.fullName}</span>${role ? `<span style="font-size:12px;color:#888888;padding-left:8px;">${role}</span>` : ''}
        </td></tr>
        ${items.length ? `<tr><td style="padding-top:3px;font-size:12px;font-family:${ff};line-height:1.5;">${inlineContacts(items, sep)}</td></tr>` : ''}
        ${data.address ? `<tr><td style="padding-top:2px;font-size:11px;color:#999999;font-family:${ff};line-height:1.4;">${data.address}</td></tr>` : ''}
        ${socials ? `<tr><td style="padding-top:5px;">${socials}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
}
