import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Add an Email Signature in Apple Mail — macOS Guide (2026)',
    description: seoData.appleMail.description,
    author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/how-to-add-to-apple-mail' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Install an HTML Email Signature in Apple Mail',
    description: 'Step-by-step guide to installing a custom HTML email signature in Apple Mail on macOS.',
    totalTime: 'PT15M',
    step: [
      { '@type': 'HowToStep', name: 'Generate and copy HTML', text: 'Use TooStamply to create your signature. Click "Copy HTML" to copy the raw HTML source.' },
      { '@type': 'HowToStep', name: 'Open Apple Mail Signatures', text: 'In Apple Mail, go to Mail → Settings → Signatures tab.' },
      { '@type': 'HowToStep', name: 'Create a placeholder signature', text: 'Select your email account, click +, name the signature, and type any placeholder text.' },
      { '@type': 'HowToStep', name: 'Quit Apple Mail', text: 'Fully quit Apple Mail (Cmd+Q) before editing the signature file.' },
      { '@type': 'HowToStep', name: 'Navigate to the Signatures folder', text: 'In Finder, press Cmd+Shift+G and enter ~/Library/Mail/V10/MailData/Signatures/' },
      { '@type': 'HowToStep', name: 'Find and open the signature file', text: 'Sort by Date Modified and open the most recent .mailsignature file in a text editor.' },
      { '@type': 'HowToStep', name: 'Replace the body with your HTML', text: 'Keep all header lines, delete everything after the blank line, and paste your TooStamply HTML.' },
      { '@type': 'HowToStep', name: 'Save and lock the file', text: 'Save the file, then right-click → Get Info → check Locked to prevent Apple Mail from overwriting it.' },
      { '@type': 'HowToStep', name: 'Reopen Apple Mail and test', text: 'Launch Apple Mail and compose a test email to verify your signature appears correctly.' },
    ],
  },
];

