import { lazy, Suspense, useState } from 'react';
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
  Scan,
} from 'lucide-react';

// Lazy load heavy UI components (Sheet, Popover) to keep them out of the critical path.
// They are only needed on user interaction (click hamburger / hover dropdown).
const DesktopNav = lazy(() => import('./HeaderDesktopNav'));
const MobileNav = lazy(() => import('./HeaderMobileNav'));

export const toolLinks = [
  { to: '/signatures', label: 'Email Signature Generator', desc: 'Create professional email signatures', icon: Pen },
  { to: '/qr', label: 'QR Code Generator', desc: 'Custom QR codes with logo & colors', icon: QrCode },
  { to: '/qr-scanner', label: 'QR Code Scanner', desc: 'Scan QR codes from camera or image', icon: Scan },
  { to: '/palette', label: 'Color Palette Generator', desc: 'Extract palettes from images', icon: Palette },
  { to: '/invoice', label: 'Invoice Generator', desc: 'Create and download PDF invoices', icon: FileText },
  { to: '/gradient', label: 'CSS Gradient Generator', desc: 'Linear, radial, conic, mesh & animated', icon: Blend },
];

export const guideLinks = [
  { to: '/how-to-add-to-gmail', label: 'Gmail Signature Guide', icon: Mail },
  { to: '/how-to-add-to-outlook', label: 'Outlook Signature Guide', icon: Monitor },
  { to: '/how-to-add-to-apple-mail', label: 'Apple Mail Signature Guide', icon: Apple },
  { to: '/color-palette-from-image', label: 'Color from Image Guide', icon: Image },
  { to: '/tailwind-color-palette-generator', label: 'Tailwind Palette Guide', icon: Paintbrush },
];

export function Header() {
  // Track whether each nav section has been activated (first interaction loads the chunk)
  const [desktopActivated, setDesktopActivated] = useState(false);
  const [mobileActivated, setMobileActivated] = useState(false);

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="TooStamply" className="h-8 w-8 rounded-lg" />
          <span className="font-bold tracking-tight text-xl">
            TooStamply
          </span>
          <span className="hidden sm:inline text-sm text-muted-foreground">
            Free Developer Tools
          </span>
        </Link>

        {/* Desktop nav — show plain links until user hovers, then load Popover */}
        <nav
          className="hidden lg:flex items-center gap-5"
          onMouseEnter={() => { if (!desktopActivated) setDesktopActivated(true); }}
          onFocus={() => { if (!desktopActivated) setDesktopActivated(true); }}
        >
          {desktopActivated ? (
            <Suspense fallback={<DesktopNavFallback />}>
              <DesktopNav />
            </Suspense>
          ) : (
            <DesktopNavFallback />
          )}
        </nav>

        {/* Mobile hamburger — load Sheet on first tap */}
        <div className="lg:hidden">
          {mobileActivated ? (
            <Suspense fallback={<MobileNavButton onClick={() => {}} />}>
              <MobileNav />
            </Suspense>
          ) : (
            <MobileNavButton onClick={() => setMobileActivated(true)} />
          )}
        </div>
      </div>
    </header>
  );
}

/** Lightweight fallback for desktop nav — no Popover, just labels */
function DesktopNavFallback() {
  return (
    <>
      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
        Tools
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
        Guides
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <Link
        to="/blog"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        Blog
      </Link>
    </>
  );
}

/** Lightweight hamburger button (no Sheet) */
function MobileNavButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 w-9 hover:bg-accent hover:text-accent-foreground cursor-pointer"
    >
      <Menu className="h-5 w-5" />
      <span className="sr-only">Open menu</span>
    </button>
  );
}
