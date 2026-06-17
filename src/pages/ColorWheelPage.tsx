import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Color Wheel — Color Schemes & Color Combinations',
  description:
    'Free color wheel tool — explore all color schemes: complementary, analogous, triadic, monochromatic, and split-complementary. Find opposite colors on the color wheel, build color combinations, and generate HEX codes instantly.',
  url: 'https://www.toostamply.com/color-wheel',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    '12-color wheel reference',
    'Complementary color pairs with HEX codes',
    'Analogous, triadic, split-complementary, tetradic, and monochromatic schemes',
    'Color selector with one-click HEX copy',
    'No signup required',
  ],
  provider: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
};

const jsonLdArticle = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Color Wheel — Color Schemes, Complementary & Analogous Colors',
  description: 'Explore the color wheel and all color schemes: complementary, analogous, triadic, monochromatic, and split-complementary. Find opposite colors, color combinations, and get HEX codes instantly.',
  image: 'https://www.toostamply.com/toostamply-og.png',
  datePublished: '2025-01-01',
  dateModified: '2026-04-05',
  author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
  publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/color-wheel' },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are complementary colors?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Complementary colors are pairs of colors that sit directly opposite each other on the color wheel, separated by 180°. When placed next to each other they create the strongest possible contrast, making each color appear more vibrant. Classic complementary pairs include red and green, blue and orange, and yellow and violet.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are opposite colors on the color wheel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Opposite colors on the color wheel are the same as complementary colors — colors that are 180° apart on the wheel. For example, red is opposite green, blue is opposite orange, and yellow is opposite violet. These pairings produce maximum color contrast and are widely used in design, art, and branding for visual impact.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is an analogous color scheme?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'An analogous color scheme uses colors that are adjacent to each other on the color wheel — typically 2 to 5 colors within a 30–90° arc. Because these colors share a common hue, they feel harmonious and natural. Examples include blue, blue-green, and green, or red, red-orange, and orange. Analogous schemes are ideal for backgrounds, nature-inspired designs, and serene compositions.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a triadic color scheme?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A triadic color scheme uses three colors evenly spaced 120° apart on the color wheel. The primary triad (red, yellow, blue) is the most familiar. Triadic schemes are vibrant and balanced — each color retains its identity while creating visual tension. To keep them from feeling chaotic, designers typically use one color as the dominant tone and the other two as accents.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I find HEX codes for my colors?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use TooStamply\'s free palette generator at toostamply.com/palette. You can generate palettes from scratch, upload an image to extract colors, or browse curated palettes. Every color swatch shows its HEX, RGB, and HSL values, and you can copy HEX codes with one click.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a color selector?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A color selector (or color picker) is a tool that lets you choose a specific color and get its exact HEX, RGB, or HSL value. Color selectors are built into most design applications. TooStamply\'s palette generator doubles as a color selector — choose any color and instantly see its HEX code for use in CSS, Tailwind, Figma, or any other design tool.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a monochromatic color scheme?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A monochromatic color scheme (also called monochrome colour scheme) uses multiple shades, tints, and tones of a single hue. It creates a cohesive, elegant aesthetic because all colors share the same base hue. Monochromatic schemes are popular in minimalist design, luxury branding, and editorial layouts. For example, a monochromatic blue scheme might include navy, royal blue, sky blue, and pale blue.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are color combinations?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Color combinations are sets of two or more colors chosen to work together in a design. The most effective color combinations are based on color wheel relationships: complementary pairs (red + green), analogous groups (blue + blue-green + green), triadic sets (red + yellow + blue), or monochromatic shades of one hue. TooStamply\'s palette generator helps you create and export perfect color combinations from any source image.',
      },
    },
  ],
};

