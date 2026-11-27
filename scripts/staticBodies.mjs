/**
 * Hand-authored crawler-visible <main> bodies for guide and palette routes that
 * the React SPA would otherwise render as an empty #root. Injected at build time
 * by scripts/prerender.mjs so Googlebot and AI crawlers see real content on the
 * first (no-JS) pass. The React app hydrates and replaces this on load.
 *
 * Keep copy aligned with the live page; this is the indexable summary, not a
 * full duplicate. Every body includes an H1, headings, body text, and internal
 * links so the URL clears Google's "thin content" / "discovered not indexed" bar.
 */

const P = '#7c3aed';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const cta = (href, label) =>
  `<p style="margin:0 0 40px"><a href="${href}" style="display:inline-block;background:${P};color:#fff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:600">${label} →</a></p>`;

const wrap = (inner) =>
  `<main style="max-width:820px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">${inner}</main>`;

const h1 = (t) => `<h1 style="font-size:2.1rem;font-weight:700;line-height:1.2;margin-bottom:12px">${t}</h1>`;
const lead = (t) => `<p style="font-size:1.1rem;color:#555;margin-bottom:24px">${t}</p>`;
const h2 = (t) => `<h2 style="font-size:1.5rem;font-weight:700;margin:32px 0 12px">${t}</h2>`;
const p = (t) => `<p style="color:#555;line-height:1.75;margin:0 0 16px">${t}</p>`;
const ol = (items) =>
  `<ol style="padding-left:24px;margin:0 0 16px;color:#555;line-height:1.8">${items.map((i) => `<li style="margin-bottom:6px">${i}</li>`).join('')}</ol>`;
const ul = (items) =>
  `<ul style="padding-left:24px;margin:0 0 16px;color:#555;line-height:1.8">${items.map((i) => `<li style="margin-bottom:6px">${i}</li>`).join('')}</ul>`;
