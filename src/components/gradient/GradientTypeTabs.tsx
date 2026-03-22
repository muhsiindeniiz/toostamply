import { ArrowRight, Circle, Disc, Grid3x3, Play } from 'lucide-react';
import type { GradientType } from '@/types/gradient';

const tabs: { type: GradientType; label: string; icon: typeof ArrowRight }[] = [
  { type: 'linear', label: 'Linear', icon: ArrowRight },
  { type: 'radial', label: 'Radial', icon: Circle },
  { type: 'conic', label: 'Conic', icon: Disc },
  { type: 'mesh', label: 'Mesh', icon: Grid3x3 },
  { type: 'animated', label: 'Animated', icon: Play },
];

interface GradientTypeTabsProps {
  active: GradientType;
  onChange: (type: GradientType) => void;
}

export function GradientTypeTabs({ active, onChange }: GradientTypeTabsProps) {
  return (
    <div className="flex gap-1">
      {tabs.map(({ type, label, icon: Icon }) => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            active === type
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-muted'
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
