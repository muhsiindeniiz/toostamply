import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Professional Email Signature Examples & Templates (2026)',
    description: seoData.professionalEmailSignatureExamples.description,
    author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': seoData.professionalEmailSignatureExamples.canonical },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What should a professional email signature include?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A professional email signature should include your full name, job title, company name, email address, and phone number. Optionally add your website, LinkedIn profile, and a company logo. Keep it concise — 4 to 6 lines is ideal.',
        },
      },
      {
        '@type': 'Question',
        name: 'What makes a good email signature?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A good email signature is clear, consistent, and concise. It uses your brand colors, a readable font, and includes only the most important contact information. It renders correctly across email clients and looks good on both desktop and mobile.',
        },
      },
    ],
  },
];

const examples = [
  {
    category: 'Business & Corporate',
    items: [
      {
        name: 'Executive Signature',
        fields: ['John Smith', 'Chief Executive Officer', 'Acme Corporation', 'john@acme.com', '+1 (212) 555-0100', 'www.acme.com'],
        note: 'Use the Summit template with a deep navy or charcoal accent. Bold, authoritative, minimal social links.',
        template: 3,
      },
      {
        name: 'Sales Professional',
        fields: ['Sarah Johnson', 'Senior Account Executive', 'TechCorp Solutions', 'sarah@techcorp.com', '+1 (415) 555-0142', 'linkedin.com/in/sarahjohnson'],
        note: 'Horizon or Pillar template. Include LinkedIn and a meeting booking link in the website field. Approachable but professional.',
        template: 1,
      },
      {
        name: 'Corporate Employee',
        fields: ['Michael Chen', 'Product Manager', 'GlobalInc | Product Division', 'michael.chen@globalinc.com', '+44 20 7946 0123'],
        note: 'Pillar template. Company department in the title field. Clean dividers, no unnecessary social links.',
        template: 2,
      },
    ],
  },
  {
    category: 'Freelancers & Creative Professionals',
    items: [
      {
        name: 'Freelance Designer',
        fields: ['Alex Rivera', 'Brand & UI Designer', 'alexrivera.design', 'hello@alexrivera.design', 'Dribbble · Behance · Instagram'],
        note: 'Studio or Prism template. Use a bold accent color. Show Dribbble, Behance, and Instagram icons. Portfolio URL in the website field.',
        template: 4,
      },
      {
        name: 'Freelance Developer',
        fields: ['Jamie Park', 'Full-Stack Developer', 'jamiepark.dev', 'jamie@jamiepark.dev', 'GitHub · LinkedIn'],
        note: 'Horizon or Thread template. Include GitHub icon. Dark or neutral accent color. Clean and minimal.',
        template: 5,
      },
      {
        name: 'Content Creator / Writer',
        fields: ['Morgan Taylor', 'Content Strategist & Copywriter', 'morgan-taylor.co', 'morgan@morgan-taylor.co', 'Twitter/X · LinkedIn · Medium'],
        note: 'Prism or Thread template. Warm accent color. Twitter/X and Medium icons are key for writers.',
        template: 6,
      },
    ],
  },
  {
    category: 'Students & Recent Graduates',
    items: [
      {
        name: 'College Student',
        fields: ['Emily Watson', 'Computer Science Student — Class of 2026', 'State University', 'e.watson@student.edu', 'LinkedIn · GitHub'],
        note: 'Thread or Horizon template. Keep it simple — name, major/class year, school, student email, LinkedIn. GitHub if applying for tech roles.',
        template: 5,
      },
      {
        name: 'Graduate Student / PhD',
        fields: ['Dr. James Liu (Candidate)', 'PhD Candidate, Molecular Biology', 'Research University | Dr. Patel Lab', 'jliu@research.edu', 'ResearchGate profile URL'],
        note: 'Pillar template. Include lab affiliation in the company field. Professional and understated colors.',
        template: 2,
      },
      {
        name: 'Recent Graduate',
        fields: ['Priya Sharma', 'Marketing Graduate | Seeking Full-Time Roles', 'priyasharma.me', 'priya@priyasharma.me', 'LinkedIn · Twitter'],
        note: 'Horizon template. "Seeking Full-Time Roles" in the job title field signals you are on the market. Personal website link is a plus.',
        template: 1,
      },
    ],
  },
  {
    category: 'Healthcare & Education',
    items: [
      {
        name: 'Medical Professional',
        fields: ['Dr. Rachel Green, MD', 'Internal Medicine Physician', 'City General Hospital', 'r.green@citygeneralhospital.org', '+1 (312) 555-0177'],
        note: 'Pillar template. Include credentials in the name field (MD, PhD, etc.). Conservative colors — dark blue or green. No social links in clinical settings.',
        template: 2,
      },
      {
        name: 'Teacher / Educator',
        fields: ['Mr. David Kim', 'High School Science Teacher', 'Lincoln High School', 'dkim@lincolnhs.edu', 'Room 204 | Office Hours: Mon–Fri 3–4pm'],
        note: 'Thread or Horizon template. Add office hours in the address field. Friendly and approachable accent color.',
        template: 1,
      },
    ],
  },
  {
    category: 'Startups & Small Business',
    items: [
      {
        name: 'Startup Founder',
        fields: ['Chris Nguyen', 'Co-Founder & CEO', 'LaunchPad AI', 'chris@launchpadai.io', '+1 (650) 555-0198', 'launchpadai.io'],
        note: 'Summit or Studio template. Bold startup branding. Use your brand color. Include Twitter/X and LinkedIn — founders benefit from social visibility.',
        template: 3,
      },
      {
        name: 'Small Business Owner',
        fields: ['Lisa Martinez', 'Owner & Head Chef', 'Casa Martinez Restaurant', 'lisa@casamartinez.com', '+1 (305) 555-0144', 'casamartinez.com'],
        note: 'Prism or Pillar template. Warm, welcoming colors. Website link to your menu or reservation page. Instagram icon for restaurants.',
        template: 6,
      },
    ],
  },
];

