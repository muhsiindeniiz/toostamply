import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TooStamply Color Palette Generator',
    description: seoData.colorPaletteGenerator.description,
    url: seoData.colorPaletteGenerator.canonical,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      'Extract color palette from any image',
      '4 extraction algorithms (dominant, vibrant, muted, balanced)',
      'Full shade scales 50–900',
      '9 export formats including Tailwind CSS, SCSS, CSS Variables',
      'WCAG contrast checker',
      'No signup required',
      'Free forever',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a color palette generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A color palette generator is a tool that creates harmonious sets of colors for use in design, web development, and branding projects. TooStamply\'s generator extracts colors directly from uploaded images, producing beautiful palettes with a single click.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I create a color palette from an image?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your image to TooStamply\'s color palette generator, choose an extraction algorithm, set the number of colors (2–12), and the tool instantly extracts a harmonious palette with HEX, RGB, and HSL values for each color.',
        },
      },
      {
        '@type': 'Question',
        name: 'What export formats does the color palette generator support?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'TooStamply exports to 9 formats: Tailwind CSS v3 and v4, CSS Custom Properties, SCSS variables, Bootstrap overrides, Flutter MaterialColor, React Native StyleSheet, SwiftUI Color, and JSON. All include full 50–900 shade scales.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is this color palette generator free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. TooStamply is 100% free with no signup, no watermark, and no limits. All features including image upload, color extraction, shade generation, WCAG checking, and all 9 export formats are completely free.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the best color palette generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'TooStamply is one of the best free color palette generators because it works from images, provides 4 extraction algorithms, generates full shade scales, includes a WCAG accessibility checker, and exports to 9 developer-ready formats — all without signup.',
        },
      },
    ],
  },
];

const seasonalPalettes = [
  { to: '/spring-color-palette', name: 'Spring', desc: 'Cherry blossom, mint, sky blue, daffodil yellow', colors: ['#FFB7C5', '#98E4C2', '#87CEEB', '#FFD700', '#E6CCFF'] },
  { to: '/summer-color-palette', name: 'Summer', desc: 'Ocean blue, coral, turquoise, sunshine yellow', colors: ['#006994', '#FF6B6B', '#40E0D0', '#FFD700', '#FC6C85'] },
  { to: '/autumn-color-palette', name: 'Autumn', desc: 'Rust orange, golden yellow, forest green, burgundy', colors: ['#B7410E', '#DAA520', '#228B22', '#800020', '#FF7518'] },
  { to: '/winter-color-palette', name: 'Winter', desc: 'Icy blue, snow white, deep navy, crimson red', colors: ['#A5F2F3', '#FFFAFA', '#1C2951', '#DC143C', '#C0C0C0'] },
  { to: '/soft-autumn-color-palette', name: 'Soft Autumn', desc: 'Warm muted earth tones — terracotta, sage, dusty rose', colors: ['#C4956A', '#8B7355', '#9CAF88', '#D4A5A5', '#C9B99A'] },
  { to: '/warm-autumn-color-palette', name: 'Warm Autumn', desc: 'Terracotta, burnt orange, copper, amber', colors: ['#C4704F', '#CC5500', '#8B6914', '#B87333', '#FFBF00'] },
  { to: '/deep-autumn-color-palette', name: 'Deep Autumn', desc: 'Rich earthy warmth — burnt sienna, olive, chocolate', colors: ['#8B4513', '#6B7C35', '#3D2B1F', '#8B6914', '#556B2F'] },
  { to: '/soft-summer-color-palette', name: 'Soft Summer', desc: 'Cool dusty mutes — lavender, blush, sage', colors: ['#B8A9C9', '#D4A5B5', '#9FB8B8', '#C8B8D4', '#B5C4C1'] },
  { to: '/deep-winter-color-palette', name: 'Deep Winter', desc: 'Bold high-contrast — true red, navy, emerald', colors: ['#CC0000', '#003366', '#006633', '#660099', '#F0F0F0'] },
  { to: '/pastel-color-palette', name: 'Pastel', desc: 'Soft light tones — pink, blue, mint, lavender', colors: ['#FFB3C6', '#AEC6E8', '#B5EAD7', '#E6CCFF', '#FFDAC1'] },
];

