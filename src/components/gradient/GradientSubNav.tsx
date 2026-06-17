import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Palette, Layers, Globe, Sparkles, MousePointerClick, Blend, Waves, Grid3X3 } from 'lucide-react';

const links = [
  { to: '/gradient', label: 'Generator', icon: Blend },
  { to: '/gradient/ui-gradients', label: 'UI Gradients', icon: Palette },
  { to: '/gradient/grabient', label: 'Grabient', icon: Layers },
  { to: '/gradient/web-gradients', label: 'Web Gradients', icon: Globe },
  { to: '/gradient/coolhue', label: 'CoolHue', icon: Sparkles },
  { to: '/gradient/buttons', label: 'Gradient Buttons', icon: MousePointerClick },
  { to: '/gradient/guide-animated', label: 'Animated Guide', icon: Waves },
  { to: '/gradient/guide-mesh', label: 'Mesh Guide', icon: Grid3X3 },
];

export function GradientSubNav() {
  const { pathname } = useLocation();
  const isGenerator = pathname === '/gradient';

  return (
    <div className="border-b bg-background/95 backdrop-blur sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 overflow-x-auto">
        {!isGenerator && (
          <>
            <Link
              to="/gradient"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground shrink-0 mr-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back</span>
            </Link>
            <div className="h-4 w-px bg-border shrink-0" />
          </>
        )}

        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.to || (link.to !== '/gradient' && pathname.startsWith(link.to));
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