export default function AppleMailGuidePage() {
  return (
    <>
      <Helmet>
        <title>{seoData.appleMail.title}</title>
        <meta name="description" content={seoData.appleMail.description} />
        <meta name="keywords" content={seoData.appleMail.keywords} />
        <link rel="canonical" href={seoData.appleMail.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">
          How to Add an Email Signature in Apple Mail (2025 Guide)
        </h1>

        {/* Section 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Why Use a Custom HTML Signature in Apple Mail
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Apple Mail is the default email client on macOS and is used by millions of
            professionals every day. While it offers a built-in signature editor, that editor is
            limited to basic rich text formatting. It does not support the kind of polished,
            table-based HTML layouts that make email signatures truly professional. If you want
            your Apple Mail signature to match the quality you would get in Gmail or Outlook, you
            need to manually install an HTML signature.
          </p>

          <p className="text-muted-foreground leading-relaxed mb-4">
            The good news is that Apple Mail fully supports HTML signatures once they are
            installed. The process requires a few extra steps compared to Gmail or Outlook, but
            the result is a beautiful, rich signature that renders perfectly for every recipient.
            Apple Mail uses the WebKit rendering engine, which means it handles modern HTML and
            CSS very well, so your signature will look exactly as designed.
          </p>

          <p className="text-muted-foreground leading-relaxed mb-4">
            This guide walks you through the complete process of creating an HTML signature with
            TooStamply and installing it in Apple Mail on your Mac. We will cover the file system
            approach, which is the most reliable method for getting a pixel-perfect HTML signature
            into Apple Mail. While it involves navigating to a hidden system folder, the steps are
            straightforward and only need to be done once.
          </p>
        </section>

        {/* Section 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step-by-Step: Installing an HTML Signature in Apple Mail
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Follow these steps carefully. The process involves creating a placeholder signature in
            Apple Mail, then replacing its contents with your custom HTML. This ensures Apple Mail
            recognizes the signature and lets you select it.
          </p>

          <ol className="list-decimal list-inside space-y-4 text-muted-foreground">
            <li>
              <strong>Generate and copy your signature HTML.</strong> Visit the{' '}
              <Link to="/" className="text-primary hover:underline">TooStamply signature generator</Link>,
              fill in your details, choose your template, and click &quot;Copy HTML&quot;. This
              copies the raw HTML source code that you will need to paste into a file later. Do
              not use &quot;Copy for Gmail&quot; for this method, as you need the raw HTML, not
              the rich text clipboard version.
            </li>
            <li>
              <strong>Open Apple Mail Preferences.</strong> Open Apple Mail, then go to
              <strong> Mail &rarr; Settings</strong> (or <strong>Mail &rarr; Preferences</strong>
              on older macOS versions). Click the &quot;Signatures&quot; tab.
            </li>
            <li>
              <strong>Create a placeholder signature.</strong> Select your email account in the left
              column, then click the <strong>+</strong> button at the bottom. Give the signature a
              name like &quot;My Signature&quot;. Type any placeholder text in the preview area.
              This creates the signature file that we will modify.
            </li>
            <li>
              <strong>Close Apple Mail completely.</strong> This is important. Quit Apple Mail
              entirely (Cmd+Q) to ensure it is not running in the background and will not overwrite
              your changes. Check the Dock to confirm it is fully closed.
            </li>
            <li>
              <strong>Navigate to the Signatures folder.</strong> Open Finder and press
              <strong> Cmd+Shift+G</strong> to open the &quot;Go to Folder&quot; dialog. Enter the
              following path:
              <code className="block bg-muted px-4 py-2 rounded-lg text-sm mt-2 mb-2 break-all">
                ~/Library/Mail/V10/MailData/Signatures/
              </code>
              <em>Note:</em> The version number (V10) may differ depending on your macOS version.
              If V10 does not exist, try V9, V8, or V7. You can also check the Library/Mail folder
              to see which version directory is present.
            </li>
            <li>
              <strong>Find your signature file.</strong> Look for a file ending in
              <code className="bg-muted px-1.5 py-0.5 rounded text-xs">.mailsignature</code>.
              Sort the files by &quot;Date Modified&quot; to find the most recently created one,
              which should be the placeholder you just made. The filename will be a long UUID like
              <code className="bg-muted px-1.5 py-0.5 rounded text-xs">
                5A12B3C4-D5E6-7F89-0A1B-C2D3E4F5A6B7.mailsignature
              </code>.
            </li>
            <li>
              <strong>Open the file in a text editor.</strong> Right-click the file and choose
              &quot;Open With&quot; &rarr; TextEdit. If TextEdit shows formatted text instead of
              code, go to <strong>TextEdit &rarr; Settings &rarr; New Document</strong> and select
              &quot;Plain Text&quot;, then reopen the file. You can also use any code editor like
              VS Code, Sublime Text, or BBEdit.
            </li>
            <li>
              <strong>Replace the body content.</strong> You will see the file starts with several
              header lines (Content-Transfer-Encoding, Content-Type, etc.) followed by a blank
              line and then the HTML body. Keep all the header lines and the blank line. Delete
              everything after the blank line and paste your TooStamply HTML signature in its
              place.
            </li>
            <li>
              <strong>Save the file.</strong> Save the file with <strong>Cmd+S</strong>. Make sure
              it saves as plain text, not rich text.
            </li>
            <li>
              <strong>Lock the file to prevent overwriting.</strong> This is a critical step.
              Apple Mail will try to overwrite your custom HTML with its own version the next
              time it launches. To prevent this, right-click the{' '}
              <code className="bg-muted px-1.5 py-0.5 rounded text-xs">.mailsignature</code>{' '}
              file, select &quot;Get Info&quot; (or press <strong>Cmd+I</strong>), and check the
              &quot;Locked&quot; checkbox. Alternatively, you can lock it via Terminal:
              <code className="block bg-muted px-4 py-2 rounded-lg text-sm mt-2 mb-2">
                chflags uchg ~/Library/Mail/V10/MailData/Signatures/YOUR-FILE.mailsignature
              </code>
            </li>
            <li>
              <strong>Reopen Apple Mail.</strong> Launch Apple Mail again. Go to
              <strong> Mail &rarr; Settings &rarr; Signatures</strong> and select your signature.
              The preview might look plain in the settings window, but the actual signature in
              your emails will render with full HTML formatting.
            </li>
            <li>
              <strong>Test your signature.</strong> Compose a new email to yourself. Your custom
              HTML signature should appear at the bottom. Send the email and check how it looks
              in the received message. Verify that the formatting, colors, fonts, and links all
              work correctly.
            </li>
          </ol>
        </section>

        {/* Section 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Tips for Apple Mail Signatures
          </h2>

          <h3 className="text-lg font-medium mb-2 mt-6">Always lock the file</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            This cannot be stressed enough. If you forget to lock the .mailsignature file, Apple
            Mail will silently replace your custom HTML with its own sanitized version the next
            time it launches. You will lose your signature without any warning. Always lock the
            file after editing.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Check the Library version folder</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The path ~/Library/Mail/V10/ uses version numbers that change with macOS updates. If
            you recently updated your macOS, the version folder might have changed. Check which
            version directories exist under ~/Library/Mail/ and use the highest number. Common
            versions include V7 (Catalina), V8 (Big Sur), V9 (Monterey/Ventura), and V10
            (Sonoma/Sequoia).
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Do not use the built-in editor for HTML</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Apple Mail&apos;s built-in signature editor strips out most HTML formatting. It is only
            useful for creating the placeholder file. All actual HTML editing should be done by
            directly modifying the .mailsignature file in a text editor. Never try to paste HTML
            into the Apple Mail signature editor directly, as it will be stripped down to plain
            text.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Use inline styles</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Apple Mail handles inline CSS styles well, but it can sometimes strip out or ignore
            styles in a &lt;style&gt; block. TooStamply signatures use inline styles throughout,
            so they are fully compatible with Apple Mail without any additional work on your part.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Updating your signature</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            When you need to update your signature, you will need to unlock the file first
            (uncheck &quot;Locked&quot; in Get Info, or run{' '}
            <code className="bg-muted px-1.5 py-0.5 rounded text-xs">
              chflags nouchg
            </code>{' '}
            in Terminal), make your changes, save, and lock it again. Close Apple Mail before
            editing and reopen it after.
          </p>
        </section>

        {/* CTA */}
        <section className="rounded-xl bg-muted/50 p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Ready to create yours?</h2>
          <p className="text-muted-foreground mb-4">
            Build a professional Apple Mail email signature in under 60 seconds. Free forever,
            no signup required.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create your free Apple Mail signature &rarr;
          </Link>
        </section>

        {/* Internal links */}
        <nav className="mt-10 pt-8 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">Related guides</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/how-to-add-to-gmail" className="text-primary hover:underline">Gmail Email Signature Guide</Link>
            <Link to="/how-to-add-to-outlook" className="text-primary hover:underline">Outlook Signature Guide</Link>
            <Link to="/email-signature-generator" className="text-primary hover:underline">Free Email Signature Generator</Link>
            <Link to="/professional-email-signature-examples" className="text-primary hover:underline">Professional Email Signature Examples</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