export default function ProfessionalEmailSignatureExamplesPage() {
  return (
    <>
      <Helmet>
        <title>{seoData.professionalEmailSignatureExamples.title}</title>
        <meta name="description" content={seoData.professionalEmailSignatureExamples.description} />
        <meta name="keywords" content={seoData.professionalEmailSignatureExamples.keywords} />
        <link rel="canonical" href={seoData.professionalEmailSignatureExamples.canonical} />
        <meta property="og:title" content={seoData.professionalEmailSignatureExamples.ogTitle} />
        <meta property="og:description" content={seoData.professionalEmailSignatureExamples.ogDescription} />
        <meta property="og:url" content={seoData.professionalEmailSignatureExamples.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Professional Email Signature Examples
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-6">
            Browse real email signature examples for business, students, freelancers, executives,
            healthcare professionals, and more. Each example includes recommended templates,
            fields to include, and design tips.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create Your Signature Free &rarr;
          </Link>
        </div>

        {/* Quick reference table */}
        <section className="mb-10 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-muted">
                <th className="border px-4 py-2 text-left font-semibold">Role</th>
                <th className="border px-4 py-2 text-left font-semibold">Must Include</th>
                <th className="border px-4 py-2 text-left font-semibold">Best Template</th>
                <th className="border px-4 py-2 text-left font-semibold">Works in Gmail?</th>
                <th className="border px-4 py-2 text-left font-semibold">Works in Outlook?</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                { role: 'Business / Corporate', must: 'Name, title, company, phone, website', template: 'Pillar or Summit', gmail: '✓', outlook: '✓' },
                { role: 'Freelancer / Creative', must: 'Name, role, portfolio URL, 2–3 social icons', template: 'Studio or Prism', gmail: '✓', outlook: '✓' },
                { role: 'Student', must: 'Name, degree & class year, university, LinkedIn', template: 'Thread or Horizon', gmail: '✓', outlook: '✓' },
                { role: 'Teacher / Educator', must: 'Name, subject, school, office hours', template: 'Thread or Horizon', gmail: '✓', outlook: '✓' },
                { role: 'Doctor / Healthcare', must: 'Name + credentials, department, hospital', template: 'Pillar', gmail: '✓', outlook: '✓' },
                { role: 'Sales / BD', must: 'Name, title, phone, LinkedIn, booking link', template: 'Horizon or Summit', gmail: '✓', outlook: '✓' },
              ].map(r => (
                <tr key={r.role} className="even:bg-muted/30">
                  <td className="border px-4 py-2 font-medium text-foreground">{r.role}</td>
                  <td className="border px-4 py-2">{r.must}</td>
                  <td className="border px-4 py-2">{r.template}</td>
                  <td className="border px-4 py-2 text-center text-green-600">{r.gmail}</td>
                  <td className="border px-4 py-2 text-center text-green-600">{r.outlook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* What makes a professional signature */}
        <section className="mb-14 rounded-xl border bg-card p-8">
          <h2 className="text-xl font-bold mb-4">What Makes a Professional Email Signature?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Clear hierarchy', detail: 'Name stands out largest. Title and company next. Contact details in smaller text.' },
              { label: 'Brand consistency', detail: 'Use your brand accent color. Match the font to your website or presentation style.' },
              { label: 'Concise information', detail: 'Include 4–6 lines maximum. Name, title, company, one phone, one email, website.' },
              { label: 'Clickable links', detail: 'Email, phone, website, and social icons should all be hyperlinked for easy contact.' },
              { label: 'Mobile-friendly', detail: 'Table-based HTML that works on screens of all sizes, not just desktop clients.' },
              { label: 'No excessive graphics', detail: 'Avoid large banner images. Use SVG icons for social links instead of raster images.' },
            ].map(({ label, detail }) => (
              <div key={label} className="flex gap-2.5">
                <span className="text-primary mt-0.5 flex-shrink-0">✓</span>
                <div>
                  <span className="font-medium text-sm">{label} — </span>
                  <span className="text-sm text-muted-foreground">{detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Examples by category */}
        {examples.map(({ category, items }) => (
          <section key={category} className="mb-14">
            <h2 className="text-2xl font-bold mb-6">{category}</h2>
            <div className="space-y-6">
              {items.map(({ name, fields, note, template }) => (
                <div key={name} className="rounded-xl border bg-card overflow-hidden">
                  <div className="px-6 pt-5 pb-4 border-b bg-muted/30">
                    <h3 className="font-semibold text-lg mb-1">{name}</h3>
                    {/* Simulated signature */}
                    <div className="font-mono text-sm space-y-0.5 mt-3">
                      {fields.map((field, i) => (
                        <div
                          key={i}
                          className={
                            i === 0
                              ? 'font-bold text-base'
                              : i === 1
                              ? 'text-muted-foreground'
                              : 'text-xs text-muted-foreground'
                          }
                        >
                          {field}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                      <span className="font-medium text-foreground">Design tip: </span>{note}
                    </p>
                    <Link
                      to={`/signatures?template=${template}`}
                      className="flex-shrink-0 text-sm font-medium text-primary hover:underline whitespace-nowrap"
                    >
                      Use this template &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* What to include / avoid */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Email Signature Best Practices</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold mb-4 text-green-600">Include</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  'Full name (with credentials if applicable)',
                  'Job title and company name',
                  'Direct phone number or mobile',
                  'Professional email address',
                  'Company website',
                  'LinkedIn profile (for most professionals)',
                  'Relevant social profiles (GitHub for devs, Dribbble for designers)',
                  'Pronouns if relevant to your audience',
                ].map(item => (
                  <li key={item} className="flex gap-2">
                    <span className="text-green-500 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold mb-4 text-red-500">Avoid</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  'More than 6–7 lines of text',
                  'Multiple phone numbers (pick the best one)',
                  'Inspirational quotes or mottos',
                  'Large banner or logo images',
                  'More than 3–4 social media icons',
                  'Animated GIFs',
                  'All caps or excessive bold text',
                  'Outdated job title or wrong contact info',
                ].map(item => (
                  <li key={item} className="flex gap-2">
                    <span className="text-red-400 flex-shrink-0">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Platform-specific guide */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">How to Add Your Signature — Gmail & Outlook</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">📧</span>
                <h3 className="font-semibold">Gmail</h3>
              </div>
              <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                <li>Create your signature at <span className="font-medium text-foreground">/signatures</span> above</li>
                <li>Click <strong className="text-foreground">Copy HTML</strong> in the generator</li>
                <li>Open Gmail → Settings (⚙) → <strong className="text-foreground">See all settings</strong></li>
                <li>Scroll to <strong className="text-foreground">Signature</strong> → click <strong className="text-foreground">Create new</strong></li>
                <li>Click the <strong className="text-foreground">&lt;/&gt;</strong> source button in the text box</li>
                <li>Paste your HTML → click <strong className="text-foreground">Save Changes</strong></li>
              </ol>
              <Link to="/how-to-add-to-gmail" className="inline-block mt-4 text-sm text-primary hover:underline">
                Full Gmail guide with screenshots &rarr;
              </Link>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">💼</span>
                <h3 className="font-semibold">Outlook (Desktop & Web)</h3>
              </div>
              <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                <li>Create your signature at <span className="font-medium text-foreground">/signatures</span> above</li>
                <li>Click <strong className="text-foreground">Copy HTML</strong> in the generator</li>
                <li>Open Outlook → <strong className="text-foreground">File → Options → Mail → Signatures</strong></li>
                <li>Click <strong className="text-foreground">New</strong> → name your signature</li>
                <li>In the editor click <strong className="text-foreground">Source</strong> and paste HTML</li>
                <li>Set as default for New messages → click <strong className="text-foreground">OK</strong></li>
              </ol>
              <Link to="/how-to-add-to-outlook" className="inline-block mt-4 text-sm text-primary hover:underline">
                Full Outlook guide (all versions) &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Design tips by profession */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Email Signature Design Tips by Profession</h2>
          <div className="space-y-4">
            {[
              { role: 'Lawyers & Legal Professionals', tip: 'Keep it formal and minimal. Include your bar number or license in the address field if required. Dark, conservative colors (navy, charcoal). No personal social media.' },
              { role: 'Doctors & Healthcare', tip: 'Include your credentials (MD, RN, PhD) in your name. Add department and hospital. Avoid social links in patient-facing communications. Pillar template works best.' },
              { role: 'Teachers & Professors', tip: 'Include your department, institution, and office hours. Students benefit from a clear phone number or office number. Warm, approachable colors.' },
              { role: 'Developers & Engineers', tip: 'Include your GitHub profile. A personal website or portfolio URL is highly valued. Thread or Horizon templates — clean and technical. Dark accent colors work well.' },
              { role: 'Designers & Creatives', tip: 'Your signature is part of your portfolio. Use your brand color boldly. Add Dribbble, Behance, or Instagram icons. Studio and Prism templates show off creative flair.' },
              { role: 'Sales & Business Development', tip: 'Include a meeting booking link in the website field. LinkedIn is essential. Keep it concise so the focus stays on your CTA. Horizon or Summit templates.' },
            ].map(({ role, tip }) => (
              <div key={role} className="rounded-lg border p-5">
                <h3 className="font-semibold mb-1 text-sm">{role}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'What should a professional email signature include?',
                a: 'A professional email signature should include your full name, job title, company name, email address, and phone number. Optionally add your website and LinkedIn. Keep it to 4–6 lines. Avoid excessive graphics, quotes, or social links.',
              },
              {
                q: 'What is the best email signature for a student?',
                a: 'For a student, use a minimal template like Thread or Horizon. Include your name, major and expected graduation year, university name, student email, and LinkedIn. For tech students, add a GitHub link. Keep colors neutral and professional.',
              },
              {
                q: 'Should I include my photo in my email signature?',
                a: 'Generally no — headshot images in email signatures often get blocked by email clients or appear as attachments. TooStamply signatures use pure HTML and SVG icons which are universally supported without image-blocking issues.',
              },
              {
                q: 'What font should I use in my email signature?',
                a: 'Use web-safe fonts or Google Fonts with fallback stacks. Good choices are Inter, Roboto, Open Sans, or Georgia. TooStamply includes 11 font options with full fallback stacks built in so your signature looks correct even if the font doesn\'t load.',
              },
              {
                q: 'What is the ideal email signature size?',
                a: 'Keep your email signature under 600px wide and 200px tall. The total HTML file size should stay under 10KB. Longer or heavier signatures can be clipped by Gmail or flagged as spam. All TooStamply templates are optimized to these dimensions.',
              },
              {
                q: 'How do I make my email signature look professional?',
                a: 'Use a consistent color scheme (one accent color from your brand), a single readable font, clear visual hierarchy (name largest, details smaller), and limit social icons to the 2–3 most relevant platforms. Use a professional template like Pillar or Horizon as your base.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-b pb-6 last:border-0">
                <h3 className="font-semibold mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-xl bg-muted/50 p-10 text-center">
          <h2 className="text-2xl font-bold mb-3">Create Your Professional Email Signature</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Use TooStamply to build a signature that matches the examples above. Free, no signup, no watermark.
          </p>
          <Link
            to="/signatures"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Build Your Free Email Signature &rarr;
          </Link>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <Link to="/email-signature-generator" className="hover:text-foreground transition-colors">Email Signature Generator</Link>
            <Link to="/how-to-add-to-gmail" className="hover:text-foreground transition-colors">Gmail Signature Guide</Link>
            <Link to="/how-to-add-to-outlook" className="hover:text-foreground transition-colors">Outlook Signature Guide</Link>
            <Link to="/free-email-signature" className="hover:text-foreground transition-colors">Free Email Signature</Link>
          </div>
        </section>
      </div>
    </>
  );
}
