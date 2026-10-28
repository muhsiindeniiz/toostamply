import type { SignatureData } from '@/types/signature';
import { companyLine, contactBlock, contactItems, dividerRow, fontSize, fontStack, iconRow, isWideLogo, logoImg, logoOrMonogram, socialIcons, table } from './shared';

/** Logo (or initials monogram) beside a stacked identity + icon contact list */
export function renderBadge(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const wide = isWideLogo(data);
  const mark = wide ? '' : logoOrMonogram(data, 64, ff);
  const topLogo = wide ? logoImg(data, 36) : '';
  const items = contactItems(data, ff);
  const socials = socialIcons(data, color, 18);
  const company = companyLine(data);

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;`)}
  <tr>
    ${mark ? `<td style="vertical-align:top;padding-right:18px;">${mark}</td>` : ''}
    <td style="vertical-align:top;">
      ${table()}
        ${topLogo ? `<tr><td style="padding-bottom:12px;">${topLogo}</td></tr>` : ''}
        <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
        ${data.jobTitle ? `<tr><td style="font-size:13px;font-weight:600;color:${color};font-family:${ff};padding-top:2px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
        ${company ? `<tr><td style="font-size:12px;color:#888888;font-family:${ff};line-height:1.4;">${company}</td></tr>` : ''}
        ${items.length || socials ? dividerRow(data, 1, 8) : ''}
        ${items.length ? `<tr><td>${contactBlock(items, i => iconRow(i, color))}</td></tr>` : ''}
        ${socials ? `<tr><td style="padding-top:8px;">${socials}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
}
