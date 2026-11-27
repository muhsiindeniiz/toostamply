/**
 * Single source of truth for machine-readable facts about TooStamply:
 *   - the Organization entity (brand identity for schema.org / knowledge graphs)
 *   - per-tool specifications, "best for / not for" guidance, and comparisons
 *   - stable content dates used for sitemap <lastmod> and schema dateModified
 *
 * Every number here was verified against the source code (Nov 2026). When you
 * change a tool, update its facts here — the prerender injects them into the
 * crawler-visible HTML (spec tables, comparison tables) and JSON-LD.
 */

export const BASE = 'https://www.toostamply.com';

// ── Brand entity ───────────────────────────────────────────────────────────
// Only list profiles that actually exist and are controlled by TooStamply.
// A sameAs that 404s weakens the entity instead of strengthening it.
// Add e.g. 'https://www.linkedin.com/company/<slug>' once the profile is live.
export const ORG_SAME_AS = [];

export const ORG_ID = `${BASE}/#organization`;
export const WEBSITE_ID = `${BASE}/#website`;

export const organizationNode = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'TooStamply',
  url: BASE,
  logo: { '@type': 'ImageObject', '@id': `${BASE}/#logo`, url: `${BASE}/logo.png`, width: 512, height: 512, caption: 'TooStamply' },
  image: { '@id': `${BASE}/#logo` },
  description:
    'TooStamply publishes free, browser-based tools: a QR code generator and scanner, an email signature generator, a color palette extractor, an invoice generator, and a CSS gradient generator. No account is required and tool inputs are processed in the browser.',
  email: 'hello@toostamply.com',
  contactPoint: [
    { '@type': 'ContactPoint', email: 'hello@toostamply.com', contactType: 'customer support', availableLanguage: ['English'] },
  ],
  knowsAbout: ['QR codes', 'Email signatures', 'Color palettes', 'Invoicing', 'CSS gradients', 'Web design'],
  ...(ORG_SAME_AS.length ? { sameAs: ORG_SAME_AS } : {}),
};

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'TooStamply',
  url: BASE,
  inLanguage: 'en-US',
  publisher: { '@id': ORG_ID },
};

// ── Content dates (sitemap <lastmod>, schema dateModified) ─────────────────
// These are the dates the *content* of each page family last changed — NOT the
// build date. Bump a family's date only when you materially edit its pages.
// Blog posts use their own `updatedAt ?? date` from blogPosts.ts.
export const CONTENT_DATES = {
  default: '2026-11-27',
  qr: '2026-11-27',
  signature: '2026-11-27',
  palette: '2026-11-27',
  invoice: '2026-11-27',
  gradient: '2026-11-27',
  color: '2026-11-27',
  webGradient: '2026-11-27',
  qrUseCase: '2026-11-27',
  legal: '2026-11-27',
};

// ── Tool families: which routes belong to which tool ───────────────────────
export const TOOL_HUBS = {
  qr: { to: '/qr', label: 'QR Code Generator' },
  scanner: { to: '/qr-scanner', label: 'QR Code Scanner' },
  signature: { to: '/signatures', label: 'Email Signature Generator' },
  palette: { to: '/palette', label: 'Color Palette Generator' },
  invoice: { to: '/invoice', label: 'Invoice Generator' },
  gradient: { to: '/gradient', label: 'CSS Gradient Generator' },
  blog: { to: '/blog', label: 'Blog' },
};

/** Which tool family a route belongs to (null for site-level pages). */
export function routeFamily(route) {
  if (route === '/qr-scanner' || route === '/qr-code-reader') return 'scanner';
  if (route === '/qr' || route.startsWith('/qr-code-for/') || route.startsWith('/qr-code-') || route === '/wifi-qr-code-generator' || route === '/bulk-qr-code-generator') return 'qr';
  if (route === '/signatures' || route.includes('email-signature') || route.startsWith('/how-to-add-to-')) return 'signature';
  if (route.startsWith('/color/')) return 'color';
  if (route === '/palette' || route.includes('color-palette') || route === '/color-wheel' || route === '/color-schemes') return 'palette';
  if (route === '/invoice' || route.startsWith('/invoice') || route.includes('invoice')) return 'invoice';
  if (route.startsWith('/gradient/web-gradients/')) return 'webGradient';
  if (route === '/gradient' || route.startsWith('/gradient/')) return 'gradient';
  if (route === '/blog' || route.startsWith('/blog/')) return 'blog';
  if (route === '/about' || route === '/privacy') return 'legal';
  return null;
}

