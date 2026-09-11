/**
 * Post-build prerender script.
 * Creates route-specific index.html files with correct <title>, <meta>,
 * <link rel="canonical">, Open Graph, Twitter Card, and JSON-LD structured data
 * so crawlers get proper SEO signals on first load.
 *
 * Blog post meta is auto-generated from blogPosts data.
 *
 * Usage: node scripts/prerender.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderBlogPostBody } from './renderMarkdown.mjs';
import { guideBodies, toolBodies, paletteBody, galleryBody, blogListBody } from './staticBodies.mjs';
import { paletteSwatches } from './paletteSwatches.mjs';
import { qrUseCaseBody, colorBody, popularColorsBlock, webGradientBody } from './staticBodies.mjs';
import { blogPosts } from '../src/lib/blogPosts.ts';
import { seoData } from '../src/lib/seoData.ts';
import { qrUseCases } from '../src/lib/qrUseCases.ts';
import { namedColors } from '../src/lib/namedColors.ts';
import { webGradients } from '../src/lib/gradientPresets.ts';

// Same slugify as WebGradientsPage — keep in sync.
const gradientSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const TODAY = new Date().toISOString().split('T')[0];

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
let indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

// Inject font preload for the latin Geist woff2 to eliminate CLS
const assetsDir = path.join(distDir, 'assets');
const geistLatinFont = fs.readdirSync(assetsDir).find(f => f.startsWith('geist-latin-wght-normal') && f.endsWith('.woff2'));
if (geistLatinFont) {
  indexHtml = indexHtml.replace(
    '</head>',
    `    <link rel="preload" href="/assets/${geistLatinFont}" as="font" type="font/woff2" crossorigin />\n  </head>`
  );
}

// ── Make the main stylesheet non-render-blocking on mobile. ──
// Every prerendered page styles its crawler-visible body with inline styles
// (no Tailwind classes), so the ~120 KB Tailwind stylesheet is only needed
// once React hydrates. Loading it via the media="print" → onload swap lets the
// prerendered content paint immediately (faster FCP/LCP) while the CSS streams
// in the background. A preload warms the connection; <noscript> is the fallback.
{
  const cssMatch = indexHtml.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssMatch) {
    const href = cssMatch[1];
    const asyncCss =
      `<link rel="preload" href="${href}" as="style" crossorigin />` +
      `<link rel="stylesheet" href="${href}" crossorigin media="print" onload="this.media='all'" />` +
      `<noscript><link rel="stylesheet" href="${href}" crossorigin /></noscript>`;
    indexHtml = indexHtml.replace(cssMatch[0], asyncCss);
  }
}


const BASE = 'https://www.toostamply.com';

// ── Static route meta ──
const routeMeta = {
  '/signatures': {
    title: 'Free Email Signature Generator — Gmail, Outlook & Apple Mail | TooStamply',
    description: 'Free email signature generator for Gmail, Outlook & Apple Mail. 6 professional templates, custom colors, social media icons. No signup, no watermark. Create your HTML email signature in 60 seconds.',
    ogTitle: 'Free Email Signature Generator — Gmail, Outlook & Apple Mail | TooStamply',
    ogDescription: 'Create professional email signatures for Gmail, Outlook & Apple Mail. 6 free templates, custom colors, social icons. No signup, no watermark.',
    type: 'WebApplication',
  },
  '/email-signature-generator': {
    title: 'Free Email Signature Generator — Gmail, Outlook & Apple Mail (No Signup)',
    description: 'Create a professional HTML email signature in 60 seconds. 6 templates, custom colors, social links, photo. Works with Gmail, Outlook, and Apple Mail. Free forever — no signup, no watermark.',
    ogTitle: 'Free Email Signature Generator — Gmail, Outlook, Apple Mail | TooStamply',
    ogDescription: 'Professional HTML email signatures in 60 seconds. 6 templates, social links, photo. Gmail & Outlook. Free, no signup.',
    type: 'WebApplication',
  },
  '/free-email-signature': {
    title: 'Free Email Signature — Create & Download Instantly | TooStamply',
    description: 'Create a free email signature with no limits, no watermark, and no signup. Professional HTML templates for Gmail, Outlook, and Apple Mail. Custom colors, fonts, and social media icons. 100% free forever.',
    ogTitle: 'Free Email Signature — No Watermark, No Signup | TooStamply',
    ogDescription: 'Free email signatures for Gmail, Outlook, and Apple Mail. No watermark, no signup, no limits.',
    type: 'WebApplication',
  },
  '/professional-email-signature-examples': {
    title: '30+ Professional Email Signature Examples — Copy & Paste (2026)',
    description: 'Copy-ready professional email signature examples for business, students, teachers, and freelancers. HTML templates for Gmail and Outlook. See real examples with formatting tips. Free generator included.',
    ogTitle: '30+ Professional Email Signature Examples — Copy & Paste | TooStamply',
    ogDescription: 'Real professional email signature examples for business, students, teachers, freelancers. Copy HTML directly to Gmail & Outlook.',
    type: 'Article',
  },
  '/qr': {
    title: 'Free QR Code Generator with Logo — No Signup, Never Expires (2026)',
    description: 'Create custom QR codes for free. Add your logo, choose colors, pick shapes & frames. QR codes for URL, WiFi, vCard, WhatsApp, business cards, menus. Download PNG or SVG. No signup, no watermark, never expires.',
    ogTitle: 'Free QR Code Generator — Logo, Colors & Shapes | TooStamply',
    ogDescription: 'Custom QR codes with logo, colors, shapes & frames. URL, WiFi, vCard, WhatsApp. PNG & SVG. Free, no signup, never expires.',
    type: 'WebApplication',
  },
  '/qr-code-business-card': {
    title: 'QR Code for Business Card — Free Generator, Scan to Save Contact (2026)',
    description: 'Create a business card QR code that saves your contact info directly to any phone. Free vCard QR generator — custom colors, logo, shapes. No signup. Works on iPhone and Android.',
    ogTitle: 'Free QR Code Business Card Generator — Scan to Save Contact | TooStamply',
    ogDescription: 'Business card QR code that saves contact info directly to phone. Custom design, free, no signup. iPhone & Android.',
    type: 'WebApplication',
  },
  '/qr-code-reader': {
    title: 'QR Code Reader — Scan & Decode QR Codes Online (Free) | TooStamply',
    description: 'Read and decode any QR code online for free. Upload an image or use your camera to scan QR codes instantly. No app download required.',
    ogTitle: 'Free Online QR Code Reader & Decoder | TooStamply',
    ogDescription: 'Decode any QR code instantly. Upload image or use camera. Free online QR reader — no app needed.',
    type: 'WebApplication',
  },
  '/qr-scanner': {
    title: 'QR Code Scanner — Scan QR Codes Online Free | TooStamply',
    description: 'Scan QR codes online using your camera or by uploading an image. Free QR scanner that works on any device — no app download needed.',
    ogTitle: 'Free Online QR Code Scanner | TooStamply',
    ogDescription: 'Scan QR codes with your camera or from an image. Works on any device, no app needed. Free.',
    type: 'WebApplication',
  },
  '/bulk-qr-code-generator': {
    title: 'Bulk QR Code Generator — Create Hundreds of QR Codes at Once (Free) | TooStamply',
    description: 'Generate hundreds of QR codes in one go with the free bulk QR code generator. Upload a CSV, customize design, and download as ZIP. No signup required.',
    ogTitle: 'Free Bulk QR Code Generator — CSV to QR Codes | TooStamply',
    ogDescription: 'Upload a CSV and generate hundreds of custom QR codes at once. Download as ZIP. Free, no signup.',
    type: 'WebApplication',
  },
  '/palette': {
    title: 'Color Palette Generator from Image — Free, Export to Tailwind CSS & SCSS | TooStamply',
    description: 'Free color palette generator from image. Upload any photo and extract beautiful color palettes instantly. Export to Tailwind CSS, SCSS, CSS Variables, Bootstrap. WCAG contrast checker. No signup, no watermark.',
    ogTitle: 'Color Palette Generator from Image — Free & Developer-Ready | TooStamply',
    ogDescription: 'Upload any image, extract a beautiful color palette, export to Tailwind CSS, SCSS, CSS Variables. Free, no signup.',
    type: 'WebApplication',
  },
  '/color-palette-generator': {
    title: 'Color Palette Generator — Free Online Palette Maker | TooStamply',
    description: 'Free color palette generator. Create beautiful color palettes from images, extract dominant colors, and export to Tailwind CSS, SCSS, CSS Variables, Bootstrap. WCAG contrast checker. No signup required.',
    ogTitle: 'Color Palette Generator — Free Online Palette Maker | TooStamply',
    ogDescription: 'Create beautiful color palettes from images. Export to Tailwind CSS, SCSS, Bootstrap. Free, no signup.',
    type: 'WebApplication',
  },
  '/soft-autumn-color-palette': {
    title: 'Soft Autumn Color Palette — Colors, HEX Codes & Season Guide | TooStamply',
    description: 'Explore the soft autumn color palette: warm, muted earth tones including terracotta, sage green, dusty rose, and warm beige. Get HEX codes for all soft autumn colors.',
    ogTitle: 'Soft Autumn Color Palette — HEX Codes & Color Guide | TooStamply',
    ogDescription: 'Warm muted earth tones for soft autumn season. Terracotta, sage, dusty rose, warm beige. All HEX codes.',
    type: 'Article',
  },
  '/deep-autumn-color-palette': {
    title: 'Deep Autumn Color Palette — Rich Earthy Colors & HEX Codes | TooStamply',
    description: 'Deep autumn color palette: rich, warm, earthy tones including burnt sienna, olive green, chocolate brown, and deep teal. HEX codes for all deep autumn colors.',
    ogTitle: 'Deep Autumn Color Palette — Earthy Rich Colors & HEX Codes | TooStamply',
    ogDescription: 'Rich earthy tones for deep autumn: burnt sienna, olive, chocolate brown, deep teal. All HEX codes.',
    type: 'Article',
  },
  '/soft-summer-color-palette': {
    title: 'Soft Summer Color Palette — HEX Codes, Fashion & Wedding Colors (2026) | TooStamply',
    description: 'Soft summer color palette with HEX codes: cool muted lavender #B8A9C9, dusty blue #9FB8B8, blush pink #D4A5B5, sage gray #B5C4C1. What colors go with soft summer, fashion guide, wedding palette, and interior design.',
    ogTitle: 'Soft Summer Color Palette — HEX Codes & What Colors to Wear (2026) | TooStamply',
    ogDescription: 'Cool muted soft summer colors with HEX codes. Fashion guide, wedding palette, makeup tips. Free generator.',
    type: 'Article',
  },
  '/deep-winter-color-palette': {
    title: 'Deep Winter Color Palette — Bold Cool Colors & HEX Codes | TooStamply',
    description: 'Deep winter color palette: bold, cool, high-contrast colors including true red, deep navy, emerald green, royal purple, and icy white. HEX codes for all deep winter season colors.',
    ogTitle: 'Deep Winter Color Palette — Bold Cool Colors & HEX Codes | TooStamply',
    ogDescription: 'High-contrast cool colors for deep winter: true red, navy, emerald, royal purple. All HEX codes.',
    type: 'Article',
  },
  '/pastel-color-palette': {
    title: 'Pastel Color Palette — Soft Colors, HEX Codes & Ideas | TooStamply',
    description: 'Browse beautiful pastel color palettes. Soft pastels in pink, blue, green, yellow, lavender, and mint. HEX codes, color combinations, and a free pastel palette generator.',
    ogTitle: 'Pastel Color Palette — Soft Colors & HEX Codes | TooStamply',
    ogDescription: 'Beautiful pastel color palettes in pink, blue, green, lavender, and mint. HEX codes and free generator.',
    type: 'Article',
  },
  '/blue-color-palette': {
    title: 'Blue Color Palette — Shades of Blue, HEX Codes & Color Schemes | TooStamply',
    description: 'Explore blue color palettes: navy, royal blue, sky blue, baby blue, cobalt, teal, and more. HEX codes for every shade of blue. Free blue palette generator.',
    ogTitle: 'Blue Color Palette — All Shades & HEX Codes | TooStamply',
    ogDescription: 'Navy, sky blue, cobalt, teal, baby blue and more. All blue shades with HEX codes. Free generator.',
    type: 'Article',
  },
  '/green-color-palette': {
    title: 'Green Color Palette — Shades of Green, HEX Codes & Color Schemes | TooStamply',
    description: 'Explore green color palettes: sage green, forest green, emerald, olive, mint, and more. HEX codes for every shade of green. Free green palette generator.',
    ogTitle: 'Green Color Palette — All Shades & HEX Codes | TooStamply',
    ogDescription: 'Sage, forest, emerald, olive, mint and more. All green shades with HEX codes. Free generator.',
    type: 'Article',
  },
  '/spring-color-palette': {
    title: 'Spring Color Palette — Fresh Colors, HEX Codes & Color Schemes | TooStamply',
    description: 'Explore the spring color palette: cherry blossom pink, fresh mint, sky blue, daffodil yellow, and lavender. HEX codes for all spring season colors. Free palette generator.',
    ogTitle: 'Spring Color Palette — Fresh Colors & HEX Codes | TooStamply',
    ogDescription: 'Cherry blossom, mint, sky blue, daffodil yellow and lavender. All spring colors with HEX codes.',
    type: 'Article',
  },
  '/summer-color-palette': {
    title: 'Summer Color Palette — Vibrant Colors, HEX Codes & Color Schemes | TooStamply',
    description: 'Explore the summer color palette: ocean blue, coral, turquoise, sunshine yellow, and watermelon pink. HEX codes for all summer season colors. Free palette generator.',
    ogTitle: 'Summer Color Palette — Vibrant Colors & HEX Codes | TooStamply',
    ogDescription: 'Ocean blue, coral, turquoise, sunshine yellow and watermelon pink. All summer colors with HEX codes.',
    type: 'Article',
  },
  '/autumn-color-palette': {
    title: 'Autumn Color Palette — Fall Colors, HEX Codes & Color Schemes | TooStamply',
    description: 'Explore the autumn color palette: rust orange, golden yellow, forest green, burgundy, and pumpkin. HEX codes for all fall season colors. Free palette generator.',
    ogTitle: 'Autumn Color Palette — Fall Colors & HEX Codes | TooStamply',
    ogDescription: 'Rust orange, golden yellow, forest green, burgundy and pumpkin. All autumn fall colors with HEX codes.',
    type: 'Article',
  },
  '/winter-color-palette': {
    title: 'Winter Color Palette — Cool Colors, HEX Codes & True Winter Guide | TooStamply',
    description: 'Explore the winter color palette: icy blue, snow white, deep navy, silver, and crimson red. Includes true winter color analysis guide. HEX codes for all winter season colors.',
    ogTitle: 'Winter Color Palette — Cool Colors & HEX Codes | TooStamply',
    ogDescription: 'Icy blue, snow white, deep navy, silver and crimson. All winter colors with HEX codes. True winter guide.',
    type: 'Article',
  },
  '/warm-autumn-color-palette': {
    title: 'Warm Autumn Color Palette — Colors, HEX Codes & Season Guide | TooStamply',
    description: 'Warm autumn color palette: terracotta, burnt orange, golden brown, caramel, and copper. The warmest autumn season tones. HEX codes and personal color analysis guide.',
    ogTitle: 'Warm Autumn Color Palette — HEX Codes & Color Guide | TooStamply',
    ogDescription: 'Terracotta, burnt orange, golden brown, caramel and copper. All warm autumn colors with HEX codes.',
    type: 'Article',
  },
  '/pink-color-palette': {
    title: 'Pink Color Palette — 50+ Shades with HEX Codes (Hot Pink, Blush, Rose Gold)',
    description: 'Every shade of pink with HEX codes: hot pink #FF69B4, blush #FFADB0, baby pink, dusty rose, magenta, rose gold. Copy any pink color code instantly. Free interactive palette tool.',
    ogTitle: 'Pink Color Palette — 50+ Shades with HEX Codes | TooStamply',
    ogDescription: 'Hot pink #FF69B4, blush, baby pink, dusty rose, magenta, rose gold — copy any pink HEX code instantly.',
    type: 'Article',
  },
  '/color-wheel': {
    title: 'Color Wheel — Complementary, Analogous & Triadic Color Schemes | TooStamply',
    description: 'Interactive color wheel guide: complementary colors, opposite colors on the color wheel, analogous, triadic, and monochromatic schemes. Find HEX codes for any color combination. Free color selector.',
    ogTitle: 'Color Wheel — Complementary Colors & Color Schemes | TooStamply',
    ogDescription: 'Complementary, analogous, triadic color schemes explained. Find opposite colors on the color wheel with HEX codes.',
    type: 'WebApplication',
  },
  '/color-schemes': {
    title: 'Color Schemes — Complementary, Analogous, Monochromatic & More | TooStamply',
    description: 'Complete guide to color schemes: complementary, analogous, triadic, split-complementary, tetradic, and monochromatic. 8 ready-made color combinations with HEX codes. Free color scheme generator.',
    ogTitle: 'Color Schemes Guide — All Types & Color Combinations | TooStamply',
    ogDescription: 'Complementary, analogous, monochromatic, triadic color schemes explained. 8 ready-made palettes with HEX codes.',
    type: 'WebApplication',
  },
  '/invoice': {
    title: 'Free Invoice Generator — Create & Download PDF Invoices Online | TooStamply',
    description: 'Free invoice generator — create professional PDF invoices in minutes. Add your logo, multi-currency support, tax calculator, 12 templates. No signup, no watermark, no invoice limits.',
    ogTitle: 'Free Invoice Generator — No Signup, No Watermark | TooStamply',
    ogDescription: 'Create professional PDF invoices in minutes. 12 templates, multi-currency, tax calculator. Free forever, no signup.',
    type: 'WebApplication',
  },
  '/invoice-generator': {
    title: 'Free Invoice Generator — Create PDF Invoices Online Instantly | TooStamply',
    description: 'Free invoice generator — create professional PDF invoices online in under 60 seconds. 12 templates, 50+ currencies, tax calculator, logo upload. No signup, no watermark, unlimited invoices.',
    ogTitle: 'Free Invoice Generator — No Signup, No Watermark | TooStamply',
    ogDescription: 'Create professional PDF invoices online instantly. 12 templates, 50+ currencies, tax calculator. Free forever — no signup.',
    type: 'WebApplication',
  },
  '/invoice-template': {
    title: 'Free Invoice Templates — 12 Professional Designs, Instant PDF Download | TooStamply',
    description: 'Free professional invoice templates — 12 designs including minimal, modern, classic, and bold. Add your logo, brand color, and multi-currency support. Download as PDF instantly. No signup.',
    ogTitle: 'Free Invoice Templates — 12 Professional Designs | TooStamply',
    ogDescription: '12 free professional invoice templates. Add logo, brand color, multi-currency. Download PDF instantly — no signup.',
    type: 'WebApplication',
  },
  '/free-invoice-template': {
    title: 'Free Invoice Template — Download PDF Instantly, No Signup | TooStamply',
    description: 'Free invoice template — download a professional PDF invoice in seconds. No signup, no watermark, no credit card. 12 templates for freelancers, small businesses, and contractors. Free forever.',
    ogTitle: 'Free Invoice Template — Download PDF Instantly | TooStamply',
    ogDescription: 'Free invoice template — download a professional PDF instantly. No signup, no watermark. 12 templates for freelancers and small businesses.',
    type: 'WebApplication',
  },
  '/how-to-make-an-invoice': {
    title: 'How to Make an Invoice — Step-by-Step Guide (Free Template) | TooStamply',
    description: 'Learn how to make a professional invoice step by step. What to include, how to number invoices, payment terms, tax lines, and how to get paid faster. Free invoice template included.',
    ogTitle: 'How to Make an Invoice — Step-by-Step Guide | TooStamply',
    ogDescription: 'Learn how to make a professional invoice step by step. Free invoice template included — no signup, no watermark.',
    type: 'Article',
  },
  '/gradient': {
    title: 'CSS Gradient Generator — Free Visual Editor with 150+ Presets | TooStamply',
    description: 'Create CSS gradients visually. Linear, radial, conic, mesh, animated. Copy CSS code instantly. 150+ curated presets. Free, no signup.',
    ogTitle: 'CSS Gradient Generator — Free Visual Editor | TooStamply',
    ogDescription: 'Create CSS gradients visually. 150+ curated presets. Free, no signup.',
    type: 'WebApplication',
  },
  '/how-to-add-to-gmail': {
    title: 'How to Add a Signature to Gmail (2026) — Free Step-by-Step Guide | TooStamply',
    description: 'Learn how to add a signature to Gmail in under 2 minutes. Step-by-step guide with screenshots. Create a free professional Gmail signature — no signup needed.',
    ogTitle: 'How to Add a Signature to Gmail — Free Guide (2026) | TooStamply',
    ogDescription: 'Step-by-step guide to adding a signature in Gmail. Free HTML signature generator included. Works on desktop and mobile.',
    type: 'Article',
  },
  '/how-to-add-to-outlook': {
    title: 'How to Add Email Signature in Outlook — Desktop, Web & Mobile (2026)',
    description: 'Step-by-step guide to creating an email signature in Outlook. Works for Outlook desktop (Windows/Mac), Outlook web app, and Outlook mobile. Screenshots included. Free signature generator.',
    ogTitle: 'How to Create Email Signature in Outlook — All Versions (2026) | TooStamply',
    ogDescription: 'Add a signature to Outlook desktop, web, and mobile. Screenshots + free generator. Works with Outlook 365, 2019, 2016.',
    type: 'Article',
  },
  '/how-to-add-to-apple-mail': {
    title: 'How to Add an Email Signature in Apple Mail — macOS Guide (2026) | TooStamply',
    description: 'Add a custom HTML email signature to Apple Mail on Mac. Step-by-step guide with file path instructions, locking tips, and troubleshooting. Free signature generator included.',
    ogTitle: 'How to Add an Email Signature in Apple Mail (2026 Guide) | TooStamply',
    ogDescription: 'Install a custom HTML signature in Apple Mail on macOS. File-based method with locking instructions.',
    type: 'Article',
  },
  '/color-palette-from-image': {
    title: 'Extract Color Palette from Image — Free Online Tool | TooStamply',
    description: 'Extract colors from any image, photo, logo, or artwork instantly. Get HEX, RGB, HSL values. Export to Tailwind CSS, SCSS, Bootstrap, Flutter, React Native. Free color palette extractor.',
    ogTitle: 'Extract Color Palette from Image — Free Tool | TooStamply',
    ogDescription: 'Upload any image and extract a beautiful color palette. Get HEX, RGB, HSL. Export to Tailwind CSS, SCSS, Bootstrap.',
    type: 'Article',
  },
  '/tailwind-color-palette-generator': {
    title: 'Tailwind CSS Color Palette Generator — Custom Colors from Image (Free) | TooStamply',
    description: 'Generate custom Tailwind CSS color palettes from images. Get tailwind.config.js and Tailwind v4 @theme output with full shade scales (50–900). Free Tailwind color palette generator.',
    ogTitle: 'Tailwind CSS Color Palette Generator — Free, Shade Scales | TooStamply',
    ogDescription: 'Generate Tailwind CSS color palettes from images. Full 50–900 shade scales. Free.',
    type: 'Article',
  },
  '/invoice/guide-freelancer': {
    title: 'How to Invoice as a Freelancer — Free Invoice Template & Guide | TooStamply',
    description: 'Complete freelancer invoice guide: what to include, payment terms, late fees, and how to follow up. Create your free invoice in seconds — no signup, no watermark.',
    ogTitle: 'How to Invoice as a Freelancer — Free Template & Guide | TooStamply',
    ogDescription: 'Complete freelancer invoice guide: payment terms, late fees, follow-up strategy. Free invoice generator — no signup.',
    type: 'Article',
  },
  '/invoice/guide-small-business': {
    title: 'Free Invoice Generator for Small Business — VAT, Multi-Currency & Custom Branding (2026) | TooStamply',
    description: 'Create unlimited professional invoices for your small business free. 50+ currencies, VAT & two-line tax support, logo upload, 12 templates. No signup, no watermark, no invoice limit — forever free.',
    ogTitle: 'Free Invoice Generator for Small Business (2026) — VAT, Multi-Currency | TooStamply',
    ogDescription: 'Unlimited small business invoices with VAT, 50+ currencies, and custom branding. Free forever — no signup, no watermark.',
    type: 'Article',
  },
  '/gradient/guide-oklch': {
    title: 'OKLCH Color Space for CSS Gradients — Guide & Generator | TooStamply',
    description: 'Learn how OKLCH produces smoother CSS gradients. Free generator with OKLCH support.',
    type: 'Article',
  },
  '/gradient/guide-mesh': {
    title: 'CSS Mesh Gradient Generator — Free Tool & Guide | TooStamply',
    description: 'Create beautiful mesh gradients with CSS. Multi-point color blends for modern UI design.',
    type: 'Article',
  },
  '/gradient/guide-animated': {
    title: 'Animated CSS Gradient Background — Generator & Code Examples | TooStamply',
    description: 'Create animated CSS gradient backgrounds. Moving gradients with pure CSS keyframes.',
    type: 'Article',
  },
  '/gradient/ui-gradients': {
    title: 'UI Gradients — Beautiful Color Gradients for Design | TooStamply',
    description: 'Browse hundreds of beautiful UI gradients. Copy CSS code instantly. Free, no signup required.',
    type: 'WebApplication',
  },
  '/gradient/grabient': {
    title: 'Grabient — Free CSS Gradient Generator & Collection | TooStamply',
    description: 'Browse and customize beautiful CSS gradients. Copy code instantly.',
    type: 'WebApplication',
  },
  '/gradient/web-gradients': {
    title: 'Web Gradients — 180 Free Linear Gradients for Web Design | TooStamply',
    description: '180 curated linear gradients for web design. Copy CSS code in one click.',
    type: 'WebApplication',
  },
  '/gradient/coolhue': {
    title: 'CoolHue — Curated Gradient Color Palettes | TooStamply',
    description: 'Browse curated gradient color palettes. Copy CSS code instantly.',
    type: 'WebApplication',
  },
  '/gradient/buttons': {
    title: 'CSS Gradient Buttons — Ready-to-Use Button Styles | TooStamply',
    description: 'Beautiful CSS gradient buttons with hover effects. Copy code instantly.',
    type: 'WebApplication',
  },
  '/blog': {
    title: 'Blog — Free Tool Guides & Tutorials | TooStamply',
    description: 'Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients.',
    type: 'Blog',
  },
  '/wifi-qr-code-generator': {
    title: 'WiFi QR Code Generator — Free, Instant, No App Needed (2026)',
    description: 'Create a WiFi QR code in 10 seconds. Guests scan to connect automatically — no typing the password. Works for restaurants, hotels, Airbnb, offices. Free, no signup, no app required.',
    ogTitle: 'Free WiFi QR Code Generator — Guests Scan to Connect Instantly | TooStamply',
    ogDescription: 'Create a WiFi QR code in 10 seconds. Scan to connect — no password typing. Perfect for restaurants, Airbnbs, offices. Free.',
    type: 'WebApplication',
  },
  '/about': {
    title: 'About TooStamply — Free Online Tools for Developers & Designers',
    description: 'TooStamply is a suite of free browser-based tools — QR code generator, email signature maker, color palette extractor, invoice generator, and CSS gradient editor. Built to be free, private, and fast.',
    type: 'WebPage',
  },
  '/privacy': {
    title: 'Privacy Policy | TooStamply',
    description: 'TooStamply privacy policy. All tools run entirely in your browser — no personal data is collected or uploaded to our servers.',
    type: 'WebPage',
  },
};

// ── Blog post meta ──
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
    title: 'How to Create a Custom QR Code — Logo, Colors, Shapes & Frames (2026)',
    description: 'Step-by-step: create custom QR codes with logo, branded colors, dot shapes, and decorative frames. No signup, no watermark. Download PNG or SVG. Works for URL, WiFi, vCard.',
    datePublished: '2026-01-15T00:00:00+00:00',
  },
  'qr-code-for-business-card-free': {
    title: 'QR Code for Business Card — Free Generator with vCard Support | TooStamply',
    description: 'Create a QR code for your business card that saves contact info directly to the phone.',
  },
  'bulk-qr-code-generator-free': {
    title: 'Bulk QR Code Generator — Create Multiple QR Codes at Once (Free) | TooStamply',
    description: 'Generate hundreds of QR codes at once with the free bulk QR code generator.',
  },
  'link-to-qr-code-free-generator': {
    title: 'Link to QR Code — Convert Any URL to QR Code Instantly (Free) | TooStamply',
    description: 'Turn any link into a scannable QR code in seconds. Free URL to QR code converter with custom colors, logo, and frames.',
  },
  'wifi-qr-code-generator-free': {
    title: 'Free WiFi QR Code Generator — Share Password by Scan, No Typing (2026)',
    description: 'Create a WiFi QR code that connects guests to your network automatically — no password typing. Free, instant, works for restaurants, cafes, hotels, Airbnb, offices. Download PNG or print.',
  },
  'qr-code-for-restaurant-menu-free': {
    title: 'QR Code for Restaurant Menu — Free Generator (No Monthly Fee) | TooStamply',
    description: 'Create a QR code for your restaurant menu. Link to your online menu, PDF, or ordering page. Free forever.',
  },
  'dynamic-vs-static-qr-code-explained': {
    title: "Dynamic vs Static QR Code — What's the Difference? (2026 Guide) | TooStamply",
    description: 'Understand the difference between dynamic and static QR codes. Learn when you need each type and free alternatives.',
  },
  'pdf-to-qr-code-free-generator': {
    title: 'PDF to QR Code — Free Generator (Share PDFs via QR Code) | TooStamply',
    description: 'Convert any PDF to a QR code for free. Share menus, brochures, resumes, and documents by scanning.',
  },
  'qr-code-for-google-form': {
    title: 'QR Code for Google Form — Free Generator (No Signup Needed) | TooStamply',
    description: 'Create a QR code for your Google Form. Let people scan to fill surveys, registration forms, feedback forms.',
  },
  'qr-code-design-ideas-shapes-colors': {
    title: 'QR Code Design Ideas — Shapes, Colors, Logos & Frames (2026) | TooStamply',
    description: 'Explore creative QR code designs: circle QR codes, rounded shapes, gradient colors, transparent backgrounds, and custom frames.',
  },
  'vcard-qr-code-generator-free': {
    title: 'vCard QR Code Generator — Free Digital Business Card (2026) | TooStamply',
    description: 'Create a free vCard QR code that saves your contact info directly to any phone. Custom design with logo support.',
  },
  'free-email-signature-generator-gmail-outlook': {
    title: 'Free Email Signature Generator for Gmail & Outlook — No Signup (2025) | TooStamply',
    description: 'Create professional email signatures for Gmail, Outlook, and Apple Mail. 6 templates, free forever.',
  },
  'professional-email-signature-examples': {
    title: '30+ Professional Email Signature Examples — Copy & Paste (2026)',
    description: 'Real professional email signature examples for business, students, teachers, and freelancers. Copy HTML directly to Gmail & Outlook. Includes templates, tips, and a generator.',
    datePublished: '2026-02-01T00:00:00+00:00',
  },
  'how-to-create-email-signature-outlook': {
    title: 'How to Create an Email Signature in Outlook — Step-by-Step (2026)',
    description: 'Step-by-step guide: create a professional Outlook email signature in Outlook 365, desktop (Windows & Mac), and Outlook web. Includes HTML template generator.',
    datePublished: '2026-02-15T00:00:00+00:00',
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
  'how-to-scan-qr-code-on-iphone': {
    title: 'How to Scan a QR Code on iPhone (2026) — Camera, Photos & More | TooStamply',
    description: 'Step-by-step guide to scanning QR codes on iPhone using the built-in camera, Photos app, and Control Center. Works on all iPhone models running iOS 11 and later.',
  },
  'how-to-scan-qr-code-on-android': {
    title: 'How to Scan a QR Code on Android (2026) — Samsung, Pixel, Xiaomi & More | TooStamply',
    description: 'Complete guide to scanning QR codes on Android phones. Step-by-step instructions for Samsung Galaxy, Google Pixel, Xiaomi, OnePlus, and all Android devices running Android 8 and later.',
  },
  'qr-code-not-scanning-fixes': {
    title: 'QR Code Not Scanning? 15 Fixes That Work on iPhone & Android (2026)',
    description: 'QR code not scanning on iPhone, Android, or PC? 15 proven fixes: lighting, distance, damaged codes, camera focus, browser issues, and more. Fix any QR scanner problem in minutes.',
  },
  'static-vs-dynamic-qr-code-complete-guide': {
    title: 'Static vs Dynamic QR Code: Complete Guide (2026) — Which Do You Need? | TooStamply',
    description: 'Everything you need to know about static vs dynamic QR codes. Differences in cost, privacy, expiry, scan tracking, and when to use each.',
  },
  'qr-code-generator-with-logo-free-guide': {
    title: 'QR Code Generator with Logo: Free Guide — Custom Design, No Watermark (2026) | TooStamply',
    description: 'Complete guide to creating QR codes with your logo for free. How to add a logo, best practices, file formats, and common mistakes.',
  },
  'best-free-qr-code-generator-2026': {
    title: 'Best Free QR Code Generator 2026 — No Signup, No Watermark (Ranked) | TooStamply',
    description: 'Ranked comparison of the best free QR code generators in 2026. Tested for features, limitations, and hidden costs.',
  },
  'free-invoice-generator-for-freelancers-2026': {
    title: 'Free Invoice Generator for Freelancers 2026 — No Signup, Instant PDF | TooStamply',
    description: 'The best free invoice generator for freelancers in 2026. Create professional PDF invoices in 60 seconds — no account, no watermark, multi-currency.',
  },
  'color-palette-generator-extract-colors-from-image': {
    title: 'Color Palette Generator: Extract Colors from Any Image Free (2026) | TooStamply',
    description: 'How to extract a color palette from any image — photos, logos, artwork, screenshots. Free online tool, export to Tailwind CSS, SCSS, and CSS variables.',
  },
  'best-free-email-signature-generator-2026': {
    title: 'Best Free Email Signature Generator 2026 — No Signup, Works with Gmail & Outlook | TooStamply',
    description: 'Ranked list of the best free email signature generators in 2026. Tested for features, limitations, and compatibility with Gmail, Outlook, and Apple Mail.',
  },
  'css-gradient-generator-complete-guide': {
    title: 'CSS Gradient Generator: Complete Guide (2026) — Linear, Radial, Mesh & Tailwind | TooStamply',
    description: 'Complete guide to creating CSS gradients in 2026. How to use a CSS gradient generator for linear, radial, conic, and mesh gradients. Export to CSS, Tailwind, SCSS.',
  },
  'google-qr-code-generator': {
    title: 'Google QR Code Generator — Free Alternative with More Features (2026) | TooStamply',
    description: 'Google has no dedicated QR code generator. Here is the best free alternative: logo support, custom colors, 12 types, WiFi, vCard, no signup required.',
  },
  'invoice-template-generator-small-business': {
    title: 'Invoice Template Generator for Small Business — Free PDF, VAT & Multi-Currency (2026) | TooStamply',
    description: 'Free invoice template generator for small businesses. VAT, multi-currency, custom branding. 12 templates, no signup, no watermark. Everything FreshBooks charges for.',
  },
  'pink-color-palette-hex-codes': {
    title: 'Pink Color Palette & HEX Codes — Hot Pink, Blush, Rose Gold, Baby Pink (2026)',
    description: 'Every shade of pink with HEX codes: hot pink #FF69B4, blush #FFADB0, baby pink #F4C2C2, dusty rose, magenta, rose gold. Copy any pink color code instantly. Color combinations for fashion, beauty, and branding.',
  },
  'soft-summer-color-palette-guide': {
    title: 'Soft Summer Color Palette — Complete Guide, HEX Codes & What Colors to Wear (2026) | TooStamply',
    description: 'Complete soft summer color palette guide: muted lavender, dusty blue, blush pink, sage gray. What colors go with soft summer, fashion, wedding palette, interior design.',
  },
  'wifi-qr-code-generator-complete-guide': {
    title: 'WiFi QR Code Generator — Free, Instant, No App Needed (Complete Guide 2026) | TooStamply',
    description: 'Create a WiFi QR code that connects guests automatically. Free generator for restaurants, hotels, Airbnbs, offices. Security tips, printing guide, device scanning instructions.',
  },
  'do-qr-codes-expire-complete-guide': {
    title: 'Do QR Codes Expire? Static vs Dynamic QR Code Lifespan Explained (2026) | TooStamply',
    description: 'Do QR codes expire? Learn the difference between static and dynamic QR codes, why some stop working, and how to create QR codes that never expire — completely free.',
  },
  'google-review-qr-code-generator-free': {
    title: 'Google Review QR Code Generator — Free Template for Business (2026) | TooStamply',
    description: 'Create a free Google Review QR code for your business. Generate a scannable QR code that links directly to your Google Reviews page. Free template, no signup.',
  },
  'qr-code-for-social-media-links': {
    title: 'QR Code for Social Media Links — One Code, All Your Profiles (2026) | TooStamply',
    description: 'Create a single QR code that links to all your social media profiles. Free generator for Instagram, TikTok, YouTube, LinkedIn, Twitter/X, and more.',
  },
  'qr-code-message-gift-surprise': {
    title: 'QR Code Message Gift — Hidden Surprise Messages via QR Code (2026) | TooStamply',
    description: 'Create a QR code with a hidden message for gifts, greeting cards, scavenger hunts, and surprise proposals. Free text-to-QR generator — no signup, no app needed.',
  },
  'how-to-create-email-signature-outlook-365': {
    title: 'How to Create an Email Signature in Outlook 365 — Step-by-Step Guide (2026) | TooStamply',
    description: 'Learn how to create, edit, and add an email signature in Outlook 365, Outlook desktop, and Outlook web. Step-by-step guide for Windows, Mac, and browser.',
  },
  'email-signature-size-guide': {
    title: 'Email Signature Size Guide — Dimensions, Image Size & Best Practices (2026) | TooStamply',
    description: 'The complete guide to email signature size. Ideal dimensions in pixels, image sizes for logos and banners, and formatting rules for Outlook, Gmail, and Apple Mail.',
  },
  'email-signature-for-students': {
    title: 'Email Signature for Students — Free Templates, Examples & Generator (2026)',
    description: 'Professional email signature examples for college, graduate, and university students. See what to include, what to avoid, copy-ready templates. Works with Gmail, Outlook, and university email. Free generator.',
  },
  'email-signature-for-teachers': {
    title: 'Email Signature for Teachers — Examples, Templates & Free Generator (2026)',
    description: 'Professional email signature examples and templates for K-12, college, and university teachers. What to include, what to avoid, copy-ready HTML. Works with Gmail, Outlook, and school email. Free generator.',
  },
  'qr-code-landing-page-guide': {
    title: 'QR Code Landing Page — How to Create a Scannable Marketing Page (2026) | TooStamply',
    description: 'Learn how to create an effective QR code landing page that converts. Best practices for mobile-first design, fast loading, and clear CTAs.',
  },
  'qr-code-multiple-links-one-code': {
    title: 'QR Code with Multiple Links — One Code, Many Destinations (2026) | TooStamply',
    description: 'Create a single QR code that opens multiple links. Best methods for combining URLs into one QR code — social media, business cards, menus, and marketing.',
  },
  'email-signature-design-ideas-inspiration': {
    title: '15 Email Signature Design Ideas — Professional Layouts & Inspiration (2026) | TooStamply',
    description: 'Get inspired by 15 professional email signature design ideas. Modern layouts, creative styles, and best practices for business, creative, and personal signatures.',
  },
  'email-signature-quotes-professional': {
    title: '75 Professional Email Signature Quotes — Inspiring, Funny & Unique (2026) | TooStamply',
    description: 'Find the perfect quote for your email signature. 75 curated quotes organized by category: professional, inspirational, funny, short, and industry-specific.',
  },
  'video-to-qr-code-free-guide': {
    title: 'Video to QR Code — How to Link a Video with a Free QR Code (2026) | TooStamply',
    description: 'Convert any video to a QR code for free. Link YouTube, Vimeo, Google Drive, or any hosted video to a scannable QR code. No signup, no expiration.',
  },
  'handwritten-signature-generator-free': {
    title: 'Handwritten Signature Generator — Create a Digital Signature Free (2026) | TooStamply',
    description: 'Create a realistic handwritten digital signature for free. Draw, type, or upload your signature. Use for documents, emails, and PDFs. No signup, instant download.',
  },
};

// ── Build route list ──
const staticRoutes = [
  '/signatures', '/email-signature-generator', '/free-email-signature', '/professional-email-signature-examples',
  '/qr', '/palette', '/color-palette-generator',
  '/soft-autumn-color-palette', '/deep-autumn-color-palette', '/soft-summer-color-palette',
  '/deep-winter-color-palette', '/pastel-color-palette', '/blue-color-palette', '/green-color-palette',
  '/spring-color-palette', '/summer-color-palette', '/autumn-color-palette', '/winter-color-palette',
  '/warm-autumn-color-palette', '/pink-color-palette', '/color-wheel', '/color-schemes',
  '/invoice', '/invoice-generator', '/invoice-template', '/free-invoice-template', '/how-to-make-an-invoice', '/gradient',
  '/how-to-add-to-gmail', '/how-to-add-to-outlook', '/how-to-add-to-apple-mail',
  '/color-palette-from-image', '/tailwind-color-palette-generator',
  '/invoice/guide-freelancer', '/invoice/guide-small-business',
  '/gradient/guide-oklch', '/gradient/guide-mesh', '/gradient/guide-animated',
  '/gradient/ui-gradients', '/gradient/grabient', '/gradient/web-gradients',
  '/gradient/coolhue', '/gradient/buttons',
  '/blog',
  '/wifi-qr-code-generator',
  '/qr-code-business-card',
  '/qr-code-reader',
  '/qr-scanner',
  '/bulk-qr-code-generator',
  '/about',
  '/privacy',
];

const blogRoutes = Object.keys(blogMeta).map((slug) => `/blog/${slug}`);

// Paginated blog pages (9 posts per page)
const POSTS_PER_PAGE = 9;
const totalBlogPages = Math.ceil(Object.keys(blogMeta).length / POSTS_PER_PAGE);
const blogPageRoutes = [];
for (let p = 2; p <= totalBlogPages; p++) {
  blogPageRoutes.push(`/blog/page/${p}`);
}

// QR use-case landing pages (data-driven from qrUseCases.ts).
const qrUseCasePaths = qrUseCases.map((uc) => `/qr-code-for/${uc.slug}`);
// Color utility pages (data-driven from namedColors.ts).
const colorPaths = namedColors.map((c) => `/color/${c.hex}`);
// Web gradient detail pages (fixes 404s on /gradient/web-gradients/:slug).
const webGradientPaths = webGradients.map((g) => `/gradient/web-gradients/${gradientSlug(g.name)}`);

const allRoutes = [...staticRoutes, ...qrUseCasePaths, ...colorPaths, ...webGradientPaths, ...blogRoutes, ...blogPageRoutes];

// ── JSON-LD generators ──
const routeFaqs = {
  '/email-signature-generator': [
    { q: 'What is an email signature generator?', a: 'An email signature generator is an online tool that creates professional HTML email signatures without coding. You fill in your details, pick a template, and the tool generates copy-paste HTML for Gmail, Outlook, or Apple Mail.' },
    { q: 'What is the best free email signature generator?', a: 'TooStamply is one of the top free email signature generators because it requires no signup, adds no watermark, offers 6 professional templates, and generates both Gmail-optimized and Outlook-optimized HTML automatically.' },
    { q: 'Does this work with Gmail?', a: 'Yes. Click "Copy for Gmail" to copy a rich-text version that pastes directly into Gmail\'s signature editor with full formatting preserved.' },
    { q: 'Does this work with Outlook?', a: 'Yes. Click "Copy for Outlook" to get an Outlook-specific version with MSO conditional styles that ensure correct rendering across all Outlook desktop and web versions.' },
    { q: 'What is the ideal email signature size?', a: 'A professional email signature should be no wider than 600px. Keep file size under 10KB. All TooStamply templates follow these best practices.' },
  ],
  '/free-email-signature': [
    { q: 'Is this email signature generator really free?', a: 'Yes. TooStamply is free forever with no limits, no premium tier, and no watermark. No account or credit card is required.' },
    { q: 'Can I use this without creating an account?', a: 'Yes. TooStamply requires no signup. Open the tool and start creating immediately.' },
    { q: 'What makes a good professional email signature?', a: 'A good email signature includes your full name, job title, company, phone, and website. Add a LinkedIn link for credibility. Keep it under 600px wide and 150px tall.' },
  ],
  '/qr': [
    { q: 'Do QR codes created here expire?', a: 'No. Static QR codes created with TooStamply never expire. The data is encoded directly in the pattern — there is no server and nothing to shut down.' },
    { q: 'Can I add my logo to a QR code?', a: 'Yes. Upload any PNG or JPG logo and it will be centered in the QR code automatically. Error correction is set to H-level so the code remains scannable.' },
    { q: 'What is the best QR code format — PNG or SVG?', a: 'SVG is best for print (posters, business cards) as it scales to any size without pixelation. PNG is best for digital use (email, websites, social media).' },
    { q: 'How small can a QR code be printed?', a: 'QR codes should be at least 2cm × 2cm (0.8 inches) for reliable scanning. For business cards, 2.5cm × 2.5cm is recommended.' },
    { q: 'Is this QR code generator really free with no watermark?', a: 'Yes. Every QR code you create with TooStamply is completely free and downloads without any watermark, even with custom logos, colors, and shapes.' },
  ],
  '/invoice-generator': [
    { q: 'Is this invoice generator really free?', a: 'Yes. TooStamply\'s invoice generator is completely free with no limits. Create unlimited invoices, use any template, and download PDFs at no cost. No signup or credit card required.' },
    { q: 'What currencies are supported?', a: 'TooStamply supports 50+ currencies including USD, EUR, GBP, CAD, AUD, JPY, CHF, INR, and more.' },
    { q: 'What information should an invoice include?', a: 'A professional invoice must include: your business name and address, client name and address, invoice number, date, payment due date, itemized services or products, subtotal, tax, and total amount due.' },
    { q: 'Can I use this for freelance invoicing?', a: 'Yes. The generator is ideal for freelancers and consultants. Add your logo, set custom payment terms, and create professionally formatted invoices in minutes.' },
  ],
  '/color-palette-generator': [
    { q: 'How do I extract a color palette from an image?', a: 'Upload your image to TooStamply\'s color palette generator. The tool identifies dominant colors using quantization algorithms and generates a matching palette. Adjust how many colors to extract.' },
    { q: 'How do I export a color palette to Tailwind CSS?', a: 'After generating your palette, click the "Tailwind" export button. TooStamply generates a complete tailwind.config.js color block you can paste directly into your project.' },
    { q: 'What color formats are supported?', a: 'TooStamply supports HEX (#FF5733), RGB (rgb(255,87,51)), HSL (hsl(11,100%,60%)), and OKLCH color formats. Switch between formats with one click.' },
  ],
  '/gradient': [
    { q: 'What is a CSS gradient?', a: 'A CSS gradient is a smooth transition between two or more colors created in CSS without images. Types include linear-gradient(), radial-gradient(), conic-gradient(), and OKLCH-based gradients.' },
    { q: 'What is an OKLCH gradient and why use it?', a: 'OKLCH is a perceptually uniform color space. Unlike RGB gradients, OKLCH gradients stay vivid throughout the transition — no dull grey midpoint.' },
    { q: 'What is a mesh gradient?', a: 'A mesh gradient uses multiple color control points across a 2D surface to create complex, soft color blends. Popular in modern SaaS landing pages and hero sections.' },
    { q: 'Does this gradient generator support Tailwind CSS v4?', a: 'Yes. TooStamply exports Tailwind v4 @theme syntax using CSS custom properties and oklch() color values.' },
  ],
  '/wifi-qr-code-generator': [
    { q: 'How does a WiFi QR code work?', a: 'A WiFi QR code encodes your network SSID, password, and security type. When scanned with a phone camera, the device automatically connects without typing the password.' },
    { q: 'Does a WiFi QR code work on iPhone?', a: 'Yes. iPhone (iOS 11+) natively scans WiFi QR codes with the built-in Camera app. No third-party app needed.' },
    { q: 'Is it safe to share my WiFi password via QR code?', a: 'A WiFi QR code is as secure as writing your password on paper. Only share printed QR codes with trusted guests. Never post your WiFi QR code publicly online.' },
    { q: 'What security type should I select?', a: 'Select WPA/WPA2 for routers made after 2004, WPA3 for newer routers (2018+). Avoid WEP — it is insecure.' },
  ],
};

function buildFaqSchema(route) {
  const faqs = routeFaqs[route];
  if (!faqs) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

function buildJsonLd(meta, route) {
  const url = `${BASE}${route}`;
  const headline = meta.title.replace(/ \| TooStamply$/, '');

  if (meta.type === 'WebSite') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'TooStamply',
      url: BASE,
      description: meta.description,
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${BASE}/blog?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
      publisher: {
        '@type': 'Organization',
        name: 'TooStamply',
        url: BASE,
        logo: { '@type': 'ImageObject', url: `${BASE}/logo.png`, width: 512, height: 512 },
        sameAs: [
          'https://www.linkedin.com/company/toostamply',
          'https://twitter.com/toostamply',
          'https://github.com/toostamply',
        ],
      },
    };
  }

  if (meta.type === 'WebApplication') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: headline,
      description: meta.description,
      url,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Any',
      image: `${BASE}/toostamply-og.png`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      provider: {
        '@type': 'Organization',
        name: 'TooStamply',
        url: BASE,
      },
    };
  }

  // Article / BlogPosting
  return {
    '@context': 'https://schema.org',
    '@type': route.startsWith('/blog/') ? 'BlogPosting' : 'Article',
    headline,
    description: meta.description,
    datePublished: meta.datePublished || '2026-03-01T00:00:00+00:00',
    dateModified: meta.dateModified || TODAY + 'T00:00:00+00:00',
    image: {
      '@type': 'ImageObject',
      url: `${BASE}/toostamply-og.png`,
      width: 1200,
      height: 630,
    },
    author: {
      '@type': 'Person',
      name: 'TooStamply Team',
      url: BASE,
      worksFor: {
        '@type': 'Organization',
        name: 'TooStamply',
        url: BASE,
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'TooStamply',
      url: BASE,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'en-US',
  };
}

// ── Static body HTML for key pages ──
// This ensures Google and AI crawlers see real content without JS execution.
const staticBodyContent = {
  '/email-signature-generator': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">Free Email Signature Generator</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Create a professional HTML email signature in 60 seconds. Free, no signup, no watermark. Works with Gmail, Outlook, and Apple Mail.</p>
  <a href="https://www.toostamply.com/signatures" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Create Your Free Email Signature →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">6 Professional Email Signature Templates</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li><strong>Horizon</strong> — Modern minimal with vertical accent bar</li>
      <li><strong>Pillar</strong> — Classic professional with clean dividers</li>
      <li><strong>Summit</strong> — Bold executive with color header block</li>
      <li><strong>Studio</strong> — Creative split with accent sidebar</li>
      <li><strong>Thread</strong> — Ultra minimal single-column</li>
      <li><strong>Prism</strong> — Rounded card with structured layout</li>
    </ul>
  </section>
  <section style="margin-top:48px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">How to Create an Email Signature</h2>
    <ol style="padding-left:24px;color:#555;line-height:2">
      <li>Enter your name, job title, company, and contact details</li>
      <li>Choose one of 6 professional templates</li>
      <li>Customize colors and fonts to match your brand</li>
      <li>Add social media icons (LinkedIn, Twitter, GitHub, and more)</li>
      <li>Click "Copy for Gmail" or "Copy for Outlook" and paste into your email client</li>
    </ol>
  </section>
  <section style="margin-top:48px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Why Use TooStamply Email Signature Generator?</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li><strong>Truly free, no signup required</strong> — No account, no credit card</li>
      <li><strong>No watermarks ever</strong> — 100% yours, clean HTML</li>
      <li><strong>Gmail &amp; Outlook optimized</strong> — Table-based inline-styled HTML renders correctly everywhere</li>
      <li><strong>Works in your browser</strong> — Your data never leaves your device</li>
      <li><strong>Instant live preview</strong> — See exactly how it looks as you type</li>
    </ul>
  </section>
  <section style="margin-top:48px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:24px">Email Signature Generator FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is an email signature generator?</h3><p style="color:#555">An email signature generator is an online tool that creates professional HTML email signatures without coding. You fill in your details, pick a template, and the tool generates copy-paste HTML for Gmail, Outlook, or Apple Mail.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Does this work with Gmail?</h3><p style="color:#555">Yes. Click "Copy for Gmail" to copy a rich-text version that pastes directly into Gmail's signature editor with full formatting preserved.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Does this work with Outlook?</h3><p style="color:#555">Yes. Click "Copy for Outlook" to get an Outlook-specific version with MSO conditional styles that ensure correct rendering across all Outlook versions.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Is it really free with no watermark?</h3><p style="color:#555">Yes. TooStamply is free forever. Unlike other tools, we never add a watermark or branding to your signature.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is the ideal email signature size?</h3><p style="color:#555">A professional email signature should be no wider than 600px. Keep file size under 10KB. All TooStamply templates follow these best practices.</p></div>
  </section>
  <nav style="margin-top:48px">
    <p style="font-weight:600;margin-bottom:12px">Related guides:</p>
    <ul style="list-style:none;padding:0;display:flex;gap:16px;flex-wrap:wrap">
      <li><a href="/how-to-add-to-gmail" style="color:#7c3aed;text-decoration:none">How to Add Signature to Gmail</a></li>
      <li><a href="/how-to-add-to-outlook" style="color:#7c3aed;text-decoration:none">How to Add Signature to Outlook</a></li>
      <li><a href="/how-to-add-to-apple-mail" style="color:#7c3aed;text-decoration:none">How to Add Signature to Apple Mail</a></li>
      <li><a href="/professional-email-signature-examples" style="color:#7c3aed;text-decoration:none">Professional Email Signature Examples</a></li>
      <li><a href="/free-email-signature" style="color:#7c3aed;text-decoration:none">Free Email Signature</a></li>
    </ul>
  </nav>
</main>`,

  '/free-email-signature': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">Free Email Signature — No Watermark, No Signup</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Create a free email signature with no limits, no watermark, and no signup. Professional HTML templates for Gmail, Outlook, and Apple Mail. Custom colors, fonts, and social media icons. 100% free forever.</p>
  <a href="https://www.toostamply.com/signatures" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Create Your Free Email Signature →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">What Makes a Good Free Email Signature?</h2>
    <p style="color:#555;line-height:1.7">A professional free email signature includes your full name, job title, company name, phone number, and website link. It uses your brand color and is optimized for all email clients. TooStamply provides all of this with zero cost and zero restrictions.</p>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Free Email Signature Features</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li>6 free professional email signature templates</li>
      <li>Custom brand color picker</li>
      <li>11 font options (Inter, Roboto, Montserrat, Georgia, Playfair Display)</li>
      <li>Social media icons: LinkedIn, Twitter/X, GitHub, Instagram, YouTube</li>
      <li>Photo/avatar upload support</li>
      <li>One-click copy for Gmail, Outlook, and Apple Mail</li>
      <li>No signup, no account, no credit card</li>
      <li>No watermark, no TooStamply branding in output</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Best Free Email Signature Tools Compared</h2>
    <p style="color:#555;line-height:1.7">Most free email signature generators either add a watermark (like HubSpot), require creating an account (like Canva), or limit the number of signatures you can create. TooStamply has none of these restrictions — it is genuinely free with no limits.</p>
  </section>
  <nav style="margin-top:48px">
    <ul style="list-style:none;padding:0;display:flex;gap:16px;flex-wrap:wrap">
      <li><a href="/email-signature-generator" style="color:#7c3aed;text-decoration:none">Email Signature Generator</a></li>
      <li><a href="/professional-email-signature-examples" style="color:#7c3aed;text-decoration:none">Professional Email Signature Examples</a></li>
      <li><a href="/how-to-add-to-gmail" style="color:#7c3aed;text-decoration:none">Gmail Signature Guide</a></li>
    </ul>
  </nav>
</main>`,

  '/qr': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">Free QR Code Generator — Custom Logo, Colors &amp; Shapes</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Create custom QR codes for free. Add your logo, choose colors, pick shapes and frames. QR codes for URL, WiFi, vCard, WhatsApp, business cards, menus. Download PNG or SVG. No signup, no watermark, never expires.</p>
  <a href="https://www.toostamply.com/qr" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Create Free QR Code →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">QR Code Types Supported</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li><strong>URL QR Code</strong> — Link to any website or landing page</li>
      <li><strong>WiFi QR Code</strong> — Let guests connect to WiFi by scanning</li>
      <li><strong>vCard QR Code</strong> — Share contact info, saves directly to phone contacts</li>
      <li><strong>WhatsApp QR Code</strong> — Open a WhatsApp chat instantly</li>
      <li><strong>Instagram QR Code</strong> — Link to your Instagram profile</li>
      <li><strong>Email QR Code</strong> — Open a pre-filled email composition</li>
      <li><strong>Phone QR Code</strong> — Dial a phone number directly</li>
      <li><strong>SMS QR Code</strong> — Open a pre-filled SMS</li>
      <li><strong>Spotify QR Code</strong> — Link to songs, albums, or playlists</li>
      <li><strong>YouTube QR Code</strong> — Link to videos or channels</li>
      <li><strong>PayPal QR Code</strong> — Accept payments via QR</li>
      <li><strong>Text QR Code</strong> — Display any plain text message</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">How to Create a Custom QR Code</h2>
    <ol style="padding-left:24px;color:#555;line-height:2">
      <li>Select your QR code type (URL, WiFi, vCard, etc.)</li>
      <li>Enter your content (URL, network name, contact details)</li>
      <li>Upload your logo to add to the center of the QR code</li>
      <li>Choose foreground and background colors</li>
      <li>Pick a dot shape (square, rounded, dots, extra-rounded)</li>
      <li>Add a corner frame with optional label text</li>
      <li>Download as PNG or SVG — free, no watermark</li>
    </ol>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">QR Code Generator FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Do QR codes created here expire?</h3><p style="color:#555">No. Static QR codes created with TooStamply never expire. The QR code encodes the content directly and works as long as the destination URL is active.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Can I add my logo to a QR code?</h3><p style="color:#555">Yes. Upload any PNG or JPG logo and it will be centered in the QR code automatically. The error correction level is set to high to ensure the code remains scannable.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is the best QR code format — PNG or SVG?</h3><p style="color:#555">SVG is best for print materials (posters, business cards) as it scales to any size without pixelation. PNG is best for digital use (email, websites, social media).</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">How small can a QR code be printed?</h3><p style="color:#555">QR codes should be at least 2cm x 2cm (0.8 inches) for reliable scanning. For business cards, 2.5cm x 2.5cm is recommended.</p></div>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Popular QR Code Use Cases</h2>
    <ul style="list-style:none;padding:0;display:flex;gap:12px;flex-wrap:wrap">
      <li><a href="/qr-code-for/restaurant-menu" style="color:#7c3aed;text-decoration:none">QR Code for Restaurant Menu</a></li>
      <li><a href="/qr-code-for/wifi" style="color:#7c3aed;text-decoration:none">QR Code for WiFi</a></li>
      <li><a href="/qr-code-for/business-card" style="color:#7c3aed;text-decoration:none">QR Code for Business Card</a></li>
      <li><a href="/qr-code-for/google-review" style="color:#7c3aed;text-decoration:none">QR Code for Google Reviews</a></li>
      <li><a href="/qr-code-for/wedding" style="color:#7c3aed;text-decoration:none">QR Code for Wedding</a></li>
      <li><a href="/qr-code-for/social-media" style="color:#7c3aed;text-decoration:none">QR Code for Social Media</a></li>
      <li><a href="/qr-code-for/whatsapp" style="color:#7c3aed;text-decoration:none">QR Code for WhatsApp</a></li>
      <li><a href="/qr-code-for/event" style="color:#7c3aed;text-decoration:none">QR Code for Events</a></li>
    </ul>
  </section>
  <nav style="margin-top:40px">
    <p style="font-weight:600;margin-bottom:12px">Related QR code tools:</p>
    <ul style="list-style:none;padding:0;display:flex;gap:16px;flex-wrap:wrap">
      <li><a href="/qr-scanner" style="color:#7c3aed;text-decoration:none">QR Code Scanner</a></li>
      <li><a href="/wifi-qr-code-generator" style="color:#7c3aed;text-decoration:none">WiFi QR Code Generator</a></li>
      <li><a href="/qr-code-business-card" style="color:#7c3aed;text-decoration:none">QR Code Business Card</a></li>
      <li><a href="/bulk-qr-code-generator" style="color:#7c3aed;text-decoration:none">Bulk QR Code Generator</a></li>
      <li><a href="/qr-code-reader" style="color:#7c3aed;text-decoration:none">QR Code Reader</a></li>
    </ul>
  </nav>
</main>`,

  '/invoice-generator': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">Free Invoice Generator — Create PDF Invoices Online</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Create professional PDF invoices online in under 60 seconds. 12 templates, 50+ currencies, tax calculator, logo upload. No signup, no watermark, unlimited invoices.</p>
  <a href="https://www.toostamply.com/invoice" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Create Free Invoice →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Invoice Generator Features</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li>12 professional invoice templates</li>
      <li>50+ currencies with automatic formatting</li>
      <li>Tax rate calculator (percentage and fixed)</li>
      <li>Logo upload and positioning</li>
      <li>Line items with quantity, unit price, and totals</li>
      <li>Payment terms and due date</li>
      <li>Notes and payment instructions field</li>
      <li>Instant PDF download — no account required</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">How to Create a Professional Invoice</h2>
    <ol style="padding-left:24px;color:#555;line-height:2">
      <li>Enter your business name and contact information</li>
      <li>Add your client's name and billing address</li>
      <li>Set the invoice number, date, and due date</li>
      <li>Add line items with descriptions, quantities, and prices</li>
      <li>Set tax rate if applicable</li>
      <li>Choose a template and download as PDF</li>
    </ol>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Invoice Generator FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Is this invoice generator really free?</h3><p style="color:#555">Yes. TooStamply's invoice generator is completely free with no limits. You can create unlimited invoices, use any template, and download PDFs at no cost. No signup or credit card required.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What currencies are supported?</h3><p style="color:#555">TooStamply supports 50+ currencies including USD, EUR, GBP, CAD, AUD, JPY, CHF, INR, and more. Currency symbols and formatting adjust automatically.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Can I use this for my freelance business?</h3><p style="color:#555">Yes. The invoice generator is ideal for freelancers, consultants, and small businesses. Add your logo, set custom payment terms, and create legally-valid invoices in minutes.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What information should an invoice include?</h3><p style="color:#555">A professional invoice must include: your business name and address, client name and address, invoice number, invoice date, payment due date, itemized list of services or products, subtotal, tax, and total amount due.</p></div>
  </section>
  <nav style="margin-top:48px">
    <ul style="list-style:none;padding:0;display:flex;gap:16px;flex-wrap:wrap">
      <li><a href="/free-invoice-template" style="color:#7c3aed;text-decoration:none">Free Invoice Template</a></li>
      <li><a href="/invoice-template" style="color:#7c3aed;text-decoration:none">Invoice Template</a></li>
      <li><a href="/how-to-make-an-invoice" style="color:#7c3aed;text-decoration:none">How to Make an Invoice</a></li>
      <li><a href="/invoice/guide-freelancer" style="color:#7c3aed;text-decoration:none">Invoice Guide for Freelancers</a></li>
    </ul>
  </nav>
</main>`,

  '/color-palette-generator': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">Color Palette Generator — Extract &amp; Create Palettes Free</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Generate beautiful color palettes from any image. Export to Tailwind CSS, SCSS variables, CSS custom properties, Bootstrap, or copy HEX codes directly. Free, no signup.</p>
  <a href="https://www.toostamply.com/palette" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Open Color Palette Generator →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Color Palette Generator Features</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li>Extract color palettes from any uploaded image</li>
      <li>Export to Tailwind CSS, SCSS, CSS variables, Bootstrap 5</li>
      <li>Copy individual HEX, RGB, or HSL values</li>
      <li>Adjust number of colors extracted (4, 8, 16, or more)</li>
      <li>View colors in HEX, RGB, HSL, and OKLCH formats</li>
      <li>One-click copy for any color format</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Popular Color Palettes</h2>
    <ul style="list-style:none;padding:0;color:#555;line-height:1.8">
      <li>→ <a href="/autumn-color-palette" style="color:#7c3aed;text-decoration:none">Autumn Color Palette</a> — Rust, golden yellow, pumpkin</li>
      <li>→ <a href="/summer-color-palette" style="color:#7c3aed;text-decoration:none">Summer Color Palette</a> — Ocean blue, coral, turquoise</li>
      <li>→ <a href="/spring-color-palette" style="color:#7c3aed;text-decoration:none">Spring Color Palette</a> — Cherry blossom, mint, sky blue</li>
      <li>→ <a href="/winter-color-palette" style="color:#7c3aed;text-decoration:none">Winter Color Palette</a> — Icy blue, navy, snow white</li>
      <li>→ <a href="/pink-color-palette" style="color:#7c3aed;text-decoration:none">Pink Color Palette</a> — Hot pink, blush, rose gold</li>
      <li>→ <a href="/blue-color-palette" style="color:#7c3aed;text-decoration:none">Blue Color Palette</a> — Navy, sky blue, cobalt, teal</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Color Palette Generator FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">How do I extract a color palette from an image?</h3><p style="color:#555">Upload your image to TooStamply's color palette generator. The tool uses quantization algorithms to identify the dominant colors and generates a matching palette automatically. You can adjust how many colors to extract.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">How do I export a color palette to Tailwind CSS?</h3><p style="color:#555">After generating your palette, click the "Tailwind" export button. TooStamply generates a complete Tailwind CSS config block with all color values that you can paste directly into your tailwind.config.js.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What color formats are supported?</h3><p style="color:#555">TooStamply supports HEX (#FF5733), RGB (rgb(255,87,51)), HSL (hsl(11,100%,60%)), and OKLCH color formats. Switch between formats with one click.</p></div>
  </section>
</main>`,

  '/gradient': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">CSS Gradient Generator — Linear, Radial, Conic &amp; Mesh</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Create beautiful CSS gradients for free. Generate linear, radial, conic, mesh, and animated gradients. Copy CSS code instantly. No signup required.</p>
  <a href="https://www.toostamply.com/gradient" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Open CSS Gradient Generator →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">CSS Gradient Types</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li><strong>Linear Gradient</strong> — Smooth color transitions in any direction</li>
      <li><strong>Radial Gradient</strong> — Circular or elliptical gradients from center</li>
      <li><strong>Conic Gradient</strong> — Angular gradients around a center point</li>
      <li><strong>Mesh Gradient</strong> — Multi-point gradients for depth and complexity</li>
      <li><strong>Animated Gradient</strong> — CSS keyframe-animated color transitions</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">CSS Gradient Generator FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is a CSS gradient?</h3><p style="color:#555">A CSS gradient is a smooth transition between two or more colors created entirely in CSS without images. Types include linear-gradient(), radial-gradient(), conic-gradient(), and the newer OKLCH-based gradients.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is an OKLCH gradient?</h3><p style="color:#555">OKLCH is a perceptually uniform color space that produces more natural-looking gradients without the "gray muddy middle" problem common in RGB gradients. Use it for vibrant, smooth color transitions.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is a mesh gradient?</h3><p style="color:#555">A mesh gradient uses multiple color points across a surface to create complex, organic-looking color blends. Popular in modern UI design for hero backgrounds and cards.</p></div>
  </section>
  <nav style="margin-top:48px">
    <ul style="list-style:none;padding:0;display:flex;gap:16px;flex-wrap:wrap">
      <li><a href="/gradient/guide-oklch" style="color:#7c3aed;text-decoration:none">OKLCH Gradient Guide</a></li>
      <li><a href="/gradient/guide-mesh" style="color:#7c3aed;text-decoration:none">Mesh Gradient Guide</a></li>
      <li><a href="/gradient/guide-animated" style="color:#7c3aed;text-decoration:none">Animated Gradient Guide</a></li>
      <li><a href="/gradient/buttons" style="color:#7c3aed;text-decoration:none">Gradient Buttons</a></li>
    </ul>
  </nav>
</main>`,

  '/professional-email-signature-examples': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">30+ Professional Email Signature Examples — Copy &amp; Paste (2026)</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Copy-ready professional email signature examples for business, students, teachers, and freelancers. HTML templates for Gmail and Outlook. See real examples with formatting tips.</p>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Professional Email Signature Examples by Role</h2>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:1.8">
      <li><strong>Business professional</strong> — Name, title, company, phone, LinkedIn</li>
      <li><strong>Freelancer</strong> — Name, services offered, portfolio link, Calendly booking link</li>
      <li><strong>Student</strong> — Name, university, graduation year, LinkedIn, GitHub</li>
      <li><strong>Teacher</strong> — Name, subject, school, office hours, Google Classroom link</li>
      <li><strong>Executive/CEO</strong> — Minimal name and title with company logo</li>
      <li><strong>Real estate agent</strong> — Photo, license number, phone, property listing link</li>
      <li><strong>Doctor/Healthcare</strong> — Credentials, hospital, HIPAA compliance notice</li>
      <li><strong>Attorney</strong> — Name, bar number, confidentiality disclaimer</li>
    </ul>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">What Should a Professional Email Signature Include?</h2>
    <p style="color:#555;line-height:1.7;margin-bottom:16px">A professional email signature should include your full name, job title, company name, phone number, and website. For most professionals, adding a LinkedIn profile link increases credibility and connection rates. Keep the signature under 600px wide and avoid excessive images.</p>
    <p style="color:#555;line-height:1.7"><strong>Required:</strong> Full name, Job title, Company name</p>
    <p style="color:#555;line-height:1.7"><strong>Recommended:</strong> Phone, Website, LinkedIn</p>
    <p style="color:#555;line-height:1.7"><strong>Optional:</strong> Photo, social icons, calendar booking link, promotional banner</p>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Email Signature Examples FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What is a professional email signature?</h3><p style="color:#555">A professional email signature is a standardized block of text and HTML at the bottom of every email that identifies the sender, provides contact information, and reinforces brand credibility.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Should I include my photo in my email signature?</h3><p style="color:#555">Yes, for client-facing roles, a professional headshot in your email signature increases trust and recognition by up to 30%. Keep the photo small (50-80px height) and use a recent, professional image.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">How long should an email signature be?</h3><p style="color:#555">An email signature should be concise — ideally 3-4 lines of text. Keep it under 150px tall to avoid overwhelming the email. Include only the most important contact information.</p></div>
  </section>
  <div style="margin-top:40px;padding:24px;background:#f9fafb;border-radius:12px;text-align:center">
    <h2 style="font-weight:700;margin-bottom:12px">Create Your Professional Email Signature</h2>
    <p style="color:#555;margin-bottom:20px">Use one of TooStamply's 6 templates to create your own professional signature in 60 seconds.</p>
    <a href="https://www.toostamply.com/signatures" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600">Open Free Email Signature Generator →</a>
  </div>
</main>`,

  '/': `
<main style="max-width:1100px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.5rem;font-weight:700;margin-bottom:16px;text-align:center">Free Online Tools — QR Code Generator, Email Signature Maker &amp; More</h1>
  <p style="font-size:1.1rem;color:#555;text-align:center;max-width:700px;margin:0 auto 16px">TooStamply offers browser-based tools for developers, designers, and freelancers. No signup, no watermarks, no limits. Last updated: <time datetime="2026-06-21">June 2026</time>.</p>
  <p style="font-size:1rem;color:#555;text-align:center;max-width:800px;margin:0 auto 48px">All tools run entirely in your browser — nothing is uploaded to a server. Create QR codes, email signatures, color palettes, PDF invoices, and CSS gradients without an account or subscription.</p>

  <section>
    <h2 style="font-size:1.75rem;font-weight:700;margin-bottom:24px">5 Free Tools — No Signup Required</h2>
    <ul style="list-style:none;padding:0;display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
      <li style="border:1px solid #e5e7eb;border-radius:12px;padding:24px">
        <h3 style="font-weight:700;margin-bottom:8px"><a href="/qr" style="color:#7c3aed;text-decoration:none">QR Code Generator</a></h3>
        <p style="color:#555;font-size:0.95rem">Build custom QR codes with your logo, colors, and shapes. Supports 12 types: URL, WiFi, vCard, WhatsApp, Instagram, Spotify, YouTube, PayPal, and more. Download PNG or SVG. No watermark, never expires.</p>
        <p style="color:#777;font-size:0.85rem;margin-top:8px">Also: <a href="/wifi-qr-code-generator" style="color:#7c3aed">WiFi QR Code</a> · <a href="/qr-code-business-card" style="color:#7c3aed">Business Card QR</a> · <a href="/bulk-qr-code-generator" style="color:#7c3aed">Bulk QR Generator</a></p>
      </li>
      <li style="border:1px solid #e5e7eb;border-radius:12px;padding:24px">
        <h3 style="font-weight:700;margin-bottom:8px"><a href="/email-signature-generator" style="color:#7c3aed;text-decoration:none">Email Signature Generator</a></h3>
        <p style="color:#555;font-size:0.95rem">Build professional HTML email signatures in 60 seconds. 6 templates (Horizon, Pillar, Summit, Studio, Thread, Prism). Custom colors, social icons, photo upload. One-click copy for Gmail, Outlook, and Apple Mail.</p>
        <p style="color:#777;font-size:0.85rem;margin-top:8px">Guides: <a href="/how-to-add-to-gmail" style="color:#7c3aed">Gmail</a> · <a href="/how-to-add-to-outlook" style="color:#7c3aed">Outlook</a> · <a href="/how-to-add-to-apple-mail" style="color:#7c3aed">Apple Mail</a></p>
      </li>
      <li style="border:1px solid #e5e7eb;border-radius:12px;padding:24px">
        <h3 style="font-weight:700;margin-bottom:8px"><a href="/color-palette-generator" style="color:#7c3aed;text-decoration:none">Color Palette Generator</a></h3>
        <p style="color:#555;font-size:0.95rem">Extract color palettes from any image using k-means clustering. Export to Tailwind CSS (v3 + v4), SCSS variables, CSS custom properties, Bootstrap, Flutter, React Native. WCAG 2.1 contrast checker built in.</p>
        <p style="color:#777;font-size:0.85rem;margin-top:8px">Explore: <a href="/autumn-color-palette" style="color:#7c3aed">Autumn</a> · <a href="/pink-color-palette" style="color:#7c3aed">Pink</a> · <a href="/pastel-color-palette" style="color:#7c3aed">Pastel</a> · <a href="/color-wheel" style="color:#7c3aed">Color Wheel</a></p>
      </li>
      <li style="border:1px solid #e5e7eb;border-radius:12px;padding:24px">
        <h3 style="font-weight:700;margin-bottom:8px"><a href="/invoice-generator" style="color:#7c3aed;text-decoration:none">Invoice Generator</a></h3>
        <p style="color:#555;font-size:0.95rem">Build professional PDF invoices in minutes. 12 templates, 50+ currencies (USD, EUR, GBP, TRY and more), VAT and two-line tax support, logo upload, saved client profiles. Instant PDF download, no account needed.</p>
        <p style="color:#777;font-size:0.85rem;margin-top:8px">Guides: <a href="/invoice/guide-freelancer" style="color:#7c3aed">For Freelancers</a> · <a href="/invoice/guide-small-business" style="color:#7c3aed">For Small Business</a> · <a href="/how-to-make-an-invoice" style="color:#7c3aed">How to Make an Invoice</a></p>
      </li>
      <li style="border:1px solid #e5e7eb;border-radius:12px;padding:24px">
        <h3 style="font-weight:700;margin-bottom:8px"><a href="/gradient" style="color:#7c3aed;text-decoration:none">CSS Gradient Generator</a></h3>
        <p style="color:#555;font-size:0.95rem">Visual editor for linear, radial, conic, mesh, and animated CSS gradients. 150+ curated presets. Exports to CSS, Tailwind v3/v4 @theme, SCSS. Supports OKLCH color space for vivid perceptually uniform gradients.</p>
        <p style="color:#777;font-size:0.85rem;margin-top:8px">Guides: <a href="/gradient/guide-oklch" style="color:#7c3aed">OKLCH Gradients</a> · <a href="/gradient/guide-animated" style="color:#7c3aed">Animated Gradients</a> · <a href="/gradient/guide-mesh" style="color:#7c3aed">Mesh Gradients</a></p>
      </li>
    </ul>
  </section>

  <section style="margin-top:56px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Why Designers and Developers Choose TooStamply</h2>
    <p style="color:#555;line-height:1.8;margin-bottom:16px">TooStamply was built around one principle: professional tools should not require a subscription. Competing products — HubSpot Email Signature Generator, Canva, FreshBooks, Qr.io, Adobe Color — charge $10–60 per month for features that are available here at no cost.</p>
    <ul style="list-style:disc;padding-left:24px;color:#555;line-height:2">
      <li><strong>100% Browser-Based</strong> — Processing runs on your device. No uploads, no data collection, no privacy risks.</li>
      <li><strong>No Account Required</strong> — Open any tool and start immediately. No email verification, no password to remember.</li>
      <li><strong>No Watermarks</strong> — Every export — PNG, SVG, PDF, HTML — is clean and production-ready.</li>
      <li><strong>No Usage Limits</strong> — Generate unlimited QR codes, invoices, signatures, and gradients.</li>
      <li><strong>Works on Any Device</strong> — Fully responsive on desktop, tablet, and mobile (Chrome, Firefox, Safari, Edge).</li>
      <li><strong>Standards Compliant</strong> — QR codes follow ISO/IEC 18004. Color contrast checks follow WCAG 2.1 AA/AAA. Invoice HTML follows PDF/A standards.</li>
    </ul>
  </section>

  <section style="margin-top:56px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Frequently Asked Questions</h2>
    <div style="margin-bottom:24px">
      <h3 style="font-weight:600;margin-bottom:6px">Are TooStamply tools really free?</h3>
      <p style="color:#555;line-height:1.7">Yes. All 5 tools are completely free with no premium tier, no signup, no watermarks, and no usage limits. You can generate unlimited QR codes, email signatures, color palettes, invoices, and CSS gradients at no cost, forever.</p>
    </div>
    <div style="margin-bottom:24px">
      <h3 style="font-weight:600;margin-bottom:6px">Do I need to create an account?</h3>
      <p style="color:#555;line-height:1.7">No account is needed. All tools work instantly in your browser. Just open a tool and start creating — no email, no password, no verification.</p>
    </div>
    <div style="margin-bottom:24px">
      <h3 style="font-weight:600;margin-bottom:6px">Is my data private?</h3>
      <p style="color:#555;line-height:1.7">Yes. All processing is client-side JavaScript running on your device. Files, images, invoice data, and email content are never uploaded to any server. TooStamply has no access to what you create.</p>
    </div>
    <div style="margin-bottom:24px">
      <h3 style="font-weight:600;margin-bottom:6px">Does TooStamply work on mobile?</h3>
      <p style="color:#555;line-height:1.7">Yes. All tools are fully responsive and tested on iOS Safari, Android Chrome, and all major desktop browsers. The QR code scanner also works with your phone's camera.</p>
    </div>
    <div style="margin-bottom:24px">
      <h3 style="font-weight:600;margin-bottom:6px">What QR code types are supported?</h3>
      <p style="color:#555;line-height:1.7">TooStamply's QR code generator supports 12 data types: URL, WiFi (WPA/WPA2/WPA3), vCard contact card, WhatsApp message, Instagram profile, Spotify track or playlist, YouTube video, PayPal payment, Email, SMS, Phone number, and free text.</p>
    </div>
  </section>

  <section style="margin-top:56px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">Popular Guides &amp; Resources</h2>
    <ul style="list-style:none;padding:0;display:flex;gap:12px;flex-wrap:wrap">
      <li><a href="/professional-email-signature-examples" style="color:#7c3aed;text-decoration:underline">Professional Email Signature Examples</a></li>
      <li><a href="/how-to-add-to-gmail" style="color:#7c3aed;text-decoration:underline">How to Add a Signature in Gmail</a></li>
      <li><a href="/how-to-add-to-outlook" style="color:#7c3aed;text-decoration:underline">How to Add a Signature in Outlook</a></li>
      <li><a href="/wifi-qr-code-generator" style="color:#7c3aed;text-decoration:underline">WiFi QR Code Generator</a></li>
      <li><a href="/qr-code-business-card" style="color:#7c3aed;text-decoration:underline">QR Code for Business Cards</a></li>
      <li><a href="/bulk-qr-code-generator" style="color:#7c3aed;text-decoration:underline">Bulk QR Code Generator</a></li>
      <li><a href="/free-invoice-template" style="color:#7c3aed;text-decoration:underline">Free Invoice Templates</a></li>
      <li><a href="/how-to-make-an-invoice" style="color:#7c3aed;text-decoration:underline">How to Make an Invoice</a></li>
      <li><a href="/invoice/guide-freelancer" style="color:#7c3aed;text-decoration:underline">Freelancer Invoice Guide</a></li>
      <li><a href="/autumn-color-palette" style="color:#7c3aed;text-decoration:underline">Autumn Color Palette</a></li>
      <li><a href="/pink-color-palette" style="color:#7c3aed;text-decoration:underline">Pink Color Palette</a></li>
      <li><a href="/blue-color-palette" style="color:#7c3aed;text-decoration:underline">Blue Color Palette</a></li>
      <li><a href="/pastel-color-palette" style="color:#7c3aed;text-decoration:underline">Pastel Color Palette</a></li>
      <li><a href="/color-wheel" style="color:#7c3aed;text-decoration:underline">Color Wheel &amp; Color Schemes</a></li>
      <li><a href="/tailwind-color-palette-generator" style="color:#7c3aed;text-decoration:underline">Tailwind Color Palette Generator</a></li>
      <li><a href="/gradient/guide-oklch" style="color:#7c3aed;text-decoration:underline">OKLCH Gradient Guide</a></li>
      <li><a href="/qr-code-for/restaurant-menu" style="color:#7c3aed;text-decoration:underline">QR Code for Restaurant Menu</a></li>
      <li><a href="/qr-code-for/google-review" style="color:#7c3aed;text-decoration:underline">QR Code for Google Reviews</a></li>
      <li><a href="/color/ff7f50" style="color:#7c3aed;text-decoration:underline">Coral Color (#FF7F50)</a></li>
      <li><a href="/color/9caf88" style="color:#7c3aed;text-decoration:underline">Sage Green Color</a></li>
      <li><a href="/blog" style="color:#7c3aed;text-decoration:underline">All Guides &amp; Blog</a></li>
    </ul>
  </section>
</main>`,

  '/wifi-qr-code-generator': `
<main style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:16px">Free WiFi QR Code Generator — Share Your Network Instantly</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:32px">Create a WiFi QR code that lets guests connect to your network by scanning — no password typing required. Free, custom colors, logo support. Works on iPhone and Android.</p>
  <a href="https://www.toostamply.com/wifi-qr-code-generator" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 32px;border-radius:9999px;text-decoration:none;font-weight:600;margin-bottom:48px">Create WiFi QR Code →</a>
  <section>
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">How Does a WiFi QR Code Work?</h2>
    <p style="color:#555;line-height:1.7">A WiFi QR code encodes your network's SSID (name), password, and security type (WPA2, WPA3, WEP, or open). When a visitor scans it with their phone camera, their device automatically connects to the network without typing any password.</p>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">How to Create a WiFi QR Code</h2>
    <ol style="padding-left:24px;color:#555;line-height:2">
      <li>Enter your WiFi network name (SSID)</li>
      <li>Enter your WiFi password</li>
      <li>Select security type (WPA/WPA2 for most modern routers)</li>
      <li>Optionally add your logo and customize colors</li>
      <li>Download as PNG or SVG</li>
    </ol>
  </section>
  <section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px">WiFi QR Code FAQ</h2>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Is it safe to share my WiFi password via QR code?</h3><p style="color:#555">A WiFi QR code stores your password encoded in the QR data. It is as secure as writing your password on a piece of paper. Only share printed QR codes with trusted guests. Never post your WiFi QR code publicly online.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">Does a WiFi QR code work on iPhone?</h3><p style="color:#555">Yes. iPhone (iOS 11 and later) natively scans WiFi QR codes using the built-in Camera app. No third-party app is needed.</p></div>
    <div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">What security type should I select?</h3><p style="color:#555">Select WPA/WPA2 for most home and business routers made after 2004. Select WPA3 for newer routers (2018+). Only use WEP for very old routers — it is insecure and should be avoided if possible.</p></div>
  </section>
</main>`,
};

// ── Merge hand-authored guide bodies (Gmail/Outlook/Apple Mail/invoice/gradient
//    guides, color wheel/schemes) into the static-body map so those routes ship
//    crawler-visible HTML instead of an empty #root. ──
Object.assign(staticBodyContent, guideBodies, toolBodies);

// ── Gradient gallery routes → crawler-visible summary bodies. ──
const galleryRoutes = {
  '/gradient/ui-gradients': ['UI Gradients — Beautiful Color Gradients', 'Browse hundreds of curated UI gradients and copy the CSS instantly. Free, no signup.'],
  '/gradient/grabient': ['Grabient — Free CSS Gradient Collection', 'Browse and customize beautiful CSS gradients. Copy the code instantly.'],
  '/gradient/web-gradients': ['Web Gradients — 180 Free Linear Gradients', '180 curated linear gradients for web design. Copy CSS in one click.'],
  '/gradient/coolhue': ['CoolHue — 120 Cool Color Gradients', '120 beautiful cool-toned gradients. Copy CSS or download as PNG.'],
  '/gradient/buttons': ['CSS Gradient Buttons', 'Ready-to-use CSS gradient buttons with hover effects. Copy the code instantly.'],
};
for (const [route, [h1Text, desc]] of Object.entries(galleryRoutes)) {
  staticBodyContent[route] = galleryBody(route, h1Text, desc);
}

// ── Seasonal / named color palette routes → seoData key + H1. Bodies are
//    generated from seoData so all 13 stay consistent and indexable. ──
const paletteRoutes = {
  '/soft-autumn-color-palette': ['softAutumnColorPalette', 'Soft Autumn Color Palette'],
  '/deep-autumn-color-palette': ['deepAutumnColorPalette', 'Deep Autumn Color Palette'],
  '/soft-summer-color-palette': ['softSummerColorPalette', 'Soft Summer Color Palette'],
  '/deep-winter-color-palette': ['deepWinterColorPalette', 'Deep Winter Color Palette'],
  '/pastel-color-palette': ['pastelColorPalette', 'Pastel Color Palette'],
  '/blue-color-palette': ['blueColorPalette', 'Blue Color Palette'],
  '/green-color-palette': ['greenColorPalette', 'Green Color Palette'],
  '/spring-color-palette': ['springColorPalette', 'Spring Color Palette'],
  '/summer-color-palette': ['summerColorPalette', 'Summer Color Palette'],
  '/autumn-color-palette': ['autumnColorPalette', 'Autumn Color Palette'],
  '/winter-color-palette': ['winterColorPalette', 'Winter Color Palette'],
  '/warm-autumn-color-palette': ['warmAutumnColorPalette', 'Warm Autumn Color Palette'],
  '/pink-color-palette': ['pinkColorPalette', 'Pink Color Palette'],
};
for (const [route, [key, h1Text]] of Object.entries(paletteRoutes)) {
  const sd = seoData[key];
  if (sd) staticBodyContent[route] = paletteBody(route, sd, h1Text, paletteSwatches[route]);
}

// ── Blog post bodies rendered from real markdown content in blogPosts.ts. ──
const blogBySlug = new Map(blogPosts.map((p) => [p.slug, p]));
for (const post of blogPosts) {
  staticBodyContent[`/blog/${post.slug}`] = renderBlogPostBody(post, BASE);
}

// ── QR use-case landing pages: register meta + static body + FAQ schema. ──
for (const uc of qrUseCases) {
  const route = `/qr-code-for/${uc.slug}`;
  routeMeta[route] = {
    title: uc.title,
    description: uc.description,
    ogTitle: uc.title,
    ogDescription: uc.description,
    type: 'WebApplication',
  };
  staticBodyContent[route] = qrUseCaseBody(uc);
  routeFaqs[route] = uc.faq; // emits FAQPage JSON-LD in the prerendered HTML
}

// ── Link the 48 color pages from the color hub bodies so Google discovers them
//    without JS (inject the "Popular colors" block before each body's </main>). ──
const colorsBlock = popularColorsBlock(namedColors, namedColors.length);
for (const hub of ['/color-wheel', '/color-schemes']) {
  if (staticBodyContent[hub]) {
    staticBodyContent[hub] = staticBodyContent[hub].replace('</main>', `${colorsBlock}</main>`);
  }
}

// ── Color utility pages: register meta + static body per color. ──
for (const nc of namedColors) {
  const route = `/color/${nc.hex}`;
  const display = '#' + nc.hex.toUpperCase();
  routeMeta[route] = {
    title: `${nc.name} Color — ${display} HEX, RGB, HSL & Codes | TooStamply`,
    description: `${nc.name} is the color ${display}. Get its RGB, HSL, CMYK, CSS, Tailwind and SCSS codes, plus complementary, analogous, and triadic color schemes.`,
    type: 'WebPage',
  };
  staticBodyContent[route] = colorBody(nc);
}

// ── Web gradient detail pages: register meta + static body per gradient. ──
for (const g of webGradients) {
  const route = `/gradient/web-gradients/${gradientSlug(g.name)}`;
  routeMeta[route] = {
    title: `${g.name} Gradient — Free CSS Code & Preview | TooStamply`,
    description: (g.description || `${g.name} is a free linear CSS gradient. Copy the CSS code and use it for backgrounds, buttons, and hero sections.`).slice(0, 160),
    type: 'WebApplication',
  };
  staticBodyContent[route] = webGradientBody(g);
}

// ── Blog listing + pagination bodies (9 posts/page, newest first) so the blog
//    hub and every paginated page ship crawler-visible post links. ──
const sortedPosts = [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
const BLOG_PER_PAGE = 9;
const blogTotalPages = Math.ceil(sortedPosts.length / BLOG_PER_PAGE);
for (let pg = 1; pg <= blogTotalPages; pg++) {
  const slice = sortedPosts.slice((pg - 1) * BLOG_PER_PAGE, pg * BLOG_PER_PAGE);
  const route = pg === 1 ? '/blog' : `/blog/page/${pg}`;
  staticBodyContent[route] = blogListBody(slice, pg, blogTotalPages);
}

// ── Generate ──
function injectMeta(html, meta, route) {
  let out = html;
  if (meta) {
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`);
    out = out.replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${meta.description}"`
    );
    // Ensure robots meta is present — index/follow for all public pages
    const robotsContent = route === '/404' ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    if (out.includes('<meta name="robots"')) {
      out = out.replace(/<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${robotsContent}"`);
    } else {
      out = out.replace('</head>', `    <meta name="robots" content="${robotsContent}" />\n  </head>`);
    }
    // Update OG tags
    const ogTitle = meta.ogTitle || meta.title;
    const ogDesc = meta.ogDescription || meta.description;
    out = out.replace(
      /<meta property="og:title" content="[^"]*"/,
      `<meta property="og:title" content="${ogTitle}"`
    );
    out = out.replace(
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${ogDesc}"`
    );
    out = out.replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${BASE}${route}"`
    );
    out = out.replace(
      /<meta name="twitter:title" content="[^"]*"/,
      `<meta name="twitter:title" content="${ogTitle}"`
    );
    out = out.replace(
      /<meta name="twitter:description" content="[^"]*"/,
      `<meta name="twitter:description" content="${ogDesc}"`
    );

    // Inject JSON-LD before </head>
    const jsonLd = buildJsonLd(meta, route);
    let jsonLdBlock = `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n`;

    // Inject FAQPage schema for tool pages that have FAQ content
    const faqSchema = buildFaqSchema(route);
    if (faqSchema) {
      jsonLdBlock += `    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n`;
    }

    out = out.replace('</head>', `${jsonLdBlock}  </head>`);
  }
  // Inject static body content for AI crawlers and Googlebot first-pass
  const bodyHtml = staticBodyContent[route];
  if (bodyHtml) {
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root">${bodyHtml}</div>`
    );
  }

  // Always set correct canonical
  out = out.replace(
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="${BASE}${route}"`
  );

  // Fix hreflang tags to point to the current route, not homepage
  const routeUrl = `${BASE}${route}`;
  out = out.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*"/,
    `<link rel="alternate" hreflang="en" href="${routeUrl}"`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="en-US" href="[^"]*"/,
    `<link rel="alternate" hreflang="en-US" href="${routeUrl}"`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="en-GB" href="[^"]*"/,
    `<link rel="alternate" hreflang="en-GB" href="${routeUrl}"`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="en-AU" href="[^"]*"/,
    `<link rel="alternate" hreflang="en-AU" href="${routeUrl}"`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*"/,
    `<link rel="alternate" hreflang="x-default" href="${routeUrl}"`
  );

  return out;
}

let created = 0;

for (const route of allRoutes) {
  // Handle paginated routes like /blog/page/2
  const blogPageMatch = route.match(/^\/blog\/page\/(\d+)$/);
  const pageNum = blogPageMatch ? blogPageMatch[1] : null;

  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });

  // Find meta from static routes or blog
  const slug = !pageNum && route.startsWith('/blog/') ? route.replace('/blog/', '') : null;
  let meta;
  if (pageNum) {
    meta = {
      title: `Blog — Page ${pageNum} | TooStamply`,
      description: 'Guides, tutorials, and best practices for QR codes, email signatures, color palettes, invoices, and CSS gradients.',
      type: 'Blog',
    };
  } else if (slug) {
    // Prefer the real post record from blogPosts.ts; fall back to the hardcoded
    // blogMeta map, then to nothing. This keeps titles, descriptions, and
    // published/modified dates in sync with the actual content.
    const post = blogBySlug.get(slug);
    if (post) {
      meta = {
        title: `${post.title} | TooStamply`,
        description: post.description,
        type: 'BlogPosting',
        datePublished: `${post.date}T00:00:00+00:00`,
        dateModified: `${post.updatedAt ?? post.date}T00:00:00+00:00`,
      };
    } else {
      meta = blogMeta[slug] ? { ...blogMeta[slug], type: 'BlogPosting' } : null;
    }
  } else {
    meta = routeMeta[route] || null;
  }

  const html = injectMeta(indexHtml, meta, route);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  created++;
}

// Also create a 404.html for hosting platforms (Netlify, Vercel, Cloudflare Pages)
const notFoundHtml = injectMeta(indexHtml, {
  title: 'Page Not Found | TooStamply',
  description: 'The page you are looking for does not exist. Browse our free tools for developers and designers.',
  type: 'WebPage',
}, '/404');
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);

// Also generate homepage (/) with proper JSON-LD and body content
const homepageMeta = {
  title: 'TooStamply — Free QR Code Generator, Email Signature Maker & More',
  description: 'Free online tools: QR code generator with logo, email signature maker, color palette extractor, invoice generator, and CSS gradient editor. No signup, no watermarks, 100% browser-based.',
  ogTitle: 'TooStamply — Free Online Tools for Developers & Designers',
  ogDescription: 'Free QR code generator, email signature maker, color palette extractor, invoice generator, and CSS gradient tool — no signup, no watermarks, 100% browser-based.',
  type: 'WebSite',
};
// Pass '/' so staticBodyContent['/'] is found; canonical is handled as special case below
const homepageHtml = injectMeta(indexHtml, homepageMeta, '/')
  // Homepage canonical should be without trailing slash
  .replace(
    `<link rel="canonical" href="${BASE}/"`,
    `<link rel="canonical" href="${BASE}"`
  )
  .replace(
    `<meta property="og:url" content="${BASE}/"`,
    `<meta property="og:url" content="${BASE}"`
  );
fs.writeFileSync(path.join(distDir, 'index.html'), homepageHtml);

// ── Auto-generate sitemap.xml from allRoutes ──
const PRIORITY_MAP = {
  '/': '1.0',
  '/signatures': '0.9', '/qr': '0.9', '/palette': '0.9', '/invoice': '0.9', '/gradient': '0.9',
  '/email-signature-generator': '0.9', '/free-email-signature': '0.9',
  '/invoice-generator': '0.9', '/qr-scanner': '0.9', '/bulk-qr-code-generator': '0.9',
};

function routePriority(r) {
  if (PRIORITY_MAP[r]) return PRIORITY_MAP[r];
  // Tiered priority so Google spends limited crawl budget on money pages first
  // rather than treating every URL as equally important.
  if (r.startsWith('/color/')) return '0.4';              // thin utility pages
  if (r.startsWith('/gradient/web-gradients/')) return '0.4';
  if (r.startsWith('/blog/page/')) return '0.4';          // paginated index pages
  if (r.startsWith('/qr-code-for/')) return '0.7';        // use-case landing pages
  if (r.startsWith('/blog/')) return '0.7';               // individual blog posts
  return '0.8';                                           // core tool/guide pages
}

function routeChangefreq(r) {
  if (r === '/' || ['/qr', '/signatures', '/palette', '/invoice', '/gradient'].includes(r)) return 'weekly';
  // Thin programmatic pages rarely change — say so, so Google recrawls them less.
  if (r.startsWith('/color/') || r.startsWith('/gradient/web-gradients/')) return 'yearly';
  return 'monthly';
}

const sitemapUrls = [
  // Root
  '/',
  // Static core routes (ordered for readability)
  ...staticRoutes,
  // QR use-case landing pages
  ...qrUseCasePaths,
  // Color utility pages
  ...colorPaths,
  // Web gradient detail pages
  ...webGradientPaths,
  // Blog posts
  ...blogRoutes,
  // Paginated blog pages
  ...blogPageRoutes,
  // AI discovery files
].filter((v, i, a) => a.indexOf(v) === i); // deduplicate

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(route => `  <url>
    <loc>${BASE}${route}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${routeChangefreq(route)}</changefreq>
    <priority>${routePriority(route)}</priority>
  </url>`).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);
// Also sync to public/ so it's committed alongside source
fs.writeFileSync(path.resolve(__dirname, '../public/sitemap.xml'), sitemapXml);
console.log(`✓ sitemap.xml generated with ${sitemapUrls.length} URLs`);

console.log(`✓ Prerendered ${created} routes + 404.html into dist/`);