const faqBlock = (faqs) =>
  `<section style="margin-top:40px"><h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Frequently Asked Questions</h2>${faqs
    .map(
      (f) =>
        `<div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">${f.q}</h3><p style="color:#555;line-height:1.7">${f.a}</p></div>`,
    )
    .join('')}</section>`;
const relatedNav = (links) =>
  `<nav style="margin-top:40px;padding-top:24px;border-top:1px solid #e5e7eb"><p style="font-weight:600;margin-bottom:12px">Related guides:</p><ul style="list-style:none;padding:0;margin:0;display:flex;gap:16px;flex-wrap:wrap">${links
    .map((l) => `<li><a href="${l.to}" style="color:${P};text-decoration:none">${l.label}</a></li>`)
    .join('')}</ul></nav>`;

/** Map of route → static <main> HTML string. */
export const guideBodies = {
  '/how-to-add-to-gmail': wrap(
    h1('How to Add a Signature to Gmail (2026 Guide)') +
      lead('Add a professional HTML email signature to Gmail in under two minutes. This step-by-step guide covers Gmail on desktop and the Gmail mobile app. Free signature generator included — no signup.') +
      cta('/signatures', 'Create your free Gmail signature') +
      h2('Step-by-step: add an HTML signature in Gmail') +
      ol([
        '<strong>Create your signature</strong> with the TooStamply email signature generator and click "Copy for Gmail".',
        '<strong>Open Gmail Settings</strong> — click the gear icon, then "See all settings".',
        '<strong>Scroll to the Signature section</strong> on the General tab.',
        '<strong>Click "Create new"</strong>, name your signature, and click inside the editor.',
        '<strong>Paste</strong> with Ctrl+V (Cmd+V on Mac) — formatting, colors, and links are preserved.',
        '<strong>Set defaults</strong> for "For new emails" and "On reply/forward".',
        '<strong>Save Changes</strong> at the bottom of the page.',
      ]) +
      h2('Add a signature in the Gmail mobile app') +
      p('Open the Gmail app, tap the menu, go to Settings, choose your account, tap "Mobile Signature", and type your signature. Mobile signatures are plain text only — use Gmail on desktop for full HTML.') +
      faqBlock([
        { q: 'Why is my Gmail signature not showing up?', a: 'Make sure your signature is selected in both the "For new emails" and "On reply/forward" dropdowns, then click Save Changes at the bottom of Settings.' },
        { q: 'Can I add an HTML signature to Gmail?', a: 'Yes. Create it with TooStamply, click "Copy for Gmail", and paste it into the Gmail signature editor. Formatting is preserved.' },
        { q: 'How do I create a professional Gmail signature for free?', a: 'Use TooStamply — free, no signup. Fill in your details, pick a template, click "Copy for Gmail". Takes under two minutes.' },
      ]) +
      relatedNav([
        { to: '/how-to-add-to-outlook', label: 'Outlook Signature Guide' },
        { to: '/how-to-add-to-apple-mail', label: 'Apple Mail Signature Guide' },
        { to: '/email-signature-generator', label: 'Email Signature Generator' },
        { to: '/professional-email-signature-examples', label: 'Signature Examples' },
      ]),
  ),

  '/how-to-add-to-outlook': wrap(
    h1('How to Add an Email Signature in Outlook (2026)') +
      lead('Create and add a professional email signature in Outlook — Classic Outlook and New Outlook for Windows, Outlook on the web, Outlook for Mac, and mobile. Works with Outlook 365, 2021, 2019, and 2016. Free signature generator included, no signup.') +
      cta('/signatures', 'Create your free Outlook signature') +
      h2('Add a signature in Outlook on the web') +
      ol([
        'Create your signature in TooStamply and click "Copy for Outlook".',
        'Click the gear icon → "View all Outlook settings".',
        'Go to Mail → "Compose and reply".',
        'Under Email signature, click "New signature" and name it.',
        'Paste with Ctrl+V (Cmd+V on Mac).',
        'Select it as default for new messages and replies.',
        'Click Save.',
      ]) +
      h2('Add a signature in Classic Outlook for Windows (365, 2021, 2019, 2016)') +
      ol([
        'Copy your Outlook-optimized signature from TooStamply.',
        'Go to File → Options → Mail → Signatures.',
        'Click "New", name the signature, and paste it into the editor.',
        'Set it as default for new messages and replies, then click OK.',
      ]) +
      h2('New Outlook vs Classic Outlook: which do you have?') +
      p('In 2026 two different Windows apps are both called Outlook. Classic Outlook has a File menu in the top-left and stores signatures under File → Options → Mail → Signatures. New Outlook shares its engine with the web app, has no File menu, and stores signatures under Settings (gear) → Accounts → Signatures. TooStamply\'s "Copy for Outlook" output works in both — only the location of the setting changes.') +
      h2('Outlook for Mac and mobile') +
      ul([
        '<strong>Mac:</strong> Outlook → Settings → Signatures, add a new signature, paste with Cmd+V, and set it as the account default.',
        '<strong>Mobile (iPhone / Android):</strong> profile icon → gear → Signature. Mobile is plain text only, so keep a short text signature on the phone and use the full HTML signature on desktop and web.',
      ]) +
      h2('Troubleshooting: why your Outlook signature looks broken') +
      ul([
        '<strong>Extra gaps or line breaks:</strong> use the "Copy for Outlook" version — flat tables and MSO styles that Outlook respects.',
        '<strong>Pastes as plain text:</strong> paste with Ctrl+V (not Ctrl+Shift+V) directly into the signature box.',
        '<strong>Images do not show:</strong> recipients block external images; TooStamply templates use text and solid colors so they stay readable.',
        '<strong>Not added automatically:</strong> select the signature in the "new messages" and "replies/forwards" dropdowns for the right account, then save.',
      ]) +
      faqBlock([
        { q: 'How do I add an email signature in Outlook 365?', a: 'In Classic Outlook: File → Options → Mail → Signatures. In the Microsoft 365 web app: Settings → Mail → Compose and reply → New signature. Paste your signature, set it as default, and Save.' },
        { q: 'Why does my Outlook signature look broken or add extra spaces?', a: 'Outlook renders HTML with Microsoft Word\'s engine, which adds spacing around block elements. Use TooStamply\'s "Copy for Outlook" version, which uses flat table layouts and MSO conditional styles designed for Outlook.' },
        { q: 'How do I change my existing signature in Outlook?', a: 'Open the Signatures settings, select the signature to edit, replace its contents, and save. To swap in a new design, paste your updated signature over the old one.' },
        { q: 'Is there a free Outlook signature generator?', a: 'Yes. TooStamply\'s email signature generator is free with no signup and no watermark. Fill in your details, pick a template, and click "Copy for Outlook".' },
      ]) +
      relatedNav([
        { to: '/how-to-add-to-gmail', label: 'Gmail Signature Guide' },
        { to: '/how-to-add-to-apple-mail', label: 'Apple Mail Signature Guide' },
        { to: '/email-signature-generator', label: 'Email Signature Generator' },
        { to: '/professional-email-signature-examples', label: 'Signature Examples' },
      ]),
  ),

  '/how-to-add-to-apple-mail': wrap(
    h1('How to Add an Email Signature in Apple Mail (macOS)') +
      lead('Install a custom HTML email signature in Apple Mail on your Mac. This guide covers the file-based method, how to lock the signature so Mail keeps your formatting, and troubleshooting. Free signature generator included.') +
      cta('/signatures', 'Create your free Apple Mail signature') +
      h2('Step-by-step for Apple Mail on macOS') +
      ol([
        'Create your signature in TooStamply and copy the HTML.',
        'In Mail, open Settings → Signatures and create a new placeholder signature.',
        'Quit Mail so it saves the signature file to disk.',
        'Open the signature .mailsignature file in the AllSignatures folder and replace its body with your HTML.',
        'Lock the file (Get Info → Locked) so Mail does not overwrite your formatting.',
        'Reopen Mail and select the signature for your account.',
      ]) +
      faqBlock([
        { q: 'Why does Apple Mail strip my signature formatting?', a: 'Mail can rewrite the signature file. Lock the .mailsignature file after editing so your HTML is preserved.' },
        { q: 'Can I use an HTML signature in Apple Mail?', a: 'Yes. Create it with TooStamply and paste the HTML into the signature file using the file-based method above.' },
      ]) +
      relatedNav([
        { to: '/how-to-add-to-gmail', label: 'Gmail Signature Guide' },
        { to: '/how-to-add-to-outlook', label: 'Outlook Signature Guide' },
        { to: '/email-signature-generator', label: 'Email Signature Generator' },
      ]),
  ),

  '/how-to-make-an-invoice': wrap(
    h1('How to Make an Invoice — Step-by-Step Guide') +
      lead('Learn how to make a professional invoice: what to include, how to number invoices, set payment terms, add tax, and get paid faster. Create yours free with no signup — 12 templates and instant PDF.') +
      cta('/invoice', 'Create your free invoice') +
      h2('What every invoice must include') +
      ul([
        'Your business name, address, and contact details',
        'Client name and billing address',
        'A unique invoice number and the invoice date',
        'Payment due date and accepted payment methods',
        'Itemized services or products with quantity and unit price',
        'Subtotal, tax or VAT, and the total amount due',
      ]) +
      h2('Steps to create an invoice') +
      ol([
        'Add your business and client details.',
        'Assign a sequential invoice number and set the dates.',
        'List each line item with a clear description, quantity, and price.',
        'Add tax or VAT if applicable and review the total.',
        'Pick a template and download the PDF.',
      ]) +
      faqBlock([
        { q: 'How should I number invoices?', a: 'Use a sequential scheme such as INV-0001, INV-0002. Never reuse a number — it keeps your records and taxes clean.' },
        { q: 'What payment terms should I set?', a: 'Net 14 or Net 30 are common. Shorter terms get you paid faster. State the due date and any late fee clearly on the invoice.' },
      ]) +
      relatedNav([
        { to: '/invoice-generator', label: 'Invoice Generator' },
        { to: '/free-invoice-template', label: 'Free Invoice Template' },
        { to: '/invoice/guide-freelancer', label: 'Freelancer Invoice Guide' },
        { to: '/invoice/guide-small-business', label: 'Small Business Invoicing' },
      ]),
  ),

  '/color-palette-from-image': wrap(
    h1('Extract a Color Palette from an Image (Free)') +
      lead('Upload any image, photo, logo, or artwork and instantly extract its dominant colors. Get HEX, RGB, and HSL values and export to Tailwind CSS, SCSS, CSS variables, Bootstrap, Flutter, and React Native. Free, no signup.') +
      cta('/palette', 'Open the color palette generator') +
      h2('How to extract colors from an image') +
      ol([
        'Upload a photo, logo, screenshot, or artwork.',
        'The tool identifies dominant colors using color quantization.',
        'Adjust how many colors to extract.',
        'Copy any HEX, RGB, or HSL value, or export the whole palette to code.',
      ]) +
      h2('Export formats supported') +
      ul(['Tailwind CSS (v3 config and v4 @theme)', 'SCSS variables', 'CSS custom properties', 'Bootstrap', 'Flutter and React Native', 'JSON and PNG']) +
      relatedNav([
        { to: '/palette', label: 'Color Palette Generator' },
        { to: '/tailwind-color-palette-generator', label: 'Tailwind Palette Generator' },
        { to: '/color-schemes', label: 'Color Schemes' },
        { to: '/color-wheel', label: 'Color Wheel' },
      ]),
  ),

  '/tailwind-color-palette-generator': wrap(
    h1('Tailwind CSS Color Palette Generator (Free)') +
      lead('Generate a custom Tailwind CSS color palette from any image. Get a ready-to-paste tailwind.config.js block and Tailwind v4 @theme output with full 50–900 shade scales. Free, no signup.') +
      cta('/palette', 'Generate a Tailwind palette') +
      h2('How it works') +
      ol([
        'Upload an image to extract its core colors.',
        'The generator builds full 50–900 shade scales for each color.',
        'Copy the tailwind.config.js block or the Tailwind v4 @theme output.',
        'Paste it into your project and use the classes immediately.',
      ]) +
      relatedNav([
        { to: '/palette', label: 'Color Palette Generator' },
        { to: '/color-palette-from-image', label: 'Extract Colors from Image' },
        { to: '/color-schemes', label: 'Color Schemes' },
      ]),
  ),

  '/invoice/guide-freelancer': wrap(
    h1('How to Invoice as a Freelancer') +
      lead('A complete freelancer invoicing guide: what to include, how to set payment terms and late fees, how to number invoices, and how to follow up on unpaid invoices. Create yours free — no signup.') +
      cta('/invoice', 'Create your freelance invoice') +
      h2('What to include on a freelance invoice') +
      ul(['Your name or business name and contact details', 'Client details', 'Invoice number and dates', 'Itemized work — hourly or per project', 'Payment terms, due date, and accepted methods', 'Subtotal, tax, and total']) +
      h2('Get paid faster') +
      p('Set clear payment terms (Net 14 or Net 30), state a late fee, and send a polite reminder a few days before and after the due date. Consistent invoice numbering keeps your records and taxes clean.') +
      relatedNav([
        { to: '/invoice-generator', label: 'Invoice Generator' },
        { to: '/how-to-make-an-invoice', label: 'How to Make an Invoice' },
        { to: '/invoice/guide-small-business', label: 'Small Business Invoicing' },
      ]),
  ),

  '/invoice/guide-small-business': wrap(
    h1('Free Invoice Generator for Small Business') +
      lead('Create unlimited professional invoices for your small business — free. VAT and two-line tax support, 50+ currencies, custom branding, logo upload, and 12 templates. No signup, no watermark, no invoice limit.') +
      cta('/invoice', 'Create a small business invoice') +
      h2('Everything a small business needs') +
      ul(['VAT and two-line tax handling', '50+ currencies with automatic formatting', 'Logo upload and brand color', '12 professional templates', 'Unlimited invoices, no watermark', 'Instant PDF download']) +
      relatedNav([
        { to: '/invoice-generator', label: 'Invoice Generator' },
        { to: '/free-invoice-template', label: 'Free Invoice Template' },
        { to: '/invoice/guide-freelancer', label: 'Freelancer Invoice Guide' },
      ]),
  ),

  '/gradient/guide-oklch': wrap(
    h1('OKLCH Color Space for CSS Gradients') +
      lead('Learn why OKLCH produces smoother, more vivid CSS gradients than RGB — no dull grey midpoint. Includes a free generator with OKLCH support.') +
      cta('/gradient', 'Open the CSS gradient generator') +
      h2('Why OKLCH gradients look better') +
      p('OKLCH is a perceptually uniform color space. Interpolating between two colors in OKLCH keeps lightness and chroma consistent, so the gradient stays vivid all the way through instead of passing through a muddy grey middle the way RGB interpolation often does.') +
      relatedNav([
        { to: '/gradient', label: 'CSS Gradient Generator' },
        { to: '/gradient/guide-mesh', label: 'Mesh Gradient Guide' },
        { to: '/gradient/guide-animated', label: 'Animated Gradient Guide' },
      ]),
  ),

  '/gradient/guide-mesh': wrap(
    h1('CSS Mesh Gradient Generator & Guide') +
      lead('Create beautiful mesh gradients with CSS — multi-point color blends used in modern SaaS landing pages and hero sections. Free generator, copy the CSS instantly.') +
      cta('/gradient', 'Open the mesh gradient generator') +
      h2('What is a mesh gradient?') +
      p('A mesh gradient blends several color control points across a 2D surface to create soft, organic, multi-directional color. It is achieved in CSS by layering multiple radial-gradients. Popular for hero backgrounds, cards, and abstract UI art.') +
      relatedNav([
        { to: '/gradient', label: 'CSS Gradient Generator' },
        { to: '/gradient/guide-oklch', label: 'OKLCH Gradient Guide' },
        { to: '/gradient/guide-animated', label: 'Animated Gradient Guide' },
      ]),
  ),

  '/gradient/guide-animated': wrap(
    h1('Animated CSS Gradient Background') +
      lead('Create animated CSS gradient backgrounds with pure CSS keyframes — moving, breathing color with no JavaScript. Free generator and copy-paste code examples.') +
      cta('/gradient', 'Open the animated gradient generator') +
      h2('How animated gradients work') +
      p('Animate the background-position of an oversized linear-gradient with a CSS @keyframes rule to make the colors drift. Keep the animation slow and the palette subtle so it reads as ambient motion rather than a distraction.') +
      relatedNav([
        { to: '/gradient', label: 'CSS Gradient Generator' },
        { to: '/gradient/guide-oklch', label: 'OKLCH Gradient Guide' },
        { to: '/gradient/guide-mesh', label: 'Mesh Gradient Guide' },
      ]),
  ),

  '/color-wheel': wrap(
    h1('Color Wheel — Complementary, Analogous & Triadic Schemes') +
      lead('Use the interactive color wheel to build complementary, analogous, triadic, split-complementary, and monochromatic color schemes. Find the opposite of any color and copy HEX codes instantly.') +
      cta('/color-wheel', 'Open the color wheel') +
      h2('Color schemes explained') +
      ul([
        '<strong>Complementary</strong> — colors opposite on the wheel, maximum contrast',
        '<strong>Analogous</strong> — neighbors on the wheel, harmonious and calm',
        '<strong>Triadic</strong> — three evenly spaced colors, balanced and vibrant',
        '<strong>Split-complementary</strong> — a color plus the two beside its complement',
        '<strong>Monochromatic</strong> — shades and tints of one hue',
      ]) +
      relatedNav([
        { to: '/color-schemes', label: 'Color Schemes' },
        { to: '/palette', label: 'Color Palette Generator' },
        { to: '/color-palette-from-image', label: 'Extract Colors from Image' },
      ]),
  ),

  '/color-schemes': wrap(
    h1('Color Schemes — Every Type with HEX Codes') +
      lead('A complete guide to color schemes: complementary, analogous, triadic, split-complementary, tetradic, and monochromatic. Includes ready-made color combinations with HEX codes and a free generator.') +
      cta('/color-schemes', 'Open the color schemes generator') +
      h2('The six core color schemes') +
      ul([
        'Complementary — opposite hues, high contrast',
        'Analogous — adjacent hues, natural harmony',
        'Triadic — three evenly spaced hues',
        'Split-complementary — softer version of complementary',
        'Tetradic — two complementary pairs, rich and complex',
        'Monochromatic — one hue in multiple shades',
      ]) +
      relatedNav([
        { to: '/color-wheel', label: 'Color Wheel' },
        { to: '/palette', label: 'Color Palette Generator' },
      ]),
  ),
};

/** Tool app pages that render an interactive #root — give crawlers a real
 *  summary body with H1, description, feature list, and internal links so the
 *  URL is indexable even though the live UI is JS-driven. */
export const toolBodies = {
  '/signatures': wrap(
    h1('Free Email Signature Generator') +
      lead('Create a professional HTML email signature in 60 seconds. 14 templates, custom colors, 10 social networks, and a logo or headshot image. One-click copy for Gmail, Outlook, and Apple Mail. Free, no signup, no watermark.') +
      cta('/signatures', 'Create your email signature') +
      h2('How it works') +
      ol(['Enter your name, title, company, and contact details.', 'Choose one of 14 templates.', 'Customize colors, fonts, and social links.', 'Click "Copy for Gmail" or "Copy for Outlook" and paste into your email client.']) +
      relatedNav([
        { to: '/how-to-add-to-gmail', label: 'Gmail Guide' },
        { to: '/how-to-add-to-outlook', label: 'Outlook Guide' },
        { to: '/professional-email-signature-examples', label: 'Signature Examples' },
      ]),
  ),
  '/palette': wrap(
    h1('Color Palette Generator from Image') +
      lead('Upload any image and extract a beautiful color palette instantly. Export to Tailwind CSS, SCSS, CSS variables, and Bootstrap. Built-in WCAG contrast checker. Free, no signup.') +
      cta('/palette', 'Open the color palette generator') +
      h2('What you can do') +
      ul(['Extract dominant colors from any photo', 'Copy HEX, RGB, HSL, and OKLCH values', 'Export to Tailwind, SCSS, CSS variables, Bootstrap', 'Check color contrast against WCAG AA and AAA']) +
      relatedNav([
        { to: '/color-palette-from-image', label: 'Extract from Image' },
        { to: '/tailwind-color-palette-generator', label: 'Tailwind Palette' },
        { to: '/color-schemes', label: 'Color Schemes' },
      ]),
  ),
  '/invoice': wrap(
    h1('Free Invoice Generator') +
      lead('Create professional PDF invoices in minutes. 12 templates, 50+ currencies, tax and VAT calculator, and logo upload. No signup, no watermark, unlimited invoices.') +
      cta('/invoice', 'Create your free invoice') +
      h2('Features') +
      ul(['12 professional templates', '50+ currencies with automatic formatting', 'Tax and VAT calculator', 'Logo upload and saved clients', 'Instant PDF download, no account']) +
      relatedNav([
        { to: '/how-to-make-an-invoice', label: 'How to Make an Invoice' },
        { to: '/free-invoice-template', label: 'Free Invoice Template' },
        { to: '/invoice/guide-freelancer', label: 'Freelancer Guide' },
      ]),
  ),
  '/qr-scanner': wrap(
    h1('Free QR Code Scanner Online') +
      lead('Scan QR codes from your camera or by uploading an image. Works on any device with no app install. Decodes URLs, WiFi, contacts, and more. Free.') +
      cta('/qr-scanner', 'Open the QR scanner') +
      h2('How to scan a QR code online') +
      ol(['Allow camera access or upload a photo of the QR code.', 'The scanner decodes the content instantly.', 'Open links, copy text, or read WiFi and contact details.']) +
      relatedNav([
        { to: '/qr', label: 'QR Code Generator' },
        { to: '/qr-code-reader', label: 'QR Code Reader' },
        { to: '/wifi-qr-code-generator', label: 'WiFi QR Generator' },
      ]),
  ),
  '/qr-code-reader': wrap(
    h1('QR Code Reader — Scan & Decode Online') +
      lead('Read and decode any QR code online for free. Upload an image or use your camera to scan QR codes instantly. No app download required.') +
      cta('/qr-code-reader', 'Open the QR reader') +
      relatedNav([
        { to: '/qr-scanner', label: 'QR Scanner' },
        { to: '/qr', label: 'QR Code Generator' },
      ]),
  ),
  '/qr-code-business-card': wrap(
    h1('QR Code for Business Card (Free)') +
      lead('Create a business card QR code that saves your contact info directly to any phone. Free vCard QR generator with custom colors, logo, and shapes. Works on iPhone and Android.') +
      cta('/qr-code-business-card', 'Create a business card QR code') +
      h2('Why use a vCard QR code') +
      p('A vCard QR code encodes your name, phone, email, and company. When scanned, the phone offers to save it as a contact — no typing. Perfect for business cards, networking events, and email signatures.') +
      relatedNav([
        { to: '/qr', label: 'QR Code Generator' },
        { to: '/wifi-qr-code-generator', label: 'WiFi QR Generator' },
      ]),
  ),
  '/bulk-qr-code-generator': wrap(
    h1('Bulk QR Code Generator (Free)') +
      lead('Generate hundreds of QR codes at once. Upload a CSV, apply a custom design, and download all of them as a ZIP. Free, no signup.') +
      cta('/bulk-qr-code-generator', 'Open the bulk QR generator') +
      h2('How bulk generation works') +
      ol(['Paste a list or upload a CSV of URLs or text.', 'Apply colors, logo, and shape to all at once.', 'Download every QR code as a single ZIP file.']) +
      relatedNav([
        { to: '/qr', label: 'QR Code Generator' },
        { to: '/qr-code-business-card', label: 'Business Card QR' },
      ]),
  ),
  '/invoice-template': wrap(
    h1('Free Invoice Templates — 12 Designs') +
      lead('Browse 12 professional invoice templates including minimal, modern, classic, and bold. Add your logo and brand color, then download as PDF instantly. No signup.') +
      cta('/invoice', 'Browse invoice templates') +
      relatedNav([
        { to: '/invoice-generator', label: 'Invoice Generator' },
        { to: '/free-invoice-template', label: 'Free Invoice Template' },
        { to: '/how-to-make-an-invoice', label: 'How to Make an Invoice' },
      ]),
  ),
  '/free-invoice-template': wrap(
    h1('Free Invoice Template — Download PDF') +
      lead('Download a professional invoice template as a PDF in seconds. No signup, no watermark, no credit card. 12 templates for freelancers, small businesses, and contractors.') +
      cta('/invoice', 'Download a free invoice template') +
      relatedNav([
        { to: '/invoice-template', label: 'Invoice Templates' },
        { to: '/invoice-generator', label: 'Invoice Generator' },
        { to: '/invoice/guide-freelancer', label: 'Freelancer Guide' },
      ]),
  ),
  '/about': wrap(
    h1('About TooStamply') +
      lead('TooStamply is a suite of free, browser-based tools for developers and designers: a QR code generator, email signature maker, color palette extractor, invoice generator, and CSS gradient editor. Built to be free, private, and fast.') +
      p('Every tool runs entirely in your browser. Nothing you create is uploaded to a server. There is no signup, no watermark, and no usage limit.') +
      relatedNav([
        { to: '/qr', label: 'QR Code Generator' },
        { to: '/signatures', label: 'Email Signatures' },
        { to: '/palette', label: 'Color Palettes' },
        { to: '/invoice', label: 'Invoices' },
        { to: '/gradient', label: 'CSS Gradients' },
      ]),
  ),
  '/privacy': wrap(
    h1('Privacy Policy') +
      lead('TooStamply tools run entirely in your browser. No personal data is collected or uploaded to our servers.') +
      p('Images, invoice data, signature details, and any content you enter stay on your device. We use privacy-respecting analytics to count page views only. We never sell or share personal data.') +
      relatedNav([{ to: '/about', label: 'About' }]),
  ),
};

/** Build a static body for a gradient gallery route. */
export function galleryBody(route, h1Text, desc, count) {
  return wrap(
    h1(h1Text) +
      lead(desc) +
      cta('/gradient', 'Open the gradient generator') +
      p('Browse the collection below, click any gradient to copy its CSS, and open the generator to build your own linear, radial, conic, mesh, or animated gradient.') +
      (count
        ? faqBlock([
            { q: `How many gradients are in this collection?`, a: `This collection has ${count} ready-made gradients. Each one can be copied as CSS or opened in the generator to customize.` },
            { q: 'Which formats can I export a gradient to?', a: 'From the generator you can export CSS, Tailwind CSS v3, Tailwind CSS v4, SCSS, SVG, PNG and HTML.' },
          ])
        : '') +
      relatedNav([
        { to: '/gradient', label: 'CSS Gradient Generator' },
        { to: '/gradient/guide-oklch', label: 'OKLCH Guide' },
        { to: '/gradient/guide-mesh', label: 'Mesh Guide' },
      ]),
  );
}

// ── Color math (self-contained so the prerender needs no @/ alias imports) ──
function hexToRgb(hex) {
  const h = hex.replace(/^#/, '');
  return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
}
function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rr = r / 255, gg = g / 255, bb = b / 255;
  const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rr) h = (gg - bb) / d + (gg < bb ? 6 : 0);
    else if (max === gg) h = (bb - rr) / d + 2;
    else h = (rr - gg) / d + 4;
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}
function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x) => Math.round(x * 255).toString(16).padStart(2, '0');
  return `${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}