const colorRing = [
  { name: 'Red', bg: '#FF0000', text: 'white' },
  { name: 'Orange', bg: '#FF7F00', text: 'white' },
  { name: 'Yellow', bg: '#FFFF00', text: '#333' },
  { name: 'Yellow-Green', bg: '#7FFF00', text: '#333' },
  { name: 'Green', bg: '#00CC00', text: 'white' },
  { name: 'Blue-Green', bg: '#00CC7F', text: 'white' },
  { name: 'Blue', bg: '#0000FF', text: 'white' },
  { name: 'Blue-Violet', bg: '#4B0082', text: 'white' },
  { name: 'Violet', bg: '#8B00FF', text: 'white' },
  { name: 'Red-Violet', bg: '#CC0066', text: 'white' },
  { name: 'Red', bg: '#FF0000', text: 'white' },
  { name: 'Red-Orange', bg: '#FF4000', text: 'white' },
];

const harmonies = [
  {
    name: 'Complementary',
    desc: 'Two colors directly opposite on the color wheel (180° apart). Creates the highest contrast and most vivid pairing. Use for call-to-action buttons, highlights, and anywhere you want maximum visual impact.',
    when: 'Logos, CTAs, sports branding',
  },
  {
    name: 'Analogous',
    desc: 'Three to five colors that sit adjacent on the color wheel within a 30–60° range. Feels harmonious, serene, and natural because the colors share underlying hues.',
    when: 'Landscapes, backgrounds, calm UI',
  },
  {
    name: 'Triadic',
    desc: 'Three colors evenly spaced at 120° intervals around the wheel. Vibrant and energetic while remaining balanced. Typically one color dominates and the other two serve as accents.',
    when: 'Playful brands, children\'s design, bold marketing',
  },
  {
    name: 'Split-Complementary',
    desc: 'A base color plus the two colors adjacent to its complement. Provides strong visual contrast like complementary pairs, but with less tension — a safer choice for beginners.',
    when: 'Editorial design, product packaging',
  },
  {
    name: 'Tetradic / Square',
    desc: 'Four colors evenly spaced at 90° intervals, forming a rectangle or square on the wheel. Rich and complex — requires careful balance so no single color overwhelms the others.',
    when: 'Complex illustrations, fashion, home décor',
  },
  {
    name: 'Monochromatic',
    desc: 'Multiple shades, tints, and tones of the same hue. Cohesive and polished — great for minimalist or elegant aesthetics where unity matters more than contrast.',
    when: 'Luxury brands, editorial layouts, minimal UI',
  },
];

const complementaryPairs = [
  { a: { name: 'Red', hex: '#FF0000' }, b: { name: 'Green', hex: '#00FF00' } },
  { a: { name: 'Blue', hex: '#0000FF' }, b: { name: 'Orange', hex: '#FF7F00' } },
  { a: { name: 'Yellow', hex: '#FFFF00' }, b: { name: 'Violet', hex: '#8B00FF' } },
  { a: { name: 'Teal', hex: '#008080' }, b: { name: 'Coral', hex: '#FF4040' } },
  { a: { name: 'Navy', hex: '#000080' }, b: { name: 'Gold', hex: '#FFD700' } },
  { a: { name: 'Purple', hex: '#800080' }, b: { name: 'Lime', hex: '#80FF00' } },
];

