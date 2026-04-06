import { Link } from 'react-router-dom';
import { toolLinks } from './Header';

interface ToolDiscoveryBannerProps {
  /** Path of the current tool page to exclude from the list */
  currentPath: string;
}

export function ToolDiscoveryBanner({ currentPath }: ToolDiscoveryBannerProps) {
  const others = toolLinks.filter((t) => t.to !== currentPath);

  return (
    <section className="border-t bg-muted/30 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-semibold text-center mb-6">
          More Free Tools by TooStamply
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {others.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group flex flex-col items-center gap-2 rounded-xl border bg-background p-4 text-center transition-all hover:shadow-md hover:border-primary/40"
            >
              <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-xs font-medium leading-tight group-hover:text-primary transition-colors">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