function colorRgbStr(hex) { const { r, g, b } = hexToRgb(hex); return `rgb(${r}, ${g}, ${b})`; }
function colorHslStr(hex) { const { h, s, l } = hexToHsl(hex); return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`; }
function colorCmykStr(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rr = r / 255, gg = g / 255, bb = b / 255;
  const k = 1 - Math.max(rr, gg, bb);
  if (k === 1) return 'cmyk(0%, 0%, 0%, 100%)';
  const c = (1 - rr - k) / (1 - k), m = (1 - gg - k) / (1 - k), y = (1 - bb - k) / (1 - k);
  return `cmyk(${Math.round(c * 100)}%, ${Math.round(m * 100)}%, ${Math.round(y * 100)}%, ${Math.round(k * 100)}%)`;
}
function relLum(hex) {
  const { r, g, b } = hexToRgb(hex);
  const ch = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}
function contrast(hexA, hexB) {
  const a = relLum(hexA), b = relLum(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
function rot(hex, deg) { const { h, s, l } = hexToHsl(hex); return hslToHex((h + deg + 360) % 360, s, l); }

/** Build the crawler-visible body for a /color/:hex page from a NamedColor. */
export function colorBody(nc) {
  const hex = nc.hex;
  const display = '#' + hex.toUpperCase();
  const comp = rot(hex, 180);
  const ana = [rot(hex, -30), rot(hex, 30)];
  const tri = [rot(hex, 120), rot(hex, 240)];
  const slug = nc.name.toLowerCase().replace(/\s+/g, '-');
  const codeRows = [
    ['HEX', display],
    ['RGB', colorRgbStr(hex)],
    ['HSL', colorHslStr(hex)],
    ['CMYK', colorCmykStr(hex)],
    ['CSS', `color: ${display.toLowerCase()};`],
    ['SCSS', `$${slug}: ${display.toLowerCase()};`],
  ];
  const codeTable = `<div style="overflow-x:auto;margin:0 0 16px"><table style="width:100%;border-collapse:collapse">${codeRows
    .map(([k, v]) => `<tr><td style="border:1px solid #e5e7eb;padding:8px 12px;font-weight:600;width:120px">${k}</td><td style="border:1px solid #e5e7eb;padding:8px 12px;font-family:monospace;font-size:0.9em">${esc(v)}</td></tr>`)
    .join('')}</table></div>`;
  const chip = (hx) => `<span style="display:inline-block;width:40px;height:40px;border-radius:6px;background:#${hx};border:1px solid rgba(0,0,0,.1);vertical-align:middle;margin-right:6px"></span><code style="font-size:0.85em">#${hx.toUpperCase()}</code>`;

  return wrap(
      `<div style="background:${display};border-radius:16px;padding:32px;margin:0 0 16px"><h1 style="margin:0;font-size:2rem;font-weight:800;color:${hexToHsl(hex).l > 55 ? '#000' : '#fff'}">${esc(nc.name)}</h1><p style="margin:4px 0 0;font-family:monospace;color:${hexToHsl(hex).l > 55 ? '#000' : '#fff'};opacity:.85">${display} · ${colorRgbStr(hex)} · ${colorHslStr(hex)}</p></div>` +
      p(esc(nc.blurb)) +
      cta('/palette', `Build a palette from ${esc(nc.name)}`) +
      h2(`${esc(nc.name)} color codes`) +
      codeTable +
      h2(`Color schemes with ${esc(nc.name)}`) +
      `<p style="margin:0 0 8px;color:#555"><strong>Complementary:</strong><br>${chip(hex)} ${chip(comp)}</p>` +
      `<p style="margin:0 0 8px;color:#555"><strong>Analogous:</strong><br>${chip(ana[0])} ${chip(hex)} ${chip(ana[1])}</p>` +
      `<p style="margin:0 0 16px;color:#555"><strong>Triadic:</strong><br>${chip(hex)} ${chip(tri[0])} ${chip(tri[1])}</p>` +
      h2('How to use this color') +
      p(`Copy any code above to use ${esc(nc.name)} in your design. Use the HEX or RGB value for screens and CSS, the CMYK value for print, and the color-scheme swatches to build a matching palette. Every value is exact and copy-ready.`) +
      colorFaq(nc, display, comp) +
      relatedNav([
        { to: '/palette', label: 'Color Palette Generator' },
        { to: '/color-wheel', label: 'Color Wheel' },
        { to: '/color-schemes', label: 'Color Schemes' },
        { to: '/color-palette-from-image', label: 'Extract Colors from Image' },
      ]),
  );
}

