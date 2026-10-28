import type { SignatureData } from '@/types/signature';
import type { ContactItem } from './shared';
import { CONTACT_LABELS, companyLine, contactBlock, contactItems, dividerRow, fontSize, fontStack, logoImg, socialIcons, table } from './shared';

/** Executive: spaced uppercase name, italic title, labelled contact table, logo top-right */
export function renderRegent(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const logo = logoImg(data, 56);
  const items = contactItems(data, ff, '#333333');
  const socials = socialIcons(data, '#888888', 16);
  const company = companyLine(data, ' &nbsp;|&nbsp; ');

  const row = (item: ContactItem) =>
    `<tr><td style="padding:3px 14px 3px 0;vertical-align:top;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#999999;font-family:${ff};line-height:1.8;white-space:nowrap;">${CONTACT_LABELS[item.kind].long}</td>` +
    `<td style="padding:3px 0;vertical-align:top;line-height:1.5;">${item.html}</td></tr>`;

  const cols = logo ? 2 : 1;

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;`)}
  <tr>
    <td style="vertical-align:top;">
      ${table()}
        <tr><td style="font-size:16px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#1a1a1a;font-family:${ff};line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
        ${data.jobTitle ? `<tr><td style="font-size:13px;font-style:italic;color:#666666;font-family:${ff};padding-top:3px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
        ${company ? `<tr><td style="font-size:11px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${color};font-family:${ff};padding-top:4px;line-height:1.4;">${company}</td></tr>` : ''}
      </table>
    </td>
    ${logo ? `<td style="vertical-align:top;padding-left:28px;text-align:right;" align="right">${logo}</td>` : ''}
  </tr>
  ${items.length || socials ? dividerRow(data, cols, 12) : ''}
  ${items.length ? `<tr><td${cols > 1 ? ` colspan="${cols}"` : ''}>${contactBlock(items, row, 5)}</td></tr>` : ''}
  ${socials ? `<tr><td${cols > 1 ? ` colspan="${cols}"` : ''} style="padding-top:10px;">${socials}</td></tr>` : ''}
</table>`;
}