// ── Verified tool facts ────────────────────────────────────────────────────
// `specs`: [label, value] rows. `goodFor` / `notFor`: honest fit guidance.
// `compare`: { caption, columns: [a, b, c], rows: [[feature, a, b], ...] }.
export const TOOL_FACTS = {
  qr: {
    name: 'QR Code Generator',
    featureList: [
      '12 QR content types', 'PNG and SVG export', 'Logo upload (PNG, JPEG, SVG up to 2 MB)',
      '10 shape presets', '11 frame styles', 'Batch generation of up to 50 codes as a ZIP of PNGs',
    ],
    specs: [
      ['QR content types', '12 — Website URL, Wi-Fi, vCard contact, Email, SMS, WhatsApp, Location, Plain text, Phone, App Store link, Bitcoin, Calendar event'],
      ['Export formats', 'PNG and SVG (batch mode: ZIP of PNG files)'],
      ['Code type', 'Static — the data is encoded in the pattern itself, so the code never expires'],
      ['Error correction', 'Level M by default; level H automatically when a logo is added'],
      ['Logo upload', 'PNG, JPEG or SVG, up to 2 MB'],
      ['Design options', '10 shape presets, 6 dot styles, 3 corner-square and 3 corner-dot styles, 11 frame styles, solid or gradient colors'],
      ['Batch generation', 'Up to 50 codes per batch, one entry per line, downloaded as a ZIP'],
      ['Scan analytics', 'Not available (static codes have no tracking redirect)'],
      ['Processing', 'In the browser — QR content is not uploaded to a server'],
      ['Price / account', 'Free, no account, no watermark'],
    ],
    goodFor: [
      'Printed materials whose destination will not change (menus, posters, business cards, packaging)',
      'Sharing Wi-Fi credentials, contact cards (vCard) or calendar events offline',
      'Branded codes with a logo, custom colors and a frame',
      'Generating up to 50 codes at once from a pasted list',
    ],
    notFor: [
      'Campaigns that need scan counts, locations or device analytics — use a dynamic QR service',
      'Codes whose destination you must change after printing — a static code cannot be edited',
      'Generating thousands of codes in one run — the batch limit is 50 per run',
    ],
    compare: {
      caption: 'Static QR codes (TooStamply) vs dynamic QR codes (subscription services)',
      columns: ['Feature', 'Static QR (TooStamply)', 'Dynamic QR (typical SaaS)'],
      rows: [
        ['Edit destination after printing', 'No', 'Yes'],
        ['Scan analytics', 'No', 'Yes'],
        ['Keeps working if a provider shuts down', 'Yes — no redirect server', 'No — depends on the provider\'s redirect'],
        ['Account required', 'No', 'Yes'],
        ['Cost', 'Free', 'Usually a monthly subscription'],
      ],
    },
  },

  bulk: {
    specs: [
      ['Input', 'Paste one URL or text entry per line (copy a column from Excel, Google Sheets or a CSV)'],
      ['Maximum per batch', '50 entries — extra lines are ignored; run another batch for more'],
      ['Output', 'ZIP file of PNG images plus an index.txt mapping file names to data'],
      ['Design', 'All codes in a batch share the current colors, shapes and logo'],
      ['Processing', 'In the browser'],
      ['Price / account', 'Free, no account'],
    ],
  },

  scanner: {
    name: 'QR Code Scanner',
    featureList: ['Scan from camera', 'Scan from an uploaded image', 'Detects URLs, Wi-Fi, contacts, email, SMS, phone and location payloads'],
    specs: [
      ['Input', 'Live camera or an uploaded image file'],
      ['Decoder', 'The browser\'s built-in BarcodeDetector API'],
      ['Supported browsers', 'Chrome, Edge and Chromium-based Android browsers; Firefox and desktop Safari do not provide BarcodeDetector'],
      ['Payloads recognized', 'URL, Wi-Fi, vCard contact, email, SMS, phone, location, plain text'],
      ['Processing', 'In the browser — images and camera frames are not uploaded'],
      ['Price / account', 'Free, no app install, no account'],
    ],
    goodFor: [
      'Checking where a QR code leads before opening it',
      'Decoding a QR code from a screenshot or photo on a desktop computer',
    ],
    notFor: [
      'Firefox or desktop Safari users — the decoder relies on BarcodeDetector, which those browsers do not ship',
      'Barcodes other than QR (EAN, UPC, Code 128) — the scanner only looks for QR codes',
    ],
  },

  signature: {
    name: 'Email Signature Generator',
    featureList: ['14 templates', 'Copy for Gmail', 'Copy for Outlook', 'Copy raw HTML', '10 social networks', 'Logo or headshot image'],
    specs: [
      ['Templates', '14 — Horizon, Pillar, Summit, Studio, Thread, Prism, Badge, Meridian, Beacon, Inline, Axis, Regent, Halo, Duo'],
      ['Output', 'Copy for Gmail (rich text), Copy for Outlook (MSO-compatible HTML), or copy raw HTML'],
      ['Email clients', 'Gmail, Outlook (Windows, Mac, web), Apple Mail'],
      ['Social icons', '10 — LinkedIn, X (Twitter), GitHub, Instagram, YouTube, Facebook, TikTok, Dribbble, Behance, Medium'],
      ['Image', 'Logo or headshot, square, rounded or circle'],
      ['Processing', 'In the browser'],
      ['Price / account', 'Free, no account, no watermark or "made with" link'],
    ],
    goodFor: [
      'Individuals and freelancers who install their own signature in Gmail, Outlook or Apple Mail',
      'Small teams that can each paste the same template with their own details',
    ],
    notFor: [
      'Company-wide signatures pushed centrally to every mailbox — that needs a server-side tool in Google Workspace or Microsoft 365',
      'Rich HTML signatures in the Gmail or Outlook mobile apps — those apps only accept plain-text signatures',
    ],
    compare: {
      caption: 'Ways to create an email signature',
      columns: ['Feature', 'TooStamply generator', 'Hand-written HTML', 'Built-in client editor'],
      rows: [
        ['Outlook-safe table layout', 'Yes, automatic', 'Only if you code it', 'Varies'],
        ['Social icons', '10 networks', 'Manual', 'Limited'],
        ['Same design across Gmail, Outlook and Apple Mail', 'Yes', 'Yes, with testing', 'No — each client differs'],
        ['Time to create', 'About a minute', 'Hours', 'Minutes'],
        ['Cost', 'Free', 'Free', 'Free'],
      ],
    },
  },

  palette: {
    name: 'Color Palette Generator',
    featureList: ['Extract 5, 6, 8 or 10 colors from an image', 'Median-cut color quantization', '11 export formats incl. Tailwind v3/v4', 'WCAG contrast checking'],
    specs: [
      ['Input', 'Upload an image (processed locally in the browser)'],
      ['Colors extracted', '5, 6, 8 or 10'],
      ['Method', 'Median-cut color quantization with 4 modes: Dominant, Vibrant, Muted, All Tones (balanced)'],
      ['Color formats', 'HEX, RGB, HSL'],
      ['Export formats', '11 — Tailwind CSS v3, Tailwind CSS v4, CSS variables, SCSS, Bootstrap, JSON, Swift, Flutter, React Native, PNG swatch image, ZIP of all'],
      ['Accessibility', 'WCAG contrast ratio checks between palette colors'],
      ['Price / account', 'Free, no account'],
    ],
    goodFor: [
      'Pulling brand or theme colors out of a photo, logo or moodboard',
      'Dropping a palette straight into a Tailwind, SCSS, Bootstrap, Swift, Flutter or React Native project',
    ],
    notFor: [
      'Print color matching — the tool works in screen RGB; use Pantone or CMYK proofs for print',
      'Building a full design system with semantic tokens and dark mode variants in one step',
    ],
  },

  invoice: {
    name: 'Invoice Generator',
    featureList: ['12 templates', '51 currencies', '26 invoice languages', 'Two tax lines, discount and shipping', 'PDF export'],
    specs: [
      ['Templates', '12 — Classic, Modern, Minimal, Bold, Professional, Elegant, Startup, Corporate, Creative, Clean, Contrast, Stripe'],
      ['Currencies', '51'],
      ['Invoice languages', '26 (including English, Spanish, French, German, Portuguese, Turkish, Arabic, Chinese, Japanese)'],
      ['Totals', 'Two configurable tax lines, percentage or fixed discount, shipping'],
      ['Branding', 'Logo upload'],
      ['Export', 'PDF, generated in the browser'],
      ['Price / account', 'Free, no account, no watermark'],
    ],
    goodFor: [
      'Freelancers and small businesses sending occasional invoices as PDF',
      'Invoices in a client\'s language or currency',
    ],
    notFor: [
      'Collecting payments online or sending automatic payment reminders',
      'Recurring billing, bookkeeping, or reporting — use accounting software',
      'Mandatory e-invoicing formats (for example Peppol/UBL or national e-invoice systems) — the output is a PDF',
    ],
    compare: {
      caption: 'Invoice generator vs accounting software',
      columns: ['Feature', 'TooStamply invoice generator', 'Accounting software'],
      rows: [
        ['PDF invoice with logo', 'Yes', 'Yes'],
        ['Account required', 'No', 'Yes'],
        ['Online payments and reminders', 'No', 'Usually'],
        ['Recurring invoices and bookkeeping', 'No', 'Yes'],
        ['Cost', 'Free', 'Usually a monthly subscription'],
      ],
    },
  },

  gradient: {
    name: 'CSS Gradient Generator',
    featureList: ['Linear, radial, conic, mesh and animated gradients', '6 interpolation color spaces incl. OKLCH', 'Export to CSS, Tailwind v3/v4, SCSS, SVG, PNG, HTML'],
    specs: [
      ['Gradient types', '5 — linear, radial, conic, mesh, animated'],
      ['Interpolation color spaces', '6 — sRGB, HSL, OKLab, OKLCH (default), LCH, Lab'],
      ['Export formats', '7 — CSS, Tailwind CSS v3, Tailwind CSS v4, SCSS, SVG, PNG, HTML'],
      ['Easing between stops', 'linear, ease-in, ease-out, ease-in-out, custom cubic-bezier'],
      ['Preset collections', '60 starter presets, 70 UI gradients, 50 Web Gradients, 60 CoolHue gradients, 50 gradient buttons'],
      ['Price / account', 'Free, no account'],
    ],
    goodFor: [
      'Hero sections, buttons and card backgrounds in CSS or Tailwind',
      'Smooth gradients without a grey midpoint (OKLCH interpolation)',
    ],
    notFor: [
      'Print artwork in CMYK — CSS gradients are screen colors; export SVG or PNG and convert in a print tool',
    ],
  },
};

/** Routes that get the spec table / fit guidance / comparison for a family. */
export const FACT_ROUTES = {
  qr: ['/qr', '/wifi-qr-code-generator', '/qr-code-business-card'],
  bulk: ['/bulk-qr-code-generator'],
  scanner: ['/qr-scanner', '/qr-code-reader'],
  signature: ['/signatures', '/email-signature-generator', '/free-email-signature'],
  palette: ['/palette', '/color-palette-generator', '/color-palette-from-image', '/tailwind-color-palette-generator'],
  invoice: ['/invoice', '/invoice-generator', '/invoice-template', '/free-invoice-template'],
  gradient: ['/gradient'],
};
