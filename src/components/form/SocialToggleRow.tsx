import type { SocialPlatform } from '@/types/signature';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Youtube,
  Facebook,
  Music2,
  Dribbble,
  Pen,
  BookOpen,
} from 'lucide-react';

const PLATFORM_ICONS: Record<SocialPlatform, React.ElementType> = {
  linkedin: Linkedin,
  twitter: Twitter,
  github: Github,
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
  tiktok: Music2,
  dribbble: Dribbble,
  behance: Pen,
  medium: BookOpen,
};

interface SocialToggleRowProps {
  platform: SocialPlatform;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export function SocialToggleRow({
  platform,
  label,
  placeholder,
  value,
  onChange,
}: SocialToggleRowProps) {
  const Icon = PLATFORM_ICONS[platform];
  const isActive = value.length > 0;

  function handleToggle(checked: boolean) {
    if (checked) {
      onChange(placeholder);
    } else {
      onChange('');
    }
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{label}</span>
        </div>
        <Switch checked={isActive} onCheckedChange={handleToggle} />
      </div>

      <div
        className="overflow-hidden transition-all duration-200"
        style={{ maxHeight: isActive ? '48px' : '0px', opacity: isActive ? 1 : 0 }}
      >
        <Input
          className="mt-1"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
