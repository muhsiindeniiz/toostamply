import { Helmet } from 'react-helmet-async';

export default function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | TooStamply</title>
        <meta name="description" content="TooStamply privacy policy. We do not collect personal data. All tools run entirely in your browser — nothing is uploaded to our servers." />
        <link rel="canonical" href="https://www.toostamply.com/privacy" />
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: June 2026</p>

        <div className="prose prose-sm max-w-none space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Overview</h2>
            <p>TooStamply is designed to be completely private by default. All tools — the QR code generator, email signature maker, color palette extractor, invoice generator, and CSS gradient editor — run entirely in your browser. No data you enter is sent to our servers.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Data We Do Not Collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Email addresses, names, or contact information</li>
              <li>QR code content (URLs, WiFi passwords, vCard data)</li>
              <li>Email signature content (names, phone numbers, company info)</li>
              <li>Invoice data (client names, amounts, business details)</li>
              <li>Uploaded images (processed locally in your browser via the File API)</li>
              <li>Color choices, gradient settings, or palette data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Analytics</h2>
            <p>We use <strong>Vercel Analytics</strong> to collect anonymous, aggregated page view data. This includes page URLs visited, approximate geographic region, and Core Web Vitals performance metrics. No personally identifiable information is collected. Vercel Analytics is GDPR-compliant and does not use cookies.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Cookies</h2>
            <p>TooStamply does not use tracking cookies. The site may use <code>localStorage</code> to save tool preferences (such as your last gradient settings or invoice template) locally on your device. This data never leaves your browser.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Third-Party Services</h2>
            <p>The site uses Firebase Authentication for optional account features (such as saving QR codes). If you choose to log in, Firebase's privacy policy applies to that data. You can use all tools without creating an account.</p>
            <p className="mt-2">PDF generation uses fonts loaded from <code>cdn.jsdelivr.net</code>. No user data is transmitted in this request.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">Contact</h2>
            <p>Questions about this policy? Email us at <a href="mailto:hello@toostamply.com" className="text-primary underline">hello@toostamply.com</a>.</p>
          </section>
        </div>
      </div>
    </>
  );
}
