import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toolLinks, guideLinks } from './Header';

function DesktopDropdown({
  label,
  open,
  onOpen,
  onClose,
  children,
}: {
  label: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Popover open={open} onOpenChange={(v) => (v ? onOpen() : onClose())}>
      <PopoverTrigger
        render={
          <button
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            onMouseEnter={onOpen}
          >
            {label}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        }
      />
      <PopoverContent
        className="w-72 p-2"
        align="start"
        sideOffset={8}
        onMouseLeave={onClose}
      >
        <div onClick={onClose}>
          {children}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function HeaderDesktopNav() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <>
      <DesktopDropdown
        label="Tools"
        open={activeMenu === 'tools'}
        onOpen={() => setActiveMenu('tools')}
        onClose={() => setActiveMenu(null)}
      >
        {toolLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-start gap-3 rounded-md px-3 py-2.5 hover:bg-muted transition-colors"
            >
              <Icon className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
              <div>
                <div className="text-sm font-medium">{link.label}</div>
                <div className="text-xs text-muted-foreground">{link.desc}</div>
              </div>
            </Link>
          );
        })}
      </DesktopDropdown>

      <DesktopDropdown
        label="Guides"
        open={activeMenu === 'guides'}
        onOpen={() => setActiveMenu('guides')}
        onClose={() => setActiveMenu(null)}
      >
        {guideLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-muted transition-colors"
            >
              <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm">{link.label}</span>
            </Link>
          );
        })}
      </DesktopDropdown>

      <Link
        to="/blog"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        Blog
      </Link>
    </>
  );
}