function colorFaq(nc, display, comp) {
  const hex = nc.hex;
  const onWhite = contrast(hex, 'ffffff');
  const onBlack = contrast(hex, '000000');
  const text = onWhite >= onBlack ? 'white (#FFFFFF)' : 'black (#000000)';
  const best = Math.max(onWhite, onBlack).toFixed(2);
  const level = best >= 7 ? 'passes WCAG AAA' : best >= 4.5 ? 'passes WCAG AA for normal text' : best >= 3 ? 'passes WCAG AA only for large text' : 'does not reach WCAG AA';
  const { l } = hexToHsl(hex);
  return faqBlock([
    { q: `What is the HEX code for ${esc(nc.name)}?`, a: `${esc(nc.name)} is ${display}. In RGB it is ${colorRgbStr(hex)}, in HSL ${colorHslStr(hex)}, and in CMYK ${colorCmykStr(hex)}.` },
    { q: `What is the complementary color of ${esc(nc.name)}?`, a: `The complementary color of ${display} (opposite on the HSL color wheel) is #${comp.toUpperCase()}.` },
    { q: `What text color is readable on ${esc(nc.name)}?`, a: `Use ${text} text on ${display}. Its contrast ratio is ${best}:1, which ${level}.` },
    { q: `Is ${esc(nc.name)} a light or dark color?`, a: `${display} has an HSL lightness of ${Math.round(l)}%, so it is a ${l >= 50 ? 'light' : 'dark'} color.` },
  ]);
}