const colorPalettes = [
  { to: '/blue-color-palette', name: 'Blue Color Palette', desc: 'Navy, royal, sky, cobalt, teal', color: '#2563EB' },
  { to: '/green-color-palette', name: 'Green Color Palette', desc: 'Sage, forest, emerald, olive, mint', color: '#16A34A' },
  { to: '/pink-color-palette', name: 'Pink Color Palette', desc: 'Hot pink, blush, baby pink, dusty rose', color: '#FF69B4' },
  { to: '/color-schemes', name: 'Color Schemes', desc: 'Complementary, analogous, monochromatic', color: '#8B5CF6' },
  { to: '/color-wheel', name: 'Color Wheel', desc: 'Find complementary & opposite colors', color: '#F59E0B' },
];

export default function ColorPaletteGeneratorPage() {
  return (
    <>
      <Helmet>
        <title>{seoData.colorPaletteGenerator.title}</title>
        <meta name="description" content={seoData.colorPaletteGenerator.description} />
        <meta name="keywords" content={seoData.colorPaletteGenerator.keywords} />
        <link rel="canonical" href={seoData.colorPaletteGenerator.canonical} />
        <meta property="og:title" content={seoData.colorPaletteGenerator.ogTitle} />
        <meta property="og:description" content={seoData.colorPaletteGenerator.ogDescription} />
        <meta property="og:url" content={seoData.colorPaletteGenerator.canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Color Palette Generator
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Create beautiful color palettes from any image. Extract dominant colors, generate
            full shade scales, check WCAG contrast, and export to Tailwind CSS, SCSS, and 7 more formats.
            Free, no signup.
          </p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open Color Palette Generator &rarr;
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">No signup &middot; No watermark &middot; Free forever</p>
        </div>

        {/* Feature highlights */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center">Everything You Need in One Palette Generator</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Image Upload', body: 'Upload JPG, PNG, WebP, GIF, SVG, or paste a URL. Any image becomes a perfect palette.' },
              { title: '4 Algorithms', body: 'Dominant, Vibrant, Muted, Balanced — each one extracts a completely different palette from the same image.' },
              { title: 'Full Shade Scales', body: 'Every extracted color gets a full 50–900 shade scale, ready for Tailwind, Material, or any design system.' },
              { title: '9 Export Formats', body: 'Tailwind v3/v4, CSS Variables, SCSS, Bootstrap, Flutter, React Native, SwiftUI, JSON.' },
              { title: 'WCAG Checker', body: 'Built-in accessibility checker automatically tests your palette for AA and AAA contrast compliance.' },
              { title: 'Color Roles', body: 'Auto-assigned roles (primary, secondary, accent, background, surface, text) with manual override.' },
              { title: 'Mockup Preview', body: 'See your palette applied to a realistic UI mockup on desktop and mobile before exporting.' },
              { title: 'No Signup', body: 'No account, no email, no credit card. Open the tool and start extracting immediately.' },
              { title: 'Free Forever', body: 'All features are free with no usage limits, no watermarks, and no expiry.' },
            ].map(({ title, body }) => (
              <div key={title} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to use */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">How to Use the Color Palette Generator</h2>
          <ol className="space-y-5">
            {[
              { title: 'Upload your image', body: 'Drag and drop any photo, logo, or artwork onto the upload zone. Or paste an image URL to extract colors from a remote image.' },
              { title: 'Choose extraction settings', body: 'Set how many colors to extract (2–12) and pick an algorithm. Dominant gives you the most common colors. Vibrant gives the most saturated ones. Muted gives earthy tones. Balanced gives a mix.' },
              { title: 'Review and edit your palette', body: 'Click any color swatch to edit it manually. Reassign color roles by clicking the role badge next to each color. Remove unwanted colors or add new ones.' },
              { title: 'Check accessibility', body: 'The WCAG contrast checker automatically tests your primary/background and text/surface pairings. Aim for 4.5:1 (AA) or 7:1 (AAA) for text.' },
              { title: 'Preview in a UI mockup', body: 'Switch to the mockup preview to see how your palette looks applied to a real interface. Toggle between desktop and mobile views.' },
              { title: 'Export your code', body: 'Choose from 9 export formats and copy the generated code. Drop it directly into your project — no modifications needed.' },
            ].map(({ title, body }, i) => (
              <li key={title} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <div className="font-semibold mb-0.5">{title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Seasonal palettes */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Seasonal Color Palettes</h2>
          <p className="text-muted-foreground mb-6">Explore curated color palettes based on color analysis seasons. Find your palette with HEX codes.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {seasonalPalettes.map(({ to, name, desc, colors }) => (
              <Link key={to} to={to} className="group rounded-xl border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all">
                {/* Color swatches */}
                <div className="flex gap-1.5 mb-3">
                  {colors.map((c) => (
                    <div key={c} className="h-8 flex-1 rounded" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <div className="font-semibold text-sm group-hover:text-primary transition-colors">{name}</div>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                <span className="mt-2 inline-block text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">View palette &rarr;</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Color-named palettes */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2">Color Palettes by Color</h2>
          <p className="text-muted-foreground mb-6">Browse all shades of a specific color with HEX codes and color combinations.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {colorPalettes.map(({ to, name, desc, color }) => (
              <Link key={to} to={to} className="group flex items-center gap-4 rounded-xl border bg-card p-5 hover:border-primary/40 transition-all">
                <div className="w-12 h-12 rounded-lg flex-shrink-0" style={{ backgroundColor: color }} />
                <div>
                  <div className="font-semibold text-sm group-hover:text-primary transition-colors">{name}</div>
                  <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Export formats */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">9 Developer-Ready Export Formats</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { format: 'Tailwind CSS v3', detail: 'tailwind.config.js with extend.colors object' },
              { format: 'Tailwind CSS v4', detail: '@theme block with CSS custom properties' },
              { format: 'CSS Custom Properties', detail: ':root { --color-primary: #… }' },
              { format: 'SCSS Variables', detail: '$primary: #…; $primary-50: #…' },
              { format: 'Bootstrap', detail: '$theme-colors override map' },
              { format: 'Flutter', detail: 'MaterialColor with swatch map' },
              { format: 'React Native', detail: 'StyleSheet.create color constants' },
              { format: 'SwiftUI', detail: 'Color extension with hex initializer' },
              { format: 'JSON', detail: 'Structured palette with all shades and values' },
            ].map(({ format, detail }) => (
              <div key={format} className="rounded-lg border p-4">
                <div className="font-semibold text-sm mb-0.5">{format}</div>
                <p className="text-xs text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Guide links */}
        <section className="mb-16 rounded-xl border bg-card p-8">
          <h2 className="text-xl font-bold mb-4">Color Palette Guides</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link to="/color-palette-from-image" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Color Palette from Image</span>
              <span className="text-xs text-muted-foreground">Full guide to extracting colors from photos</span>
            </Link>
            <Link to="/tailwind-color-palette-generator" className="group flex flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 transition-colors">
              <span className="font-medium group-hover:text-primary transition-colors">Tailwind CSS Color Palette Guide</span>
              <span className="text-xs text-muted-foreground">Generate custom Tailwind colors from images</span>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Color Palette Generator — FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: 'What is a color palette generator?',
                a: 'A color palette generator is a tool that creates harmonious sets of colors for design, web development, and branding. TooStamply\'s generator extracts colors directly from uploaded images using advanced algorithms, producing beautiful palettes instantly.',
              },
              {
                q: 'How do I create a color palette from an image?',
                a: 'Upload any image to TooStamply\'s color palette generator. Select an extraction algorithm and the number of colors. The tool instantly extracts a palette with HEX, RGB, and HSL values, full shade scales, and color roles — ready to export.',
              },
              {
                q: 'What is the best free color palette generator?',
                a: 'TooStamply is one of the best free color palette generators because it works from images, offers 4 algorithms, generates 50–900 shade scales, includes a WCAG checker, and exports to 9 formats. No signup, no limits, no cost.',
              },
              {
                q: 'Can I generate a random color palette?',
                a: 'Yes. You can add random colors to your palette using the "Add Color" button. TooStamply also lets you shuffle color roles randomly to explore different combinations from your extracted palette.',
              },
              {
                q: 'What color formats does it export?',
                a: 'TooStamply exports HEX, RGB, and HSL values for every color, plus full shade scales. Framework exports include Tailwind CSS v3 and v4, CSS Variables, SCSS, Bootstrap, Flutter, React Native, SwiftUI, and JSON.',
              },
              {
                q: 'Does the color palette generator work for web design?',
                a: 'Yes. The palette generator is specifically designed for web designers and developers. You can extract colors from any source image, check WCAG contrast accessibility, and export directly to CSS, Tailwind, or SCSS — all in one workflow.',
              },
              {
                q: 'Can I use the palettes commercially?',
                a: 'Yes. All generated palettes and exported code are yours to use freely in any project — personal or commercial — without attribution.',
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
          <h2 className="text-2xl font-bold mb-3">Create Your Color Palette Now</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Upload any image and generate a beautiful, developer-ready color palette in seconds. Free, no signup.
          </p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open Free Color Palette Generator &rarr;
          </Link>
        </section>
      </div>
    </>
  );
}
