import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2025 TooStamply &middot; Free Developer &amp; Design Tools
          </p>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 text-sm">
            {/* Tools */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Tools</span>
              <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1">
                <Link to="/signatures" className="text-muted-foreground hover:text-foreground transition-colors">
                  Email Signatures
                </Link>
                <Link to="/templates" className="text-muted-foreground hover:text-foreground transition-colors">
                  Signature Templates
                </Link>
                <Link to="/qr" className="text-muted-foreground hover:text-foreground transition-colors">
                  QR Code Generator
                </Link>
                <Link to="/qr-scanner" className="text-muted-foreground hover:text-foreground transition-colors">
                  QR Code Scanner
                </Link>
                <Link to="/palette" className="text-muted-foreground hover:text-foreground transition-colors">
                  Color Palette
                </Link>
              </nav>
            </div>

            {/* Guides */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Guides</span>
              <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1">
                <Link to="/how-to-add-to-gmail" className="text-muted-foreground hover:text-foreground transition-colors">
                  Gmail
                </Link>
                <Link to="/how-to-add-to-outlook" className="text-muted-foreground hover:text-foreground transition-colors">
                  Outlook
                </Link>
                <Link to="/how-to-add-to-apple-mail" className="text-muted-foreground hover:text-foreground transition-colors">
                  Apple Mail
                </Link>
                <Link to="/color-palette-from-image" className="text-muted-foreground hover:text-foreground transition-colors">
                  Color from Image
                </Link>
                <Link to="/tailwind-color-palette-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Tailwind Palette
                </Link>
              </nav>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Made with &hearts; &mdash; Free forever
          </p>
        </div>
      </div>
    </footer>
  );
}
