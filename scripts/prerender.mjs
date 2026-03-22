/**
 * Post-build prerender script.
 * Creates route-specific index.html files with correct <title>, <meta>,
 * and <link rel="canonical"> so crawlers get proper SEO signals on first load.
 *
 * Blog post meta is auto-generated from blogPosts data.
 *
 * Usage: node scripts/prerender.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

// ── Static route meta ──
const routeMeta = {
  '/signatures': {
    title: 'Free Email Signature Generator — Gmail, Outlook & Apple Mail (2025) | TooStamply',
    description: 'Create professional email signatures for free. 6 templates, custom colors, social icons. Works with Gmail, Outlook, Apple Mail. No signup, no watermark.',
  },
  '/qr': {
    title: 'Free QR Code Generator with Logo — Custom Colors, Shapes & SVG Export | TooStamply',
    description: 'Create custom QR codes with your logo, brand colors, 10 shape presets, and 12 frame styles. Download as PNG or SVG. Free forever, no signup, no watermark.',
  },
  '/palette': {
    title: 'Color Palette Generator from Image — Free, Export to Tailwind CSS & SCSS | TooStamply',
    description: 'Extract beautiful color palettes from any image. Export to Tailwind CSS, SCSS, CSS Variables, Bootstrap. WCAG contrast checker included. Free, no signup.',
  },
  '/invoice': {
    title: 'Free Invoice Generator — No Signup, Instant PDF Download (2025) | TooStamply',
    description: 'Create professional invoices for free. 12 templates, multi-currency, tax calculator. Download PDF instantly. No account needed, no watermarks.',
  },
  '/gradient': {
    title: 'CSS Gradient Generator — Free Visual Editor with 150+ Presets | TooStamply',
    description: 'Create CSS gradients visually. Linear, radial, conic, mesh, animated. Copy CSS code instantly. 150+ curated presets. Free, no signup.',
  },
  '/how-to-add-to-gmail': {
    title: 'How to Add an Email Signature in Gmail — Step-by-Step Guide (2025) | TooStamply',
    description: 'Add a professional HTML email signature to Gmail in 3 steps. Free signature generator included.',
  },
  '/how-to-add-to-outlook': {
    title: 'How to Create & Add Email Signature in Outlook (2025 Guide) | TooStamply',
    description: 'Step-by-step guide to creating and adding a professional email signature in Outlook.',
  },
  '/how-to-add-to-apple-mail': {
    title: 'How to Add an Email Signature in Apple Mail — macOS Guide (2025) | TooStamply',
    description: 'Add a custom HTML email signature to Apple Mail on Mac. Step-by-step guide.',
  },
  '/color-palette-from-image': {
    title: 'How to Extract a Color Palette from Any Image — Free Tool & Guide | TooStamply',
    description: 'Extract colors from photos, logos, and artwork. Export to Tailwind CSS, SCSS, Bootstrap. Free tool included.',
  },
  '/tailwind-color-palette-generator': {
    title: 'Tailwind CSS Color Palette Generator — Custom Colors from Image (Free) | TooStamply',
    description: 'Generate custom Tailwind CSS color palettes from images. Free Tailwind color generator.',
  },
  '/invoice/guide-freelancer': {
    title: 'Best Invoice Generator for Freelancers — Free Templates & PDF | TooStamply',
    description: 'Create freelance invoices in 60 seconds. Professional templates, automatic calculations, instant PDF.',
  },
  '/invoice/guide-small-business': {
    title: 'Invoice Template Generator for Small Business — Free PDF | TooStamply',
    description: 'Professional invoice templates for small businesses. Free generator with tax calculator.',
  },
  '/gradient/guide-oklch': {
    title: 'OKLCH Color Space for CSS Gradients — Guide & Generator | TooStamply',
    description: 'Learn how OKLCH produces smoother CSS gradients. Free generator with OKLCH support.',
  },
  '/gradient/guide-mesh': {
    title: 'CSS Mesh Gradient Generator — Free Tool & Guide | TooStamply',
    description: 'Create beautiful mesh gradients with CSS. Multi-point color blends for modern UI design.',
  },
  '/gradient/guide-animated': {
    title: 'Animated CSS Gradient Background — Generator & Code Examples | TooStamply',
    description: 'Create animated CSS gradient backgrounds. Moving gradients with pure CSS keyframes.',
  },
  '/blog': {
    title: 'Blog — Free Tool Guides & Tutorials | TooStamply',
    description: 'Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients.',
  },
};

// ── Blog post meta (read from built JS is not possible, so define slug→meta map here) ──
const blogMeta = {
  'free-qr-code-generator-with-logo': {
    title: 'Free QR Code Generator with Logo — No Signup, No Watermark (2025) | TooStamply',
    description: 'Create custom QR codes with your logo for free. No signup, no watermark, no expiry. Download as PNG or SVG.',
  },
  'best-qr-code-generator-no-signup': {
    title: 'Best Free QR Code Generator Without Signup in 2025 — Actually Free | TooStamply',
    description: 'Looking for a QR code generator that is actually free? No account, no email, no limits.',
  },
  'how-to-create-custom-qr-code': {
    title: 'How to Create a Custom QR Code — Colors, Logo, Shapes & Frames (Free) | TooStamply',
    description: 'Step-by-step guide to creating custom QR codes with branded colors, your logo, and decorative frames.',
  },
  'qr-code-for-business-card-free': {
    title: 'QR Code for Business Card — Free Generator with vCard Support | TooStamply',
    description: 'Create a QR code for your business card that saves contact info directly to the phone.',
  },
  'bulk-qr-code-generator-free': {
    title: 'Bulk QR Code Generator — Create Multiple QR Codes at Once (Free) | TooStamply',
    description: 'Generate hundreds of QR codes at once with the free bulk QR code generator.',
  },
  'free-email-signature-generator-gmail-outlook': {
    title: 'Free Email Signature Generator for Gmail & Outlook — No Signup (2025) | TooStamply',
    description: 'Create professional email signatures for Gmail, Outlook, and Apple Mail. 6 templates, free forever.',
  },
  'professional-email-signature-examples': {
    title: '30+ Professional Email Signature Examples & Templates (2025) | TooStamply',
    description: 'Browse professional email signature examples for business, students, freelancers, and executives.',
  },
  'how-to-create-email-signature-outlook': {
    title: 'How to Create & Add an Email Signature in Outlook (2025 Guide) | TooStamply',
    description: 'Step-by-step guide to creating a professional email signature in Outlook.',
  },
  'email-signature-design-best-practices': {
    title: 'Email Signature Design — Best Practices, Sizes, and Templates (2025) | TooStamply',
    description: 'Learn email signature design best practices: optimal dimensions, font sizes, mobile compatibility.',
  },
  'html-email-signature-template-free': {
    title: 'HTML Email Signature Template — Free Download & Generator (2025) | TooStamply',
    description: 'Get free HTML email signature templates that work in Gmail, Outlook, and Apple Mail.',
  },
  'color-palette-generator-from-image-free': {
    title: 'Color Palette Generator from Image — Free Online Tool (2025) | TooStamply',
    description: 'Upload any image and extract a beautiful color palette. Export to Tailwind CSS, SCSS, CSS variables.',
  },
  'tailwind-css-color-palette-generator': {
    title: 'Tailwind CSS Color Palette Generator — Custom Colors from Image (Free) | TooStamply',
    description: 'Generate custom Tailwind CSS color palettes from images with full shade scales.',
  },
  'extract-colors-from-image-free-tool': {
    title: 'Extract Colors from Image — Free Online Color Picker Tool | TooStamply',
    description: 'Free tool to extract colors from any image. Get HEX, RGB, HSL values. Export to CSS, Tailwind, SCSS.',
  },
  'best-color-palette-tools-for-designers': {
    title: 'Best Color Palette Tools for Designers in 2025 — Free & Online | TooStamply',
    description: 'Compare the best free color palette generators for designers.',
  },
  'free-invoice-generator-no-signup': {
    title: 'Free Invoice Generator — No Signup, Instant PDF Download (2025) | TooStamply',
    description: 'Create professional invoices for free. No account needed, no watermarks. 12 templates.',
  },
  'best-invoice-generator-for-freelancers': {
    title: 'Best Invoice Generator for Freelancers — Free Templates & PDF Export | TooStamply',
    description: 'Create freelance invoices in 60 seconds. Professional templates, instant PDF.',
  },
  'online-invoice-maker-free-pdf': {
    title: 'Online Invoice Maker — Free PDF Generator, No Account Needed | TooStamply',
    description: 'Make professional invoices online and download as PDF. Free invoice maker with templates.',
  },
  'invoice-template-generator-small-business': {
    title: 'Invoice Template Generator for Small Business — Free PDF Download | TooStamply',
    description: 'Professional invoice templates for small businesses. Free generator with tax calculator.',
  },
  'css-gradient-generator-free': {
    title: 'CSS Gradient Generator — Free Visual Editor with 150+ Presets (2025) | TooStamply',
    description: 'Create CSS gradients with a visual editor. Linear, radial, conic, mesh, animated.',
  },
  'tailwind-css-gradient-generator': {
    title: 'Tailwind CSS Gradient Generator — Visual Editor & Class Generator | TooStamply',
    description: 'Create Tailwind CSS gradients visually. Generate gradient classes for backgrounds and text.',
  },
  'animated-css-gradient-background': {
    title: 'Animated CSS Gradient Background — Generator & Code Examples (2025) | TooStamply',
    description: 'Create animated CSS gradient backgrounds for your website. Moving gradients with pure CSS.',
  },
  'css-gradient-border-text-effects': {
    title: 'CSS Gradient Border & Text Effects — Code Generator & Examples | TooStamply',
    description: 'Create CSS gradient borders, gradient text, and gradient shadow effects.',
  },
};

// ── Build route list ──
const staticRoutes = [
  '/signatures', '/qr', '/palette', '/invoice', '/gradient',
  '/how-to-add-to-gmail', '/how-to-add-to-outlook', '/how-to-add-to-apple-mail',
  '/color-palette-from-image', '/tailwind-color-palette-generator',
  '/invoice/guide-freelancer', '/invoice/guide-small-business',
  '/gradient/guide-oklch', '/gradient/guide-mesh', '/gradient/guide-animated',
  '/gradient/ui-gradients', '/gradient/grabient', '/gradient/web-gradients',
  '/gradient/coolhue', '/gradient/buttons',
  '/blog',
];

const blogRoutes = Object.keys(blogMeta).map((slug) => `/blog/${slug}`);
const allRoutes = [...staticRoutes, ...blogRoutes];

// ── Generate ──
function injectMeta(html, meta, route) {
  let out = html;
  if (meta) {
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`);
    out = out.replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${meta.description}"`
    );
  }
  // Always set correct canonical
  out = out.replace(
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="https://www.toostamply.com${route}"`
  );
  return out;
}

let created = 0;

for (const route of allRoutes) {
  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });

  // Find meta from static routes or blog
  const slug = route.startsWith('/blog/') ? route.replace('/blog/', '') : null;
  const meta = routeMeta[route] || (slug && blogMeta[slug]) || null;

  const html = injectMeta(indexHtml, meta, route);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  created++;
}

// Also create a 404.html for hosting platforms (Netlify, Vercel, Cloudflare Pages)
const notFoundHtml = injectMeta(indexHtml, {
  title: 'Page Not Found | TooStamply',
  description: 'The page you are looking for does not exist. Browse our free tools for developers and designers.',
}, '/404');
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);

console.log(`✓ Prerendered ${created} routes + 404.html into dist/`);
