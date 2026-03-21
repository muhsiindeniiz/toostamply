import type { SignatureData, SocialPlatform } from '@/types/signature';
import { SOCIAL_PLATFORMS } from '@/types/signature';
import { SocialToggleRow } from './SocialToggleRow';

interface SocialSectionProps {
  data: SignatureData;
  onUpdateSocial: (platform: SocialPlatform, value: string) => void;
}

export function SocialSection({ data, onUpdateSocial }: SocialSectionProps) {
  return (
    <div className="space-y-3">
      {SOCIAL_PLATFORMS.map((platform) => (
        <SocialToggleRow
          key={platform.id}
          platform={platform.id}
          label={platform.label}
          placeholder={platform.placeholder}
          value={data.socials[platform.id]}
          onChange={(value) => onUpdateSocial(platform.id, value)}
        />
      ))}
    </div>
  );
}
