import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu,
  ChevronDown,
  Pen,
  QrCode,
  Palette,
  FileText,
  Blend,
  Mail,
  Monitor,
  Apple,
  Image,
  Paintbrush,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const toolLinks = [
  { to: '/signatures', label: 'Email Signature Generator', desc: 'Create professional email signatures', icon: Pen },
  { to: '/qr', label: 'QR Code Generator', desc: 'Custom QR codes with logo & colors', icon: QrCode },
  { to: '/palette', label: 'Color Palette Generator', desc: 'Extract palettes from images', icon: Palette },
  { to: '/invoice', label: 'Invoice Generator', desc: 'Create and download PDF invoices', icon: FileText },
  { to: '/gradient', label: 'CSS Gradient Generator', desc: 'Linear, radial, conic, mesh & animated', icon: Blend },
];

const guideLinks = [
  { to: '/how-to-add-to-gmail', label: 'Gmail Signature Guide', icon: Mail },
  { to: '/how-to-add-to-outlook', label: 'Outlook Signature Guide', icon: Monitor },
  { to: '/how-to-add-to-apple-mail', label: 'Apple Mail Signature Guide', icon: Apple },
  { to: '/color-palette-from-image', label: 'Color from Image Guide', icon: Image },
  { to: '/tailwind-color-palette-generator', label: 'Tailwind Palette Guide', icon: Paintbrush },
];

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

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-bold tracking-tight text-xl">
            &#10022; TooStamply
          </span>
          <span className="hidden sm:inline text-sm text-muted-foreground">
            Free Developer Tools
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5">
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
        </nav>

        {/* Mobile hamburger */}
        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              }
            />
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>&#10022; TooStamply</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-2 pt-4">
                {/* Tools group */}
                <p className="px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Tools
                </p>
                {toolLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <SheetClose
                      key={link.to}
                      render={
                        <Link
                          to={link.to}
                          className="flex items-center gap-3 rounded-md px-3 py-2.5 hover:bg-muted transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                          <div>
                            <div className="text-sm font-medium">{link.label}</div>
                            <div className="text-xs text-muted-foreground">{link.desc}</div>
                          </div>
                        </Link>
                      }
                    />
                  );
                })}

                {/* Guides group */}
                <p className="px-3 pt-4 pb-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Guides
                </p>
                {guideLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <SheetClose
                      key={link.to}
                      render={
                        <Link
                          to={link.to}
                          className="flex items-center gap-3 rounded-md px-3 py-2.5 hover:bg-muted transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">{link.label}</span>
                        </Link>
                      }
                    />
                  );
                })}

                <p className="px-3 pt-4 pb-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Blog
                </p>
                <SheetClose
                  render={
                    <Link
                      to="/blog"
                      className="flex items-center gap-3 rounded-md px-3 py-2.5 hover:bg-muted transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      <span className="text-sm">All Articles</span>
                    </Link>
                  }
                />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
