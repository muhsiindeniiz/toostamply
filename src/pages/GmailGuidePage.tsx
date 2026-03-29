import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Add an Email Signature in Gmail — Step-by-Step Guide (2026)',
    description: seoData.gmail.description,
    author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/how-to-add-to-gmail' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Add an Email Signature in Gmail',
    description: 'Step-by-step guide to adding a professional HTML email signature in Gmail.',
    totalTime: 'PT5M',
    step: [
      { '@type': 'HowToStep', name: 'Create your signature', text: 'Use TooStamply to design your signature. Click "Copy for Gmail" when done.' },
      { '@type': 'HowToStep', name: 'Open Gmail Settings', text: 'Click the gear icon in Gmail → See all settings.' },
      { '@type': 'HowToStep', name: 'Navigate to the Signature section', text: 'Stay on the General tab and scroll down to the Signature section.' },
      { '@type': 'HowToStep', name: 'Create a new signature', text: 'Click "Create new", give your signature a name, and click OK.' },
      { '@type': 'HowToStep', name: 'Paste your signature', text: 'Click inside the signature editor and press Ctrl+V (or Cmd+V on Mac).' },
      { '@type': 'HowToStep', name: 'Set signature defaults', text: 'Select your signature in the "For new emails" and "On reply/forward" dropdowns.' },
      { '@type': 'HowToStep', name: 'Save your changes', text: 'Scroll to the bottom of Settings and click Save Changes.' },
      { '@type': 'HowToStep', name: 'Test your signature', text: 'Compose a new email to yourself to verify the formatting.' },
    ],
  },
];

export default function GmailGuidePage() {
  return (
    <>
      <Helmet>
        <title>{seoData.gmail.title}</title>
        <meta name="description" content={seoData.gmail.description} />
        <meta name="keywords" content={seoData.gmail.keywords} />
        <link rel="canonical" href={seoData.gmail.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">
          How to Add an Email Signature in Gmail (2025 Guide)
        </h1>

        {/* Section 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Why Your Email Signature Matters
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Your email signature is one of the most overlooked marketing tools at your disposal.
            Every email you send is an opportunity to reinforce your brand, share your contact
            information, and make a professional impression. Whether you are a freelancer, a
            startup founder, or part of a large organization, a well-designed email signature
            instantly communicates credibility and attention to detail.
          </p>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Think about how many emails you send each week. If you send 50 emails per week,
            that is over 2,500 impressions per year. Each one of those emails is a chance to
            remind the recipient who you are, what you do, and how to reach you. A plain text
            &quot;Best regards, John&quot; does not carry the same weight as a polished signature
            with your name, title, company, phone number, and social links all neatly formatted.
          </p>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Beyond branding, email signatures serve a practical purpose. They save you time by
            automatically including your contact details. Recipients can click your phone number
            to call, visit your website, or connect with you on LinkedIn without having to search
            for that information. A good email signature reduces friction and makes it easier for
            people to take the next step in your professional relationship.
          </p>
        </section>

        {/* Section 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step-by-Step: Adding an HTML Signature in Gmail
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Gmail supports rich HTML signatures, which means you can go far beyond plain text.
            Here is exactly how to set one up, whether you are using TooStamply or any other
            HTML signature you have created.
          </p>

          <ol className="list-decimal list-inside space-y-4 text-muted-foreground">
            <li>
              <strong>Create your signature.</strong> Use the{' '}
              <Link to="/" className="text-primary hover:underline">TooStamply signature generator</Link>{' '}
              to design your signature. Fill in your details, choose a template, pick your colors
              and fonts, then click &quot;Copy for Gmail&quot;. This copies the signature as rich
              HTML content that Gmail can understand.
            </li>
            <li>
              <strong>Open Gmail Settings.</strong> In Gmail, click the gear icon in the top-right
              corner of the screen. From the dropdown, click &quot;See all settings&quot;. This
              opens the full settings page where you can configure your email signature.
            </li>
            <li>
              <strong>Navigate to the Signature section.</strong> You should land on the
              &quot;General&quot; tab by default. Scroll down until you see the &quot;Signature&quot;
              section. If you have never created a signature before, you will see an option to
              create one.
            </li>
            <li>
              <strong>Create a new signature.</strong> Click the &quot;Create new&quot; button. Gmail
              will ask you to name your signature. You can call it anything you like, for example
              &quot;Work Signature&quot; or &quot;Professional&quot;.
            </li>
            <li>
              <strong>Paste your signature.</strong> Click inside the signature editor area (the
              text box to the right of the signature name). Press <strong>Ctrl+V</strong> on
              Windows or <strong>Cmd+V</strong> on Mac to paste your signature. You should see
              your formatted signature appear with all the styling, colors, and layout intact.
            </li>
            <li>
              <strong>Set signature defaults.</strong> Below the editor, you will see dropdown menus
              labeled &quot;FOR NEW EMAILS USE&quot; and &quot;ON REPLY/FORWARD USE&quot;. Select
              your newly created signature from both dropdowns so it is automatically added to
              every email you send.
            </li>
            <li>
              <strong>Save your changes.</strong> Scroll all the way to the bottom of the settings
              page and click the &quot;Save Changes&quot; button. If you skip this step, your
              signature will not be saved.
            </li>
            <li>
              <strong>Test it out.</strong> Compose a new email to yourself to verify that your
              signature appears correctly. Check that links are clickable, text is readable, and
              the overall layout looks good on both desktop and mobile.
            </li>
          </ol>
        </section>

        {/* Section 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Tips for a Professional Gmail Signature
          </h2>

          <h3 className="text-lg font-medium mb-2 mt-6">Keep it concise</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Your signature should include the essentials: name, title, company, and one or two
            contact methods. Avoid cramming in every social media link, quote, and disclaimer.
            A clean, focused signature is far more effective than an overwhelming one.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Use a consistent color scheme</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If your company has brand colors, use them in your signature. This creates visual
            consistency between your emails, website, and other materials. TooStamply lets you
            set a custom accent color to match your brand perfectly.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Avoid images when possible</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            While logo images can look great, they often get blocked by email clients or show up
            as attachments. TooStamply signatures use pure HTML and CSS, which means they render
            perfectly everywhere without relying on external images that might not load.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Test on mobile</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            More than half of all emails are opened on mobile devices. Make sure your signature
            looks good on smaller screens. All TooStamply templates are designed with
            mobile-friendly table-based layouts that work across every email client.
          </p>

          <h3 className="text-lg font-medium mb-2 mt-6">Update regularly</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If you change roles, get a new phone number, or rebrand, update your signature. An
            outdated signature with the wrong title or broken links does more harm than good.
            With TooStamply, updating takes less than a minute.
          </p>
        </section>

        {/* CTA */}
        <section className="rounded-xl bg-muted/50 p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Ready to create yours?</h2>
          <p className="text-muted-foreground mb-4">
            Build a professional email signature in under 60 seconds. Free forever, no signup
            required.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create your free Gmail signature &rarr;
          </Link>
        </section>

        {/* Internal links */}
        <nav className="mt-10 pt-8 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">Related guides</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/how-to-add-to-outlook" className="text-primary hover:underline">Outlook Email Signature Guide</Link>
            <Link to="/how-to-add-to-apple-mail" className="text-primary hover:underline">Apple Mail Signature Guide</Link>
            <Link to="/email-signature-generator" className="text-primary hover:underline">Free Email Signature Generator</Link>
            <Link to="/professional-email-signature-examples" className="text-primary hover:underline">Professional Email Signature Examples</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
