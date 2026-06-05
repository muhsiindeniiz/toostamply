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
    title: 'Free QR Code Generator — Custom Logo, Colors & Shapes (No Signup)',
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
    title: 'How to Add an Email Signature in Gmail — Step-by-Step Guide (2026) | TooStamply',
    description: 'Add a professional HTML email signature to Gmail in 3 steps. Free signature generator included. Works with Gmail web and mobile. Complete step-by-step instructions for Gmail signatures.',
    ogTitle: 'How to Add an Email Signature in Gmail (2026 Guide) | TooStamply',
    ogDescription: 'Add a professional HTML signature to Gmail in 3 steps. Free signature generator included.',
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
    title: 'How to Create a Custom QR Code — Logo, Colors, Shapes & Frames (Free, 2026)',
    description: 'Step-by-step guide to creating custom QR codes. Add your logo, choose branded colors, pick dot shapes, and add decorative frames. Free QR code generator — no signup, no watermark, PNG & SVG download.',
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
    title: '30+ Professional Email Signature Examples — Copy & Paste for Gmail & Outlook (2026)',
    description: 'Real professional email signature examples for business, students, teachers, freelancers, and executives. Copy-ready HTML templates. See what works and why. Free email signature generator included.',
  },
  'how-to-create-email-signature-outlook': {
    title: 'How to Create an Email Signature in Outlook — Step-by-Step 2026 (All Versions)',
    description: 'Step-by-step guide to creating a professional email signature in Outlook. Covers Outlook 365, Outlook desktop (Windows & Mac), and Outlook web app. Free HTML signature generator included.',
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
];

const blogRoutes = Object.keys(blogMeta).map((slug) => `/blog/${slug}`);

// Paginated blog pages (9 posts per page)
const POSTS_PER_PAGE = 9;
const totalBlogPages = Math.ceil(Object.keys(blogMeta).length / POSTS_PER_PAGE);
const blogPageRoutes = [];
for (let p = 2; p <= totalBlogPages; p++) {
  blogPageRoutes.push(`/blog/page/${p}`);
}

const allRoutes = [...staticRoutes, ...blogRoutes, ...blogPageRoutes];

// ── JSON-LD generators ──
function buildJsonLd(meta, route) {
  const url = `${BASE}${route}`;
  const headline = meta.title.replace(/ \| TooStamply$/, '');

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
    datePublished: meta.datePublished || '2026-01-01T00:00:00+00:00',
    dateModified: meta.dateModified || meta.datePublished || '2026-01-01T00:00:00+00:00',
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

// ── Generate ──
function injectMeta(html, meta, route) {
  let out = html;
  if (meta) {
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`);
    out = out.replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${meta.description}"`
    );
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
    out = out.replace(
      '</head>',
      `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`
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
  } else {
    meta = routeMeta[route] || (slug && { ...blogMeta[slug], type: 'BlogPosting' }) || null;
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

// Also update the root index.html with the font preload (for / route served by Vercel)
fs.writeFileSync(path.join(distDir, 'index.html'), indexHtml);

// ── Auto-generate sitemap.xml from allRoutes ──
const TODAY = new Date().toISOString().split('T')[0];

const PRIORITY_MAP = {
  '/': '1.0',
  '/signatures': '0.9', '/qr': '0.9', '/palette': '0.9', '/invoice': '0.9', '/gradient': '0.9',
  '/email-signature-generator': '0.9', '/free-email-signature': '0.9',
  '/invoice-generator': '0.9', '/qr-scanner': '0.9', '/bulk-qr-code-generator': '0.9',
};

function routePriority(r) {
  if (PRIORITY_MAP[r]) return PRIORITY_MAP[r];
  if (r.startsWith('/blog/page/') || r === '/blog') return '0.6';
  return '0.8';
}

function routeChangefreq(r) {
  if (['/'].includes(r) || ['/qr', '/signatures', '/palette', '/invoice', '/gradient'].includes(r)) return 'weekly';
  return 'monthly';
}

const sitemapUrls = [
  // Root
  '/',
  // Static core routes (ordered for readability)
  ...staticRoutes,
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
  <url>
    <loc>${BASE}/llms.txt</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>${BASE}/llms-full.txt</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);
// Also sync to public/ so it's committed alongside source
fs.writeFileSync(path.resolve(__dirname, '../public/sitemap.xml'), sitemapXml);
console.log(`✓ sitemap.xml generated with ${sitemapUrls.length + 2} URLs`);

console.log(`✓ Prerendered ${created} routes + 404.html into dist/`);