/** A "Popular colors" link block for color hub pages. Pass the namedColors list. */
export function popularColorsBlock(colors, limit = 24) {
  const items = colors.slice(0, limit)
    .map((c) => `<li><a href="/color/${c.hex}" style="color:${P};text-decoration:none"><span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:#${c.hex};border:1px solid rgba(0,0,0,.15);vertical-align:middle;margin-right:5px"></span>${esc(c.name)}</a></li>`)
    .join('');
  return h2('Popular colors') +
    `<ul style="list-style:none;padding:0;margin:0 0 16px;display:flex;flex-wrap:wrap;gap:8px 18px">${items}</ul>`;
}

/** Build the crawler-visible body for a single /gradient/web-gradients/:slug page. */
export function webGradientBody(g) {
  const stops = g.colors.map((c) => `${c.hex} ${c.pos}%`).join(', ');
  const css = `linear-gradient(${g.deg}deg, ${stops})`;
  const colorNames = g.colors.map((c) => c.hex.toUpperCase()).join(', ');
  const desc = g.description || `${g.name} is a linear CSS gradient blending ${colorNames}. Copy the CSS and use it for backgrounds, hero sections, buttons, and cards.`;
  return wrap(
      h1(`${esc(g.name)} Gradient`) +
      `<div style="height:140px;border-radius:14px;background:${css};margin:0 0 16px"></div>` +
      lead(esc(desc)) +
      h2('CSS code') +
      `<pre style="background:#f3f4f6;border-radius:8px;padding:16px;overflow-x:auto;margin:0 0 16px"><code style="font-size:0.9em">background: ${esc(css)};</code></pre>` +
      h2('Colors') +
      `<p style="margin:0 0 16px;color:#555">${g.colors.map((c) => `<span style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${c.hex};border:1px solid rgba(0,0,0,.1);vertical-align:middle;margin-right:4px"></span><code style="font-size:0.85em;margin-right:12px">${c.hex.toUpperCase()}</code>`).join('')}</p>` +
      cta('/gradient', 'Customize this gradient') +
      faqBlock([
        { q: `What colors are in the ${esc(g.name)} gradient?`, a: `${esc(g.name)} uses ${g.colors.length} color stops: ${g.colors.map((c) => `${c.hex.toUpperCase()} at ${c.pos}%`).join(', ')}, at an angle of ${g.deg} degrees.` },
        { q: `How do I use the ${esc(g.name)} gradient in CSS?`, a: `Add background: ${esc(css)}; to any element. It is a plain CSS linear-gradient, so it works in all current browsers without images.` },
      ]) +
      relatedNav([
        { to: '/gradient/web-gradients', label: 'All Web Gradients' },
        { to: '/gradient', label: 'CSS Gradient Generator' },
        { to: '/gradient/guide-oklch', label: 'OKLCH Gradient Guide' },
        { to: '/gradient/ui-gradients', label: 'UI Gradients' },
      ]),
  );
}

