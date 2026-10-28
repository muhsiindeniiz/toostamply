import type { SignatureData } from '@/types/signature';
import { companyLine, contactBlock, contactItems, fontSize, fontStack, hasLogo, iconRow, isWideLogo, logoImg, logoOrMonogram, socialBadges, table, tint } from './shared';

/** Soft tinted card with the logo in a white tile and round social badges */
export function renderHalo(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const wide = isWideLogo(data);
  const mark = wide ? '' : logoOrMonogram(data, 56, ff);
  const topLogo = wide ? logoImg(data, 34) : '';
  const tile = hasLogo(data) && !wide
    ? `${table('background-color:#ffffff;border-radius:8px;')}<tr><td style="padding:8px;">${mark}</td></tr></table>`
    : mark;
  const items = contactItems(data, ff, '#444444');
  const badges = socialBadges(data, color, '#ffffff', 24);
  const company = companyLine(data);

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;background-color:${tint(color, 0.92)};border-radius:10px;`, `bgcolor="${tint(color, 0.92)}"`)}
  <tr><td style="padding:18px 20px;">
    ${table()}<tr>
      ${tile ? `<td style="vertical-align:top;padding-right:18px;">${tile}</td>` : ''}
      <td style="vertical-align:top;">
        ${table()}
          ${topLogo ? `<tr><td style="padding-bottom:12px;">${topLogo}</td></tr>` : ''}
          <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
          ${data.jobTitle ? `<tr><td style="font-size:13px;font-weight:600;color:${color};font-family:${ff};padding-top:2px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
          ${company ? `<tr><td style="font-size:12px;color:#777777;font-family:${ff};line-height:1.4;">${company}</td></tr>` : ''}
          ${items.length ? `<tr><td style="padding-top:10px;">${contactBlock(items, i => iconRow(i, color))}</td></tr>` : ''}
          ${badges ? `<tr><td style="padding-top:10px;">${badges}</td></tr>` : ''}
        </table>
      </td>
    </tr></table>
  </td></tr>
</table>`;
}
