import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { toolLinks, guideLinks } from './Header';

export default function HeaderMobileNav() {
  const [open, setOpen] = useState(true); // Open immediately since user just tapped

  return (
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
  );
}
