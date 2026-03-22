import type { ExtractedColor, ColorRole } from '@/types/palette';

const ROLE_PRIORITY: ColorRole[] = [
  'text', 'background', 'primary', 'accent',
  'secondary', 'surface', 'muted', 'neutral'
];

function computeRoleScore(color: ExtractedColor, role: ColorRole): number {
  const { s, l } = color.hsl;

  switch (role) {
    case 'background':
      if (l > 85) return 100;
      if (l > 75) return 60;
      return 0;

    case 'surface':
      if (l > 90) return 100;
      if (l > 80) return 70;
      return 0;

    case 'text':
      if (l < 20) return 100;
      if (l < 30) return 70;
      return 0;

    case 'primary':
      if (s > 50 && l >= 30 && l <= 70) return 80 + s * 0.2;
      return 0;

    case 'accent':
      if (s > 40 && l >= 40 && l <= 75) return 60 + s * 0.2;
      return 0;

    case 'secondary':
      if (s > 30) return 50 + s * 0.1;
      return 0;

    case 'muted':
      if (s >= 10 && s <= 40 && l >= 40 && l <= 70) return 80;
      return 0;

    case 'neutral':
      if (s < 25) return 80;
      return 10;

    default:
      return 0;
  }
}

export function assignRoles(colors: ExtractedColor[], shuffle = false): ExtractedColor[] {
  const working = colors.map(c => ({ ...c }));

  if (shuffle) {
    // Fisher-Yates shuffle for random role assignment
    const roles: ColorRole[] = ROLE_PRIORITY.slice(0, working.length);
    while (roles.length < working.length) roles.push('neutral');
    for (let i = roles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [roles[i], roles[j]] = [roles[j], roles[i]];
    }
    return working.map((c, i) => ({ ...c, role: roles[i] }));
  }

  const assigned = new Set<string>();
  const roleMap = new Map<string, ColorRole>();

  // Greedily assign roles in priority order
  for (const role of ROLE_PRIORITY) {
    let bestId: string | null = null;
    let bestScore = -1;

    for (const color of working) {
      if (assigned.has(color.id)) continue;
      const score = computeRoleScore(color, role);
      if (score > bestScore) {
        bestScore = score;
        bestId = color.id;
      }
    }

    if (bestId !== null && bestScore > 0) {
      assigned.add(bestId);
      roleMap.set(bestId, role);
    }
  }

  // Assign remaining colors as 'neutral'
  return working.map(c => ({
    ...c,
    role: roleMap.get(c.id) ?? 'neutral',
  }));
}
