import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Add an Email Signature in Outlook — Step-by-Step Guide (2026)',
    description: seoData.outlook.description,
    author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/how-to-add-to-outlook' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Add an Email Signature in Outlook on the Web',
    description: 'Step-by-step guide to adding a professional HTML email signature in Outlook web.',
    totalTime: 'PT5M',
    step: [
      { '@type': 'HowToStep', name: 'Create your signature', text: 'Use TooStamply to design your signature. Click "Copy for Outlook" when done.' },
      { '@type': 'HowToStep', name: 'Open Outlook Settings', text: 'Click the gear icon in Outlook web → View all Outlook settings.' },
      { '@type': 'HowToStep', name: 'Go to Compose and Reply', text: 'In Settings, click Mail → Compose and reply.' },
      { '@type': 'HowToStep', name: 'Create a new signature', text: 'Click "New signature", give it a name, then click inside the editor.' },
      { '@type': 'HowToStep', name: 'Paste your signature', text: 'Press Ctrl+V (or Cmd+V on Mac) to paste your TooStamply signature.' },
      { '@type': 'HowToStep', name: 'Set as default', text: 'Select your signature in the "For new messages" and "For replies/forwards" dropdowns.' },
      { '@type': 'HowToStep', name: 'Save', text: 'Click the Save button to apply your changes.' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I add an email signature in Outlook?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In Outlook on the web or New Outlook, open Settings → Accounts → Signatures, click New signature, paste your signature, set it as the default for new messages and replies, then Save. In Classic Outlook for Windows, go to File → Options → Mail → Signatures.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I add an email signature in Outlook 365?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Outlook 365 uses the same steps as Classic Outlook: File → Options → Mail → Signatures. If you use the web version of Microsoft 365, open Settings → Mail → Compose and reply instead.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why does my Outlook signature look broken or add extra spaces?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Outlook renders HTML with Microsoft Word\'s engine, which adds spacing around block elements. Use the "Copy for Outlook" version, which outputs flat table layouts with MSO conditional styles designed for Outlook.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I change my existing signature in Outlook?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Open the Signatures settings, select the signature you want to edit, replace its contents, and save. To swap in a new design, paste your updated signature over the old one.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is there a free Outlook signature generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. TooStamply\'s email signature generator is free with no signup and no watermark. Fill in your details, pick a template, and click "Copy for Outlook".',
        },
      },
    ],
  },
];

