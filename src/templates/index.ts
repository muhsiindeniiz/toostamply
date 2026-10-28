import type { SignatureData, TemplateId } from '@/types/signature';
import { renderHorizon } from './template1-horizon';
import { renderPillar } from './template2-pillar';
import { renderSummit } from './template3-summit';
import { renderStudio } from './template4-studio';
import { renderThread } from './template5-thread';
import { renderPrism } from './template6-prism';
import { renderBadge } from './template7-badge';
import { renderMeridian } from './template8-meridian';
import { renderBeacon } from './template9-beacon';
import { renderInline } from './template10-inline';
import { renderAxis } from './template11-axis';
import { renderRegent } from './template12-regent';
import { renderHalo } from './template13-halo';
import { renderDuo } from './template14-duo';

export { TEMPLATE_IDS } from '@/types/signature';

const templates: Record<TemplateId, (data: SignatureData) => string> = {
  1: renderHorizon,
  2: renderPillar,
  3: renderSummit,
  4: renderStudio,
  5: renderThread,
  6: renderPrism,
  7: renderBadge,
  8: renderMeridian,
  9: renderBeacon,
  10: renderInline,
  11: renderAxis,
  12: renderRegent,
  13: renderHalo,
  14: renderDuo,
};

export function renderSignature(data: SignatureData): string {
  const renderer = templates[data.template] ?? templates[1];
  return renderer(data);
}

export const templateNames: Record<TemplateId, { name: string; description: string }> = {
  1: { name: 'Horizon', description: 'Modern minimal with vertical accent bar' },
  2: { name: 'Pillar', description: 'Classic professional with clean dividers' },
  3: { name: 'Summit', description: 'Bold executive with color header' },
  4: { name: 'Studio', description: 'Creative split with accent sidebar' },
  5: { name: 'Thread', description: 'Ultra minimal single-column' },
  6: { name: 'Prism', description: 'Rounded card with structured layout' },
  7: { name: 'Badge', description: 'Logo or monogram beside an icon contact list' },
  8: { name: 'Meridian', description: 'Corporate grid with logo anchored right' },
  9: { name: 'Beacon', description: 'Accent strip header with logo and one-line contacts' },
  10: { name: 'Inline', description: 'Compact three-line layout for short signatures' },
  11: { name: 'Axis', description: 'Centered layout with logo on top' },
  12: { name: 'Regent', description: 'Executive serif-friendly with labelled details' },
  13: { name: 'Halo', description: 'Soft tinted card with round social badges' },
  14: { name: 'Duo', description: 'Brand column and person column split by a rule' },
};
