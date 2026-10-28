import type { SignatureData } from '@/types/signature';
import { companyLine, contactBlock, contactItems, dividerRow, fontSize, fontStack, labelRow, logoImg, socialIcons, table } from './shared';

/** Corporate: identity on top, lettered contact grid below with the logo anchored right */
export function renderMeridian(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const logo = logoImg(data, 52);
  const items = contactItems(data, ff, '#444444');
  const socials = socialIcons(data, color, 18);
  const company = companyLine(data);
  const contacts = contactBlock(items, i => labelRow(i, color, ff));

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;`)}
  <tr><td style="font-size:20px;font-weight:bold;color:#1a1a1a;font-family:${ff};line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
  ${data.jobTitle ? `<tr><td style="font-size:13px;color:#333333;font-family:${ff};padding-top:2px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
  ${company ? `<tr><td style="font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${color};font-family:${ff};padding-top:3px;line-height:1.4;">${company}</td></tr>` : ''}
  ${contacts || logo ? dividerRow(data, 1, 10) : ''}
  ${contacts || logo ? `<tr><td>
    ${table('', 'width="100%"')}<tr>
      ${contacts ? `<td style="vertical-align:middle;">${contacts}</td>` : ''}
      ${logo ? `<td style="vertical-align:middle;padding-left:24px;text-align:right;" align="right">${logo}</td>` : ''}
    </tr></table>
  </td></tr>` : ''}
  ${socials ? `<tr><td style="padding-top:10px;">${socials}</td></tr>` : ''}
</table>`;
}