export default function OutlookGuidePage() {
  return (
    <>
      <Helmet>
        <title>{seoData.outlook.title}</title>
        <meta name="description" content={seoData.outlook.description} />
        <meta name="keywords" content={seoData.outlook.keywords} />
        <link rel="canonical" href={seoData.outlook.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[2])}</script>
      </Helmet>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">
          How to Add an Email Signature in Outlook (2026 Guide)
        </h1>

        {/* Section 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Why Your Email Signature Matters in Outlook
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Microsoft Outlook remains one of the most widely used email clients in the world,
            particularly in corporate environments. Whether you use Outlook as part of Microsoft
            365, the desktop application on Windows or Mac, or the web version at outlook.com,
            having a professional email signature is essential. It serves as your digital business
            card, appearing at the bottom of every message you send and reinforcing your
            professional identity with every interaction.
          </p>

          <p className="text-muted-foreground leading-relaxed mb-4">
            A well-crafted Outlook signature does more than just share your name. It communicates
            your role, your organization, and how people can reach you. In business settings,
            signatures often include legal disclaimers, direct phone numbers, and meeting booking
            links. For individual professionals, a signature can highlight your expertise, link to
            your portfolio, or promote your latest project. The key is to keep it focused and
            visually clean.
          </p>

          <p className="text-muted-foreground leading-relaxed mb-4">
            One of the challenges with Outlook signatures is that the process differs slightly
            between the desktop app, the web client, and the mobile app. This guide covers all
            the major versions so you can set up your signature no matter how you access Outlook.
            We will walk through the exact steps for both Outlook on the web and Outlook desktop,
            and provide tips for ensuring your signature renders correctly across all recipients.
          </p>
        </section>

        {/* Section 2: Outlook Web */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Adding a Signature in Outlook on the Web
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            The web version of Outlook (outlook.com, outlook.office.com, or outlook.live.com)
            provides a straightforward interface for managing signatures. Here is how to add your
            HTML signature step by step.
          </p>

          <ol className="list-decimal list-inside space-y-4 text-muted-foreground">
            <li>
              <strong>Create your signature.</strong> Visit the{' '}
              <Link to="/" className="text-primary hover:underline">TooStamply signature generator</Link>,
              fill in your information, and click &quot;Copy for Outlook&quot;. This optimizes the
              HTML for Outlook&apos;s rendering engine, which handles email differently than Gmail
              or Apple Mail.
            </li>
            <li>
              <strong>Open Outlook Settings.</strong> In the Outlook web app, click the gear icon
              in the top-right corner to open Settings. Then click &quot;View all Outlook
              settings&quot; at the bottom of the panel.
            </li>
            <li>
              <strong>Navigate to Compose and Reply.</strong> In the settings sidebar, click
              &quot;Mail&quot;, then select &quot;Compose and reply&quot;. This is where signature
              management lives in Outlook web.
            </li>
            <li>
              <strong>Create or edit a signature.</strong> Under &quot;Email signature&quot;, you
              will see an option to create a new signature. Click &quot;New signature&quot;, give
              it a name, then click inside the editor area.
            </li>
            <li>
              <strong>Paste your signature.</strong> Press <strong>Ctrl+V</strong> (or
              <strong> Cmd+V</strong> on Mac) to paste your TooStamply signature. The rich HTML
              formatting should appear correctly with all colors, fonts, and layout preserved.
            </li>
            <li>
              <strong>Set as default.</strong> Below the editor, select your new signature as the
              default for both &quot;For new messages&quot; and &quot;For replies/forwards&quot;.
            </li>
            <li>
              <strong>Save.</strong> Click the &quot;Save&quot; button to apply your changes.
            </li>
            <li>
              <strong>Test your signature.</strong> Send a test email to yourself or a colleague to
              verify that the signature looks correct in the received message.
            </li>
          </ol>
        </section>

        {/* Section 3: Outlook Desktop */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Adding a Signature in Outlook Desktop (Windows)
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            The Outlook desktop application on Windows has its own signature management interface.
            The steps differ slightly from the web version, but the result is the same.
          </p>

          <ol className="list-decimal list-inside space-y-4 text-muted-foreground">
            <li>
              <strong>Copy your signature.</strong> Use TooStamply to generate and copy your
              Outlook-optimized signature by clicking &quot;Copy for Outlook&quot;.
            </li>
            <li>
              <strong>Open Outlook and go to File.</strong> Click the &quot;File&quot; tab in the
              top-left corner, then select &quot;Options&quot; from the sidebar.
            </li>
            <li>
              <strong>Open Signatures.</strong> In the Options dialog, click &quot;Mail&quot; in the
              left panel, then click the &quot;Signatures...&quot; button. This opens the Signatures
              and Stationery dialog.
            </li>
            <li>
              <strong>Create a new signature.</strong> Click &quot;New&quot;, enter a name for your
              signature, and click &quot;OK&quot;.
            </li>
            <li>
              <strong>Paste your signature.</strong> Click in the &quot;Edit signature&quot; text
              area at the bottom and paste with <strong>Ctrl+V</strong>. Your formatted signature
              should appear with all the styling intact.
            </li>
            <li>
              <strong>Assign default usage.</strong> Use the dropdown menus at the top to set your
              signature as the default for new messages and replies/forwards for each email account.
            </li>
            <li>
              <strong>Click OK.</strong> Close the dialogs by clicking OK to save your changes.
            </li>
          </ol>
        </section>

        {/* Section: New Outlook vs Classic Outlook */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            New Outlook vs Classic Outlook: Which Version Do You Have?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            In 2026 there are two very different Windows desktop apps that are both
            called &quot;Outlook&quot;, and the signature steps differ between them. Knowing
            which one you have saves a lot of confusion.
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
            <li>
              <strong>New Outlook for Windows.</strong> A rebuilt app that shares its
              engine with Outlook on the web. If your app has a &quot;New Outlook&quot; toggle in
              the top-right corner, you are using it. Signatures live under
              <strong> Settings (gear) → Accounts → Signatures</strong>, exactly like the web
              version. Paste your TooStamply signature there.
            </li>
            <li>
              <strong>Classic Outlook (Outlook 365, 2021, 2019, 2016).</strong> The
              traditional desktop app with the File menu ribbon. Signatures live under
              <strong> File → Options → Mail → Signatures</strong>, as described in the
              Windows steps above.
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            A quick test: if you see a <strong>File</strong> tab in the top-left, you have
            Classic Outlook. If there is no File menu and the layout looks like the web app,
            you have New Outlook. The good news is that TooStamply&apos;s
            &quot;Copy for Outlook&quot; output works in both — only the location of the
            signature setting changes.
          </p>
        </section>

        {/* Section: Mac + Mobile */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Adding a Signature in Outlook for Mac and Mobile
          </h2>

          <h3 className="text-lg font-medium mb-2 mt-6">Outlook for Mac</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Open Outlook, then go to <strong>Outlook → Settings → Signatures</strong> (in
            newer versions) or <strong>Preferences → Signatures</strong>. Click the plus
            button to add a signature, click into the editor, and paste your TooStamply
            signature with <strong>Cmd+V</strong>. Assign it as the default signature for
            your account in the dropdowns below the editor.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Outlook mobile (iPhone and Android)</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            In the Outlook mobile app, tap your profile icon, then the gear icon to open
            Settings, and choose <strong>Signature</strong>. Mobile signatures are plain
            text only — the app does not support rich HTML. The practical approach is to set
            a short text signature on mobile (for example your name and title) and rely on
            your full HTML signature on desktop and web, where most business email is
            written.
          </p>
        </section>

        {/* Section: Troubleshooting */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Troubleshooting: Why Your Outlook Signature Looks Broken
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Outlook is the strictest major email client for HTML rendering because it uses
            Microsoft Word&apos;s engine on Windows desktop. Here are the most common problems
            and how to fix them.
          </p>
          <ul className="list-disc list-inside space-y-3 text-muted-foreground">
            <li>
              <strong>Extra gaps or line breaks appear.</strong> Word adds spacing around
              block elements. Use TooStamply&apos;s &quot;Copy for Outlook&quot; version, which uses
              flat table layouts and MSO conditional styles that Outlook respects.
            </li>
            <li>
              <strong>The signature pastes as plain text.</strong> Make sure you are pasting
              into the signature editor with formatting preserved (Ctrl+V, not Ctrl+Shift+V).
              In New Outlook and the web app, paste directly into the signature box.
            </li>
            <li>
              <strong>Images do not show.</strong> Recipients often block external images.
              TooStamply templates avoid relying on external images and use text and solid
              colors, so the signature stays readable even when images are blocked.
            </li>
            <li>
              <strong>Colors or fonts change.</strong> Outlook falls back to safe fonts.
              TooStamply templates specify web-safe font stacks and inline styles so the
              rendering stays consistent across Outlook versions.
            </li>
            <li>
              <strong>The signature is not added automatically.</strong> Confirm you selected
              your signature in the &quot;For new messages&quot; and &quot;For replies/forwards&quot;
              dropdowns for the correct account, then save.
            </li>
          </ul>
        </section>

        {/* Section 4: Tips */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Tips for Outlook Email Signatures
          </h2>

          <h3 className="text-lg font-medium mb-2 mt-6">Use the Outlook-optimized copy</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Outlook uses Microsoft&apos;s Word rendering engine for HTML emails, which behaves
            differently from browser-based email clients. TooStamply&apos;s &quot;Copy for
            Outlook&quot; button adds special MSO styles and attributes that ensure your signature
            renders correctly in all versions of Outlook, including the desktop client which is
            notoriously tricky with HTML email.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Keep tables simple</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Outlook&apos;s rendering engine works best with simple table-based layouts. Avoid
            complex nested structures, CSS flexbox, or grid layouts. All TooStamply templates are
            built with clean, flat table structures that Outlook handles perfectly.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Avoid background images</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Background images in table cells are not consistently supported across Outlook
            versions. Stick to solid background colors for the best results. TooStamply templates
            use solid colors and inline styles to guarantee consistent rendering.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Test across versions</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If your organization uses multiple versions of Outlook, send test emails between them.
            The desktop app, web app, and mobile app all render HTML slightly differently. A
            signature that looks perfect in the web version might need minor tweaks for the
            desktop client, though TooStamply templates are designed to work across all of them.
          </p>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-6">
            Outlook Email Signature FAQ
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">How do I add an email signature in Outlook?</h3>
              <p className="text-muted-foreground leading-relaxed">
                In Outlook on the web or New Outlook, open <strong>Settings → Accounts → Signatures</strong>,
                click <strong>New signature</strong>, paste your signature, set it as the default for new
                messages and replies, then Save. In Classic Outlook for Windows, go to
                <strong> File → Options → Mail → Signatures</strong>.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">How do I add an email signature in Outlook 365?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Outlook 365 uses the same steps as Classic Outlook: <strong>File → Options → Mail →
                Signatures</strong>. If you use the web version of Microsoft 365, open
                <strong> Settings → Mail → Compose and reply</strong> instead. Both accept a pasted
                TooStamply signature with full formatting.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Why does my Outlook signature look broken or add extra spaces?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Outlook renders HTML with Microsoft Word&apos;s engine, which adds spacing around block
                elements and ignores modern CSS. Use TooStamply&apos;s <strong>&quot;Copy for Outlook&quot;</strong> button,
                which outputs flat table layouts with MSO conditional styles designed for Outlook.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">How do I change my existing signature in Outlook?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Open the same Signatures settings, select the signature you want to edit, replace its
                contents, and save. To swap in a new design, paste your updated TooStamply signature over
                the old one.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Can I add an image or logo to my Outlook signature?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yes, but many recipients block external images. For reliability, TooStamply templates use
                text and solid colors so the signature reads correctly even when images are blocked. If you
                do add a logo, host it on a public URL and keep it small.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Is there a free Outlook signature generator?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yes. <Link to="/signatures" className="text-primary hover:underline">TooStamply&apos;s email
                signature generator</Link> is free with no signup and no watermark. Fill in your details,
                pick a template, and click &quot;Copy for Outlook&quot;.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-xl bg-muted/50 p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Ready to create yours?</h2>
          <p className="text-muted-foreground mb-4">
            Build a professional Outlook email signature in under 60 seconds. Free forever, no
            signup required.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create your free Outlook signature &rarr;
          </Link>
        </section>

        {/* Internal links */}
        <nav className="mt-10 pt-8 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">Related guides</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/how-to-add-to-gmail" className="text-primary hover:underline">Gmail Email Signature Guide</Link>
            <Link to="/how-to-add-to-apple-mail" className="text-primary hover:underline">Apple Mail Signature Guide</Link>
            <Link to="/email-signature-generator" className="text-primary hover:underline">Free Email Signature Generator</Link>
            <Link to="/professional-email-signature-examples" className="text-primary hover:underline">Professional Email Signature Examples</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
