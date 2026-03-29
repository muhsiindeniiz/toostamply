import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 TooStamply &middot; Free Developer &amp; Design Tools
          </p>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 text-sm">
            {/* Popular Tools */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Popular Tools</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/qr" className="text-muted-foreground hover:text-foreground transition-colors">
                  QR Code Generator
                </Link>
                <Link to="/qr-scanner" className="text-muted-foreground hover:text-foreground transition-colors">
                  QR Code Scanner
                </Link>
                <Link to="/qr-code-reader" className="text-muted-foreground hover:text-foreground transition-colors">
                  QR Code Reader
                </Link>
                <Link to="/wifi-qr-code-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  WiFi QR Code Generator
                </Link>
                <Link to="/qr-code-business-card" className="text-muted-foreground hover:text-foreground transition-colors">
                  QR Business Card Generator
                </Link>
                <Link to="/bulk-qr-code-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Bulk QR Code Generator
                </Link>
              </nav>
            </div>

            {/* Email Signatures */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Email Signatures</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/signatures" className="text-muted-foreground hover:text-foreground transition-colors">
                  Email Signature Generator
                </Link>
                <Link to="/email-signature-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Free Email Signature Maker
                </Link>
                <Link to="/free-email-signature" className="text-muted-foreground hover:text-foreground transition-colors">
                  Free Email Signature
                </Link>
                <Link to="/professional-email-signature-examples" className="text-muted-foreground hover:text-foreground transition-colors">
                  Email Signature Examples
                </Link>
                <Link to="/how-to-add-to-gmail" className="text-muted-foreground hover:text-foreground transition-colors">
                  Gmail Signature Guide
                </Link>
                <Link to="/how-to-add-to-outlook" className="text-muted-foreground hover:text-foreground transition-colors">
                  Outlook Signature Guide
                </Link>
              </nav>
            </div>

            {/* More Tools */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">More Tools</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/palette" className="text-muted-foreground hover:text-foreground transition-colors">
                  Color Palette Generator
                </Link>
                <Link to="/invoice" className="text-muted-foreground hover:text-foreground transition-colors">
                  Invoice Generator
                </Link>
                <Link to="/gradient" className="text-muted-foreground hover:text-foreground transition-colors">
                  CSS Gradient Generator
                </Link>
                <Link to="/color-palette-from-image" className="text-muted-foreground hover:text-foreground transition-colors">
                  Color Palette from Image
                </Link>
                <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  All Guides &amp; Blog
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
