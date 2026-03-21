import type { SignatureData } from '@/types/signature';
import { renderHorizon } from './template1-horizon';
import { renderPillar } from './template2-pillar';
import { renderSummit } from './template3-summit';
import { renderStudio } from './template4-studio';
import { renderThread } from './template5-thread';
import { renderPrism } from './template6-prism';

const templates: Record<1 | 2 | 3 | 4 | 5 | 6, (data: SignatureData) => string> = {
  1: renderHorizon,
  2: renderPillar,
  3: renderSummit,
  4: renderStudio,
  5: renderThread,
  6: renderPrism,
};

export function renderSignature(data: SignatureData): string {
  const renderer = templates[data.template];
  return renderer(data);
}

export const templateNames: Record<1 | 2 | 3 | 4 | 5 | 6, { name: string; description: string }> = {
  1: { name: 'Horizon', description: 'Modern minimal with vertical accent bar' },
  2: { name: 'Pillar', description: 'Classic professional with clean dividers' },
  3: { name: 'Summit', description: 'Bold executive with color header' },
  4: { name: 'Studio', description: 'Creative split with accent sidebar' },
  5: { name: 'Thread', description: 'Ultra minimal single-column' },
  6: { name: 'Prism', description: 'Rounded card with structured layout' },
};