export default function ColorWheelPage() {
  return (
    <>
      <Helmet>
        <title>Color Wheel — Color Schemes, Complementary &amp; Analogous Colors | TooStamply</title>
        <meta
          name="description"
          content="Explore the color wheel and all color schemes: complementary, analogous, triadic, monochromatic, and split-complementary. Find opposite colors, color combinations, and get HEX codes instantly with the free color selector."
        />
        <meta
          name="keywords"
          content="color wheel, color schemes, color combinations, complementary color wheel, opposite colors on color wheel, color selector, color selector hex, analogous color scheme, monochromatic scheme, monochrome colour scheme, color harmony, color theory, color picker, hex color codes"
        />
        <link rel="canonical" href="https://www.toostamply.com/color-wheel" />
        <meta property="og:title" content="Color Wheel — Color Schemes, Complementary Colors & Color Combinations | TooStamply" />
        <meta
          property="og:description"
          content="Learn complementary, analogous, triadic, and monochromatic color schemes. Find opposite colors on the color wheel, color combinations, and HEX codes. Free color selector."
        />
        <meta property="og:url" content="https://www.toostamply.com/color-wheel" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdArticle)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Hero */}
      <section className="text-center py-16 px-4 border-b bg-muted/20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 max-w-4xl mx-auto">
          Color Wheel — Color Schemes, Combinations &amp; Complementary Colors
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          The color wheel is the foundation of all color schemes and color combinations. Use it to find complementary colors,
          discover opposite colors, explore analogous and monochromatic schemes, and get exact HEX codes for any color in seconds.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/palette">
            <Button size="lg" className="rounded-full px-8">
              Open Color Selector
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
          <Link to="/color-schemes">
            <Button size="lg" variant="outline" className="rounded-full px-8">
              Browse Color Schemes
            </Button>
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-20">

        {/* What is a color wheel */}
        <section>
          <h2 className="text-2xl font-bold mb-4">What Is a Color Wheel?</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            A color wheel is a circular diagram that organizes colors by their relationships to one another. Invented by
            Sir Isaac Newton in 1666, the wheel places hues in a spectrum that loops from red through orange, yellow,
            green, blue, indigo, and violet — and back to red. This circular arrangement makes it easy to see which
            colors harmonize, which contrast, and which blend naturally.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Designers, artists, and developers rely on the color wheel every day to build palettes that feel intentional.
            Whether you are choosing a brand color scheme, styling a website, or picking paint for a room, the color wheel
            gives you a principled framework for every decision.
          </p>
        </section>

        {/* How to read a color wheel */}
        <section>
          <h2 className="text-2xl font-bold mb-2">How to Read a Color Wheel</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            The color wheel is divided into three categories of hues. Understanding these layers is the first step to
            building any color scheme.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold text-lg mb-2">Primary Colors</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Red, yellow, and blue cannot be created by mixing other colors. They are the building blocks of every other hue.
              </p>
              <div className="flex gap-3">
                {[{ bg: '#FF0000', label: 'Red' }, { bg: '#FFFF00', label: 'Yellow' }, { bg: '#0000FF', label: 'Blue' }].map((c) => (
                  <div key={c.label} className="text-center">
                    <div className="w-12 h-12 rounded-full border shadow-sm mx-auto" style={{ backgroundColor: c.bg }} />
                    <span className="text-xs text-muted-foreground mt-1 block">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold text-lg mb-2">Secondary Colors</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Mix two primaries together and you get a secondary color: orange (red + yellow), green (yellow + blue), violet (blue + red).
              </p>
              <div className="flex gap-3">
                {[{ bg: '#FF7F00', label: 'Orange' }, { bg: '#00CC00', label: 'Green' }, { bg: '#8B00FF', label: 'Violet' }].map((c) => (
                  <div key={c.label} className="text-center">
                    <div className="w-12 h-12 rounded-full border shadow-sm mx-auto" style={{ backgroundColor: c.bg }} />
                    <span className="text-xs text-muted-foreground mt-1 block">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold text-lg mb-2">Tertiary Colors</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Mix a primary with an adjacent secondary to get a tertiary: red-orange, yellow-orange, yellow-green, blue-green, blue-violet, red-violet.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { bg: '#FF4000', label: 'Red-Orange' },
                  { bg: '#FFBF00', label: 'Yel-Orange' },
                  { bg: '#7FFF00', label: 'Yel-Green' },
                  { bg: '#00CC7F', label: 'Blue-Green' },
                  { bg: '#4B0082', label: 'Blue-Violet' },
                  { bg: '#CC0066', label: 'Red-Violet' },
                ].map((c) => (
                  <div key={c.label} className="text-center">
                    <div className="w-9 h-9 rounded-full border shadow-sm mx-auto" style={{ backgroundColor: c.bg }} />
                    <span className="text-xs text-muted-foreground mt-1 block" style={{ fontSize: '10px' }}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Color ring visual */}
          <div>
            <h3 className="font-semibold mb-4 text-center">The 12-Color Ring</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {colorRing.map((c, i) => (
                <div key={`${c.name}-${i}`} className="text-center">
                  <div
                    className="w-14 h-14 rounded-full border-2 border-white shadow-md mx-auto flex items-center justify-center"
                    style={{ backgroundColor: c.bg }}
                  />
                  <span className="text-xs text-muted-foreground mt-1 block">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Color Harmony Types */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Color Harmony Types</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Color harmony describes the relationship between colors that makes a palette feel pleasing and intentional.
            Each harmony type uses a specific geometric pattern on the color wheel to select its colors.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {harmonies.map((h) => (
              <div key={h.name} className="border rounded-xl p-5 bg-muted/20 flex flex-col gap-2">
                <h3 className="font-semibold text-base">{h.name}</h3>
                <p className="text-sm text-muted-foreground flex-1">{h.desc}</p>
                <p className="text-xs text-muted-foreground border-t pt-2 mt-1">
                  <span className="font-medium">Best for:</span> {h.when}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Complementary Colors — most detailed */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Complementary Colors — Opposite Colors on the Color Wheel</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Complementary colors are pairs of colors that sit exactly opposite each other on the color wheel — 180° apart.
            When placed side by side, each color makes the other appear more vivid and saturated. This phenomenon, called
            simultaneous contrast, is why red berries on a green plant look so striking, or why blue sky over orange
            sunset sand feels so dramatic.
          </p>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            In design, complementary pairs work best when one color dominates (roughly 70–80% of the composition) and the
            other serves as a high-impact accent. Using them in equal measure can feel jarring or overly busy.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {complementaryPairs.map((pair) => (
              <div key={pair.a.hex} className="border rounded-xl overflow-hidden">
                <div className="flex h-24">
                  <div className="flex-1" style={{ backgroundColor: pair.a.hex }} />
                  <div className="flex-1" style={{ backgroundColor: pair.b.hex }} />
                </div>
                <div className="flex text-center text-xs font-mono divide-x">
                  <div className="flex-1 py-2 px-1">
                    <div className="font-semibold text-foreground">{pair.a.name}</div>
                    <div className="text-muted-foreground">{pair.a.hex}</div>
                  </div>
                  <div className="text-muted-foreground self-center px-1 py-2 text-base font-bold">↔</div>
                  <div className="flex-1 py-2 px-1">
                    <div className="font-semibold text-foreground">{pair.b.name}</div>
                    <div className="text-muted-foreground">{pair.b.hex}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border rounded-xl p-5 bg-muted/20">
            <h3 className="font-semibold mb-2">How to Use Complementary Colors in Practice</h3>
            <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
              <li>Use one color for large areas (background, hero) and its complement for small accents (buttons, links, icons).</li>
              <li>Desaturate one or both colors to reduce tension — muted versions of complements feel sophisticated rather than harsh.</li>
              <li>In data visualization, complementary pairs are ideal for distinguishing between two competing datasets.</li>
              <li>Avoid using 100% saturated complementary pairs in equal proportions — the vibration effect causes eye strain.</li>
            </ul>
          </div>
        </section>

        {/* Color Selector section */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Color Selector — Find Your HEX Code</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            A color selector lets you browse, pick, and export exact color values — most commonly as a HEX code for use
            in CSS, design tools like Figma or Adobe XD, or Tailwind CSS. TooStamply's palette generator is a powerful
            color selector: choose from thousands of curated colors, generate palettes with one click, or upload an image
            and extract the colors directly from it.
          </p>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Every color in TooStamply shows its HEX, RGB, and HSL values. Click any swatch to copy the code instantly.
            No account required — open the tool and start selecting colors right away.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/palette">
              <Button size="lg" className="rounded-full px-8">
                Open Color Selector
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/color-palette-generator">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Color Palette Generator
              </Button>
            </Link>
          </div>
        </section>

        {/* Internal nav */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Explore More Color Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { to: '/color-schemes', label: 'Color Schemes Guide', desc: 'Deep dive into complementary, analogous, monochromatic, and more — with ready-made palettes.' },
              { to: '/color-palette-generator', label: 'Color Palette Generator', desc: 'Generate beautiful, export-ready color palettes from any starting hue.' },
              { to: '/palette', label: 'Browse Palettes', desc: 'Thousands of curated palettes with HEX, RGB, and HSL codes. One-click copy.' },
              { to: '/pastel-color-palette', label: 'Pastel Color Palettes', desc: 'Soft, muted pastel colors for elegant, approachable designs.' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="border rounded-xl p-5 hover:border-primary transition-colors block">
                <h3 className="font-semibold mb-1">{link.label}</h3>
                <p className="text-sm text-muted-foreground">{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-8">Color Wheel FAQ</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              {
                q: 'What are complementary colors?',
                a: 'Complementary colors are pairs of colors that sit directly opposite each other on the color wheel, separated by 180°. When placed next to each other they create the strongest possible contrast, making each color appear more vibrant. Classic complementary pairs include red and green, blue and orange, and yellow and violet.',
              },
              {
                q: 'What are opposite colors on the color wheel?',
                a: 'Opposite colors on the color wheel are the same as complementary colors — colors that are 180° apart on the wheel. For example, red is opposite green, blue is opposite orange, and yellow is opposite violet. These pairings produce maximum color contrast and are widely used in design, art, and branding for visual impact.',
              },
              {
                q: 'What is an analogous color scheme?',
                a: 'An analogous color scheme uses colors that are adjacent to each other on the color wheel — typically 2 to 5 colors within a 30–90° arc. Because these colors share a common hue, they feel harmonious and natural. Examples include blue, blue-green, and green, or red, red-orange, and orange. Analogous schemes are ideal for backgrounds, nature-inspired designs, and serene compositions.',
              },
              {
                q: 'What is a triadic color scheme?',
                a: 'A triadic color scheme uses three colors evenly spaced 120° apart on the color wheel. The primary triad (red, yellow, blue) is the most familiar. Triadic schemes are vibrant and balanced — each color retains its identity while creating visual tension. To keep them from feeling chaotic, designers typically use one color as the dominant tone and the other two as accents.',
              },
              {
                q: 'How do I find HEX codes for my colors?',
                a: "Use TooStamply's free palette generator at toostamply.com/palette. You can generate palettes from scratch, upload an image to extract colors, or browse curated palettes. Every color swatch shows its HEX, RGB, and HSL values, and you can copy HEX codes with one click.",
              },
              {
                q: 'What is a color selector?',
                a: "A color selector (or color picker) is a tool that lets you choose a specific color and get its exact HEX, RGB, or HSL value. Color selectors are built into most design applications. TooStamply's palette generator doubles as a color selector — choose any color and instantly see its HEX code for use in CSS, Tailwind, Figma, or any other design tool.",
              },
              {
                q: 'What is a monochromatic color scheme?',
                a: 'A monochromatic color scheme (monochrome colour scheme) uses multiple shades, tints, and tones of a single hue. It creates a cohesive, elegant aesthetic because all colors share the same base hue. Monochromatic schemes are popular in minimalist design, luxury branding, and editorial layouts. For example, a monochromatic blue scheme might include navy, royal blue, sky blue, and pale blue.',
              },
              {
                q: 'What are color combinations?',
                a: "Color combinations are sets of two or more colors chosen to work together in a design. The most effective color combinations are based on color wheel relationships: complementary pairs (red + green), analogous groups (blue + blue-green + green), triadic sets (red + yellow + blue), or monochromatic shades of one hue. TooStamply's palette generator helps you create and export perfect color combinations from any source image.",
              },
            ].map((item) => (
              <details key={item.q} className="border rounded-lg p-4 group">
                <summary className="font-medium cursor-pointer list-none flex justify-between items-center">
                  {item.q}
                  <span className="text-muted-foreground group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center py-8 border-t">
          <h2 className="text-2xl font-bold mb-3">Start Building Your Color Palette</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Use TooStamply's free color selector to explore harmonies, find HEX codes, and export your palette for any
            project — no signup required.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/palette">
              <Button size="lg" className="rounded-full px-8">
                Open Color Selector
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/color-schemes">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Browse Color Schemes
              </Button>
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