/** Build the crawler-visible body for a QR use-case landing page. */
export function qrUseCaseBody(uc) {
  const toolLink = `/qr?type=${uc.qrType}`;
  const noun = uc.h1.replace('QR Code for ', '');
  const relatedLinks = (uc.related || [])
    .map((s) => ({ to: `/qr-code-for/${s}`, label: s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) }));

  return wrap(
      h1(esc(uc.h1)) +
      lead(esc(uc.intro)) +
      cta(toolLink, 'Create this QR code') +
      h2(`What is a ${esc(noun)} QR code?`) +
      p(esc(uc.about)) +
      h2('How to create it') +
      ol(uc.steps.map((s) => esc(s))) +
      h2('Why use it') +
      ul(uc.benefits.map((b) => esc(b))) +
      (uc.tips && uc.tips.length ? h2('Tips') + ul(uc.tips.map((t) => esc(t))) : '') +
      faqBlock(uc.faq.map((f) => ({ q: esc(f.q), a: esc(f.a) }))) +
      cta(toolLink, 'Open the QR generator') +
      relatedNav([
        ...relatedLinks,
        { to: '/qr', label: 'QR Code Generator' },
        { to: '/qr-scanner', label: 'QR Code Scanner' },
      ]),
  );
}

/** Build the blog listing / pagination body from the real post list. */
export function blogListBody(posts, pageNum, totalPages) {
  const cat = { qr: 'QR Code', signature: 'Email Signature', palette: 'Color Palette', invoice: 'Invoice', gradient: 'CSS Gradient' };
  const cards = posts
    .map((post) => {
      const date = new Date(`${post.date}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
      return `<li style="border:1px solid #e5e7eb;border-radius:12px;padding:20px;margin:0 0 16px;list-style:none">
      <span style="font-size:0.75rem;color:${P};font-weight:600">${cat[post.category] || 'Guide'}</span>
      <h2 style="font-size:1.15rem;font-weight:600;margin:6px 0"><a href="/blog/${post.slug}" style="color:#1a1a1a;text-decoration:none">${esc(post.title)}</a></h2>
      <p style="color:#555;line-height:1.6;margin:0 0 8px">${esc(post.description)}</p>
      <p style="font-size:0.8rem;color:#999;margin:0">${date} · ${esc(post.readTime)} read</p>
    </li>`;
    })
    .join('');

  const pager = [];
  if (pageNum > 1) pager.push(`<a href="${pageNum === 2 ? '/blog' : `/blog/page/${pageNum - 1}`}" style="color:${P};text-decoration:none;margin-right:16px">← Previous</a>`);
  for (let n = 1; n <= totalPages; n++) {
    const href = n === 1 ? '/blog' : `/blog/page/${n}`;
    pager.push(n === pageNum ? `<strong style="margin:0 6px">${n}</strong>` : `<a href="${href}" style="color:${P};text-decoration:none;margin:0 6px">${n}</a>`);
  }
  if (pageNum < totalPages) pager.push(`<a href="/blog/page/${pageNum + 1}" style="color:${P};text-decoration:none;margin-left:16px">Next →</a>`);

  const heading = pageNum === 1 ? 'Blog — Free Tool Guides & Tutorials' : `Blog — Page ${pageNum}`;
  return wrap(
    h1(heading) +
      lead('Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients.') +
      `<ul style="padding:0;margin:0 0 32px">${cards}</ul>` +
      `<nav style="text-align:center;padding-top:16px;border-top:1px solid #e5e7eb">${pager.join('')}</nav>`,
  );
}

/**
 * Build a static body for a seasonal / named color palette route from its
 * seoData entry. These are data-driven so all 13 stay consistent.
 * `sd` is the seoData object for the route.
 */
export function paletteBody(route, sd, h1Text, swatches) {
  const related = [
    { to: '/palette', label: 'Color Palette Generator' },
    { to: '/color-palette-from-image', label: 'Extract Colors from Image' },
    { to: '/color-schemes', label: 'Color Schemes' },
    { to: '/color-wheel', label: 'Color Wheel' },
    { to: '/tailwind-color-palette-generator', label: 'Tailwind Palette Generator' },
  ].filter((l) => l.to !== route);

  // Real swatch table with HEX codes — the indexable value for "<color> hex code" queries.
  let swatchTable = '';
  if (swatches && swatches.length) {
    const strip = `<div style="display:flex;height:56px;border-radius:10px;overflow:hidden;margin:0 0 14px">${swatches
      .map(([hex, name]) => `<div title="${name} ${hex}" style="flex:1;background:${hex}"></div>`)
      .join('')}</div>`;
    const rows = swatches
      .map(
        ([hex, name]) =>
          `<tr><td style="border:1px solid #e5e7eb;padding:8px 12px"><span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${hex};vertical-align:middle;margin-right:8px;border:1px solid rgba(0,0,0,.1)"></span>${esc(
            name,
          )}</td><td style="border:1px solid #e5e7eb;padding:8px 12px;font-family:monospace;font-size:0.9em">${hex}</td></tr>`,
      )
      .join('');
    swatchTable =
      h2('Color swatches & HEX codes') +
      strip +
      `<div style="overflow-x:auto;margin:0 0 16px"><table style="width:100%;border-collapse:collapse"><thead><tr><th style="border:1px solid #e5e7eb;padding:8px 12px;background:#f9fafb;text-align:left;font-size:0.85em">Color</th><th style="border:1px solid #e5e7eb;padding:8px 12px;background:#f9fafb;text-align:left;font-size:0.85em">HEX code</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  return wrap(
    h1(h1Text) +
      lead(sd.description) +
      cta('/palette', 'Generate your own palette') +
      swatchTable +
      h2('About this color palette') +
      p(sd.ogDescription || sd.description) +
      h2('What you can do here') +
      ul([
        'Browse every swatch with its exact HEX code',
        'Copy any color code with one click',
        'See color combinations that work together',
        'Generate a custom version from your own photo',
        'Export to Tailwind CSS, SCSS, and CSS variables',
      ]) +
      (swatches && swatches.length
        ? faqBlock([
            { q: `What are the HEX codes in the ${esc(h1Text.toLowerCase())}?`, a: `The ${esc(h1Text.toLowerCase())} has ${swatches.length} colors: ${swatches.map(([hex, name]) => `${esc(name)} ${hex}`).join(', ')}.` },
            { q: 'How do I export this palette to Tailwind CSS or SCSS?', a: 'Open the TooStamply color palette generator, add the colors, and choose an export format: Tailwind CSS v3, Tailwind CSS v4, CSS variables, SCSS, Bootstrap, JSON, Swift, Flutter, React Native, a PNG swatch image, or a ZIP of all formats.' },
          ])
        : '') +
      relatedNav(related),
  );
}
