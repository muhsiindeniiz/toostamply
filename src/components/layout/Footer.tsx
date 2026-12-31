import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 TooStamply &middot; Free Developer &amp; Design Tools
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-8 sm:gap-12 text-sm">
            {/* QR Codes */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">QR Codes</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/qr" className="text-muted-foreground hover:text-foreground transition-colors">QR Code Generator</Link>
                <Link to="/qr-scanner" className="text-muted-foreground hover:text-foreground transition-colors">QR Code Scanner</Link>
                <Link to="/qr-code-reader" className="text-muted-foreground hover:text-foreground transition-colors">QR Code Reader</Link>
                <Link to="/wifi-qr-code-generator" className="text-muted-foreground hover:text-foreground transition-colors">WiFi QR Code Generator</Link>
                <Link to="/qr-code-business-card" className="text-muted-foreground hover:text-foreground transition-colors">QR Business Card</Link>
                <Link to="/bulk-qr-code-generator" className="text-muted-foreground hover:text-foreground transition-colors">Bulk QR Generator</Link>
              </nav>
            </div>

            {/* Email Signatures */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Email Signatures</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/signatures" className="text-muted-foreground hover:text-foreground transition-colors">Email Signature Generator</Link>
                <Link to="/email-signature-generator" className="text-muted-foreground hover:text-foreground transition-colors">Free Email Signature Maker</Link>
                <Link to="/free-email-signature" className="text-muted-foreground hover:text-foreground transition-colors">Free Email Signature</Link>
                <Link to="/professional-email-signature-examples" className="text-muted-foreground hover:text-foreground transition-colors">Email Signature Examples</Link>
                <Link to="/how-to-add-to-gmail" className="text-muted-foreground hover:text-foreground transition-colors">Gmail Signature Guide</Link>
                <Link to="/how-to-add-to-outlook" className="text-muted-foreground hover:text-foreground transition-colors">Outlook Signature Guide</Link>
              </nav>
            </div>

            {/* Color Palettes */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Color Palettes</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/palette" className="text-muted-foreground hover:text-foreground transition-colors">Color Palette Generator</Link>
                <Link to="/color-schemes" className="text-muted-foreground hover:text-foreground transition-colors">Color Schemes</Link>
                <Link to="/color-wheel" className="text-muted-foreground hover:text-foreground transition-colors">Color Wheel</Link>
                <Link to="/color-palette-from-image" className="text-muted-foreground hover:text-foreground transition-colors">Color Palette from Image</Link>
                <Link to="/pastel-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Pastel Color Palette</Link>
                <Link to="/pink-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Pink Color Palette</Link>
                <Link to="/blue-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Blue Color Palette</Link>
                <Link to="/green-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Green Color Palette</Link>
              </nav>
            </div>

            {/* Seasonal Palettes */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Seasonal Palettes</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/spring-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Spring Color Palette</Link>
                <Link to="/summer-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Summer Color Palette</Link>
                <Link to="/autumn-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Autumn Color Palette</Link>
                <Link to="/winter-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Winter Color Palette</Link>
                <Link to="/soft-autumn-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Soft Autumn Palette</Link>
                <Link to="/warm-autumn-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Warm Autumn Palette</Link>
                <Link to="/deep-winter-color-palette" className="text-muted-foreground hover:text-foreground transition-colors">Deep Winter Palette</Link>
              </nav>
            </div>

            {/* Invoices */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">Invoices</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/invoice" className="text-muted-foreground hover:text-foreground transition-colors">Invoice Generator</Link>
                <Link to="/invoice-generator" className="text-muted-foreground hover:text-foreground transition-colors">Free Invoice Generator</Link>
                <Link to="/invoice-template" className="text-muted-foreground hover:text-foreground transition-colors">Invoice Templates</Link>
                <Link to="/free-invoice-template" className="text-muted-foreground hover:text-foreground transition-colors">Free Invoice Template</Link>
                <Link to="/how-to-make-an-invoice" className="text-muted-foreground hover:text-foreground transition-colors">How to Make an Invoice</Link>
                <Link to="/invoice/guide-freelancer" className="text-muted-foreground hover:text-foreground transition-colors">Freelancer Invoice Guide</Link>
              </nav>
            </div>

            {/* More Tools */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-foreground text-xs uppercase tracking-wider">More Tools</span>
              <nav className="flex flex-col items-center gap-1.5">
                <Link to="/gradient" className="text-muted-foreground hover:text-foreground transition-colors">CSS Gradient Generator</Link>
                <Link to="/tailwind-color-palette-generator" className="text-muted-foreground hover:text-foreground transition-colors">Tailwind Color Palette</Link>
                <Link to="/color-palette-generator" className="text-muted-foreground hover:text-foreground transition-colors">Palette Generator Guide</Link>
                <Link to="/invoice/guide-small-business" className="text-muted-foreground hover:text-foreground transition-colors">Small Business Invoicing</Link>
                <Link to="/how-to-make-an-invoice" className="text-muted-foreground hover:text-foreground transition-colors">How to Make an Invoice</Link>
                <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">All Guides &amp; Blog</Link>
              </nav>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-muted-foreground">
            <span>Contact: <a href="mailto:hello@toostamply.com" className="hover:text-foreground transition-colors">hello@toostamply.com</a></span>
            <span aria-hidden="true">&middot;</span>
            <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            <span aria-hidden="true">&middot;</span>
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <span aria-hidden="true">&middot;</span>
            <span>All tools run 100% in your browser &mdash; no data is uploaded or stored</span>
            <span aria-hidden="true">&middot;</span>
            <span>Free forever</span>
            <span aria-hidden="true">&middot;</span>
            <span>By the developer of <a href="https://sumatris.com/en/" className="hover:text-foreground transition-colors">Sumatris</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
