import type { SignatureData } from '@/types/signature';
import { companyLine, contactBlock, contactItems, fontSize, fontStack, iconRow, isWideLogo, logoOrMonogram, socialEntries, socialIcons, table } from './shared';

/** Two columns split by an accent rule: brand (logo + socials) left, person right */
export function renderDuo(data: SignatureData): string {
  const fs = fontSize(data);
  const ff = fontStack(data);
  const color = data.accentColor;

  const mark = logoOrMonogram(data, isWideLogo(data) ? 40 : 60, ff);
  const items = contactItems(data, ff);
  const socials = socialIcons(data, color, 16);
  // A short icon row fits under the logo; a long one would widen the brand column too much
  const socialsLeft = socials !== '' && socialEntries(data).length <= 4;
  const company = companyLine(data);
  const hasLeft = mark !== '' || socialsLeft;

  return `${table(`font-family:${ff};font-size:${fs};color:#333333;line-height:1.4;max-width:520px;`)}
  <tr>
    ${hasLeft ? `<td align="center" style="vertical-align:middle;text-align:center;padding-right:20px;">
      ${table('margin:0 auto;', 'align="center"')}
        ${mark ? `<tr><td align="center" style="text-align:center;">${mark}</td></tr>` : ''}
        ${socialsLeft ? `<tr><td align="center" style="text-align:center;padding-top:${mark ? 12 : 0}px;white-space:nowrap;">${socialIcons(data, color, 16, '0 3px')}</td></tr>` : ''}
      </table>
    </td>
    <td width="2" style="width:2px;background-color:${color};font-size:0;line-height:0;">&nbsp;</td>` : ''}
    <td style="vertical-align:middle;padding-left:${hasLeft ? 20 : 0}px;">
      ${table()}
        <tr><td style="font-size:18px;font-weight:bold;color:#1a1a1a;font-family:${ff};line-height:1.3;white-space:nowrap;">${data.fullName}</td></tr>
        ${data.jobTitle ? `<tr><td style="font-size:13px;color:${color};font-family:${ff};padding-top:2px;line-height:1.4;">${data.jobTitle}</td></tr>` : ''}
        ${company ? `<tr><td style="font-size:12px;color:#888888;font-family:${ff};line-height:1.4;">${company}</td></tr>` : ''}
        ${items.length ? `<tr><td style="padding-top:10px;">${contactBlock(items, i => iconRow(i, color, '2px 0'), 5)}</td></tr>` : ''}
        ${socials && !socialsLeft ? `<tr><td style="padding-top:8px;">${socials}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
}
