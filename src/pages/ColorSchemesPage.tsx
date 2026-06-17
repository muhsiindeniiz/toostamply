import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Color Schemes Guide',
  description:
    'Complete guide to color schemes — complementary, analogous, monochromatic, triadic, tetradic, and split-complementary. Browse 8 ready-made color combinations with HEX codes and learn how to choose the right color scheme for any project.',
  url: 'https://www.toostamply.com/color-schemes',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    '6 color scheme types explained with examples',
    '8 ready-made color palettes with HEX codes',
    'How to choose a color scheme guide',
    'Dedicated monochromatic and analogous scheme sections',
    'No signup required',
  ],
  provider: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
};

const jsonLdArticle = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Color Schemes — Complete Guide to Color Combinations',
  description: 'Complete guide to color schemes — complementary, analogous, monochromatic, triadic, split-complementary and tetradic. Browse 8 ready-made color combinations with HEX codes. Learn how to choose the right color scheme for any project.',
  image: 'https://www.toostamply.com/toostamply-og.png',
  datePublished: '2025-01-01',
  dateModified: '2026-04-05',
  author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
  publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/color-schemes' },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is a color scheme?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A color scheme is a structured selection of colors chosen to work together harmoniously. Color schemes are based on the relationships between hues on the color wheel — complementary, analogous, triadic, monochromatic, and others. A well-chosen color scheme creates visual consistency, communicates brand personality, and guides the viewer\'s attention.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the most common color combinations?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The most common color combinations follow established harmony rules: complementary (opposite colors like blue and orange), analogous (adjacent colors like blue, teal, and green), triadic (three evenly spaced colors like red, yellow, and blue), and monochromatic (shades of a single hue). For branding, neutral palettes with a single accent color are extremely popular — for example, deep navy, white, and gold.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a monochromatic color scheme?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A monochromatic color scheme uses variations of a single hue — achieved by adjusting the lightness (adding white to create tints), darkness (adding black to create shades), or saturation (adding gray to create tones). Because all colors share the same underlying hue, monochromatic schemes feel cohesive and elegant. They are widely used in luxury branding, minimalist UI, and photography portfolios.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between analogous and monochromatic color schemes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A monochromatic scheme uses only variations of one hue (changing lightness and saturation), while an analogous scheme uses multiple adjacent hues on the color wheel. Monochromatic palettes are simpler and more unified; analogous palettes offer more variety while still feeling harmonious. Both schemes have low contrast and are good for calm, sophisticated designs.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I choose a color scheme for my brand?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Start by defining your brand personality — energetic brands often use triadic or complementary schemes; calm, trustworthy brands lean toward monochromatic or analogous palettes. Consider your industry: tech brands gravitate toward blues, food brands toward warm reds and yellows. Apply the 60-30-10 rule: 60% dominant color, 30% secondary, 10% accent. Test your palette in context — see how it looks on backgrounds, buttons, and text before committing.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are complementary colors?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Complementary colors are pairs of hues that sit directly opposite each other on the color wheel, 180° apart. They create maximum contrast and visual tension — making both colors appear more vivid when placed side by side. The classic complementary pairs are red/green, blue/orange, and yellow/violet.',
      },
    },
  ],
};

const schemeTypes = [
  {
    name: 'Complementary',
    desc: 'Two colors positioned directly opposite each other on the color wheel (180° apart). This pairing produces the highest possible contrast — each color makes the other appear more saturated and vivid.',
    examples: [{ colors: ['#FF0000', '#00CC00'], labels: ['Red', 'Green'] }, { colors: ['#0000FF', '#FF7F00'], labels: ['Blue', 'Orange'] }],
    useCase: 'Call-to-action buttons, logo design, sports branding, alert states in UI, bold editorial headers.',
    tip: 'Use one color for 70–80% of the composition and reserve the complement for small, punchy accents.',
  },
  {
    name: 'Analogous',
    desc: 'Three to five colors that sit adjacent to each other on the color wheel, typically within a 30–90° arc. These colors share underlying hue characteristics, making the palette feel naturally cohesive.',
    examples: [{ colors: ['#0000FF', '#0066FF', '#00CCFF'], labels: ['Blue', 'Azure', 'Sky'] }],
    useCase: 'Landscape photography, backgrounds, nature-inspired design, serene UI, interior design.',
    tip: 'Choose one dominant hue and let the adjacent colors support it. Avoid equal proportions.',
  },
  {
    name: 'Triadic',
    desc: 'Three colors evenly distributed around the color wheel at 120° intervals. Triadic schemes are vibrant and visually balanced, though they require careful management to avoid feeling chaotic.',
    examples: [{ colors: ['#FF0000', '#FFFF00', '#0000FF'], labels: ['Red', 'Yellow', 'Blue'] }],
    useCase: 'Playful brands, children\'s products, bold marketing materials, energetic illustrations.',
    tip: 'Let one color dominate and use the other two sparingly as accents to maintain balance.',
  },
  {
    name: 'Split-Complementary',
    desc: 'A base color plus the two colors on either side of its complement. Provides strong contrast similar to complementary pairs, but feels less harsh — a more beginner-friendly choice.',
    examples: [{ colors: ['#0000FF', '#FFBF00', '#FF4000'], labels: ['Blue', 'Yel-Orange', 'Red-Orange'] }],
    useCase: 'Editorial design, product packaging, web landing pages, infographics.',
    tip: 'A great "safer" substitute for complementary pairs when you want contrast without the visual tension.',
  },
  {
    name: 'Tetradic / Square',
    desc: 'Four colors evenly spaced at 90° intervals around the color wheel. This is the richest and most complex color scheme, offering lots of color variety but requiring careful balance to avoid overwhelming the viewer.',
    examples: [{ colors: ['#FF0000', '#FFFF00', '#00CC00', '#0000FF'], labels: ['Red', 'Yellow', 'Green', 'Blue'] }],
    useCase: 'Complex illustrations, fashion design, home décor, game UI, rich editorial layouts.',
    tip: 'Pick one dominant color and use the other three progressively less — or stick to two and use the remaining two as accents.',
  },
  {
    name: 'Monochromatic',
    desc: 'Multiple shades, tints, and tones derived from a single hue by adjusting lightness and saturation. The result is the most cohesive and visually unified type of color scheme.',
    examples: [{ colors: ['#0D47A1', '#1976D2', '#42A5F5', '#E3F2FD'], labels: ['Deep', 'Mid', 'Light', 'Pale'] }],
    useCase: 'Luxury and premium brands, minimalist design, photography portfolios, elegant UI, annual reports.',
    tip: 'Ensure sufficient contrast between shades for accessibility — light text on light backgrounds fails WCAG contrast checks.',
  },
];

const popularPalettes = [
  { name: 'Ocean Breeze', colors: ['#006994', '#4FC3F7', '#E0F7FA', '#FFFFFF'] },
  { name: 'Sunset', colors: ['#FF6B35', '#F7931E', '#FFD700', '#FF1744'] },
  { name: 'Forest', colors: ['#1B5E20', '#388E3C', '#A5D6A7', '#F1F8E9'] },
  { name: 'Elegant', colors: ['#212121', '#424242', '#9E9E9E', '#FFFFFF'] },
  { name: 'Berry', colors: ['#880E4F', '#C2185B', '#F48FB1', '#FCE4EC'] },
  { name: 'Tropical', colors: ['#00796B', '#26A69A', '#80CBC4', '#FFD54F'] },
  { name: 'Corporate', colors: ['#1565C0', '#1976D2', '#42A5F5', '#E3F2FD'] },
  { name: 'Earth', colors: ['#4E342E', '#795548', '#BCAAA4', '#EFEBE9'] },
];

export default function ColorSchemesPage() {
  return (
    <>
      <Helmet>
        <title>Color Schemes — Complementary, Analogous, Monochromatic &amp; More | TooStamply</title>
        <meta
          name="description"
          content="Complete guide to color schemes — complementary, analogous, monochromatic, triadic, split-complementary & tetradic. Browse 8 ready-made color combinations with HEX codes. Learn how to choose the right color scheme for any project."
        />
        <meta
          name="keywords"
          content="color schemes, color combinations, analogous color scheme, monochromatic scheme, monochromatic color scheme, complementary colors, triadic color scheme, color selector hex, color theory, color palette, color harmony"
        />
        <link rel="canonical" href="https://www.toostamply.com/color-schemes" />
        <meta property="og:title" content="Color Schemes — Complementary, Analogous, Monochromatic & More | TooStamply" />
        <meta
          property="og:description"
          content="Complete guide to every color scheme type with ready-made palettes and HEX codes. Build better designs with the right color combinations."
        />
        <meta property="og:url" content="https://www.toostamply.com/color-schemes" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdArticle)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Hero */}
      <section className="text-center py-16 px-4 border-b bg-muted/20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 max-w-4xl mx-auto">
          Color Schemes — Complete Guide to Color Combinations
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          From complementary to monochromatic, every color scheme explained with examples, HEX codes, and practical
          guidance. Build palettes that look intentional and work across every medium.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/palette">
            <Button size="lg" className="rounded-full px-8">
              Generate a Palette
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
          <Link to="/color-wheel">
            <Button size="lg" variant="outline" className="rounded-full px-8">
              Explore the Color Wheel
            </Button>
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-20">

        {/* What is a color scheme */}
        <section>
          <h2 className="text-2xl font-bold mb-4">What Is a Color Scheme?</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            A color scheme is a deliberate selection of colors chosen to work together in a visual composition. Rather
            than picking colors randomly, designers use color theory — specifically the relationships between hues on the
            color wheel — to build palettes that feel cohesive, balanced, and purposeful.
          </p>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Color schemes matter because color is one of the first things the human eye processes. A consistent, well-
            chosen scheme communicates brand personality before a single word is read. It guides attention, creates
            hierarchy, evokes emotion, and differentiates your design from competitors.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            There are six foundational color scheme types, each built on a specific geometric relationship on the color
            wheel: complementary, analogous, triadic, split-complementary, tetradic, and monochromatic. Understanding
            all six gives you a complete toolkit for any design challenge.
          </p>
        </section>

        {/* 6 Core Color Scheme Types */}
        <section>
          <h2 className="text-2xl font-bold mb-2">The 6 Core Color Scheme Types</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Each scheme type has a different visual character, contrast level, and set of ideal use cases. Here is a
            detailed breakdown of all six.
          </p>
          <div className="space-y-8">
            {schemeTypes.map((scheme, index) => (
              <div key={scheme.name} className="border rounded-xl overflow-hidden">
                <div className="p-5 bg-muted/20 border-b">
                  <div className="flex items-start gap-4 flex-wrap sm:flex-nowrap">
                    <div className="flex-shrink-0">
                      <div className="flex gap-1">
                        {scheme.examples[0].colors.map((color, ci) => (
                          <div
                            key={ci}
                            className="rounded-md border shadow-sm"
                            style={{ backgroundColor: color, width: 40, height: 40 }}
                            title={scheme.examples[0].labels[ci]}
                          />
                        ))}
                      </div>
                      <div className="flex gap-1 mt-1">
                        {scheme.examples[0].labels.map((label, li) => (
                          <div key={li} className="text-center" style={{ width: 40 }}>
                            <span className="text-xs text-muted-foreground" style={{ fontSize: '10px' }}>{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">
                        {index + 1}. {scheme.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{scheme.desc}</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Best use cases: </span>
                    <span className="text-muted-foreground">{scheme.useCase}</span>
                  </div>
                  <div>
                    <span className="font-medium">Pro tip: </span>
                    <span className="text-muted-foreground">{scheme.tip}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Color Combinations */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Popular Color Combinations</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            These 8 ready-made color palettes are proven combinations that work across web design, branding, print, and
            UI. Each is a 4-color palette with HEX codes you can copy and use immediately.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {popularPalettes.map((palette) => (
              <div key={palette.name} className="border rounded-xl overflow-hidden">
                <div className="flex h-16">
                  {palette.colors.map((color) => (
                    <div
                      key={color}
                      className="flex-1 border-r last:border-r-0"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="p-3">
                  <div className="font-semibold text-sm mb-2">{palette.name}</div>
                  <div className="flex gap-2 flex-wrap">
                    {palette.colors.map((color) => (
                      <code key={color} className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">
                        {color}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Want to generate your own?{' '}
            <Link to="/palette" className="text-primary hover:underline font-medium">
              Try the free palette generator
            </Link>
            {' '}— thousands of curated palettes with one-click HEX copy.
          </p>
        </section>

        {/* How to Choose a Color Scheme */}
        <section>
          <h2 className="text-2xl font-bold mb-2">How to Choose a Color Scheme</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            There is no single "correct" color scheme — the right choice depends on your brand, audience, and medium.
            This practical framework will guide you to the right decision every time.
          </p>
          <div className="space-y-5">
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold mb-2">Step 1 — Define your brand personality</h3>
              <p className="text-sm text-muted-foreground">
                Is your brand energetic and bold? A triadic or complementary scheme works well. Is it calm, professional,
                and trustworthy? Analogous or monochromatic palettes signal reliability. Is it luxurious and premium?
                Monochromatic schemes with deep, rich tones communicate exclusivity. Map your personality to a harmony
                type before choosing any specific colors.
              </p>
            </div>
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold mb-2">Step 2 — Consider your audience and industry</h3>
              <p className="text-sm text-muted-foreground">
                Color associations vary by culture and industry. Technology brands gravitate toward blue (trust,
                intelligence). Food brands lean warm — red and yellow stimulate appetite. Healthcare favors clean white
                with blue or green accents (cleanliness, safety). Finance uses navy, dark green, or gold (stability,
                prosperity). Knowing your industry conventions helps you decide when to follow them and when to break
                them deliberately.
              </p>
            </div>
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold mb-2">Step 3 — Apply the 60-30-10 Rule</h3>
              <p className="text-sm text-muted-foreground">
                The 60-30-10 rule is the most reliable formula for balanced color compositions. Use your dominant color
                for 60% of the composition — large backgrounds, primary surfaces. Your secondary color takes 30% —
                cards, sidebars, secondary text. Your accent color (often the most saturated or contrasting hue) gets
                just 10% — buttons, icons, highlights, calls to action. This keeps the design from feeling chaotic
                while still providing visual interest.
              </p>
            </div>
            <div className="border rounded-xl p-5 bg-muted/20">
              <h3 className="font-semibold mb-2">Step 4 — Test in context and check contrast</h3>
              <p className="text-sm text-muted-foreground">
                Never finalize a color scheme in isolation. Apply it to actual layouts, buttons, and text to see how it
                performs. Check that text on colored backgrounds meets WCAG AA contrast requirements (4.5:1 for normal
                text, 3:1 for large text). Test in both light and dark modes if your design supports them. The best
                palette on an abstract swatch board may behave completely differently in a real interface.
              </p>
            </div>
          </div>
        </section>

        {/* Monochromatic Color Scheme — dedicated section */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Monochromatic Color Scheme</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            A monochromatic color scheme uses a single base hue and creates an entire palette by varying its lightness
            and saturation. Tints are created by adding white to the base color. Shades are created by adding black.
            Tones are created by adding gray. The result is a family of colors that look unmistakably related —
            producing a deeply cohesive visual experience.
          </p>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Monochromatic schemes are the go-to choice for luxury brands, premium editorial layouts, and minimal UI
            because they signal confidence and intentionality. They avoid the risk of clashing colors entirely.
            The challenge is ensuring sufficient contrast between shades for usability and accessibility.
          </p>

          <h3 className="font-semibold mb-4">Example: Monochromatic Blue Scheme</h3>
          <div className="border rounded-xl overflow-hidden mb-4">
            <div className="flex h-20">
              {[
                { hex: '#0D47A1', label: 'Deep Blue' },
                { hex: '#1976D2', label: 'Mid Blue' },
                { hex: '#42A5F5', label: 'Light Blue' },
                { hex: '#E3F2FD', label: 'Pale Blue' },
              ].map((c) => (
                <div key={c.hex} className="flex-1 flex flex-col justify-end border-r last:border-r-0" style={{ backgroundColor: c.hex }}>
                </div>
              ))}
            </div>
            <div className="flex divide-x text-center text-xs">
              {[
                { hex: '#0D47A1', label: 'Deep Blue' },
                { hex: '#1976D2', label: 'Mid Blue' },
                { hex: '#42A5F5', label: 'Light Blue' },
                { hex: '#E3F2FD', label: 'Pale Blue' },
              ].map((c) => (
                <div key={c.hex} className="flex-1 py-2">
                  <div className="font-medium text-foreground">{c.label}</div>
                  <div className="font-mono text-muted-foreground">{c.hex}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border rounded-xl p-5 bg-muted/20">
            <h4 className="font-semibold mb-2">When to use a monochromatic color scheme</h4>
            <ul className="text-sm text-muted-foreground space-y-1.5 list-disc list-inside">
              <li>Luxury and premium brand identities — the restraint signals sophistication</li>
              <li>Minimalist web and app interfaces where the UI should not compete with content</li>
              <li>Photography portfolios where backgrounds should enhance, not distract from, the images</li>
              <li>Annual reports and corporate presentations that need a polished, authoritative look</li>
              <li>Any design where you want guaranteed color harmony without risk of clashing hues</li>
            </ul>
          </div>
        </section>

        {/* Analogous Color Scheme — dedicated section */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Analogous Color Scheme</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            An analogous color scheme selects colors that sit next to each other on the color wheel — typically within a
            30–90° arc. Because neighboring hues naturally blend into each other (think of a rainbow or a sunset), an
            analogous palette always feels natural and visually comfortable.
          </p>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Unlike monochromatic schemes that use only one hue, analogous palettes introduce subtle variation while
            maintaining harmony. This makes them slightly more dynamic than monochromatic choices while still avoiding
            the high contrast of complementary pairings. They work especially well for organic, natural, or
            emotionally warm designs.
          </p>

          <div className="space-y-4">
            {[
              {
                name: 'Cool Analogous — Ocean',
                colors: [{ hex: '#0D47A1', label: 'Navy' }, { hex: '#006994', label: 'Teal' }, { hex: '#00ACC1', label: 'Cyan' }, { hex: '#B2EBF2', label: 'Ice' }],
              },
              {
                name: 'Warm Analogous — Sunset',
                colors: [{ hex: '#BF360C', label: 'Deep Red' }, { hex: '#E64A19', label: 'Orange-Red' }, { hex: '#FF7043', label: 'Coral' }, { hex: '#FFCCBC', label: 'Peach' }],
              },
              {
                name: 'Natural Analogous — Forest',
                colors: [{ hex: '#1B5E20', label: 'Deep Green' }, { hex: '#2E7D32', label: 'Forest' }, { hex: '#388E3C', label: 'Leaf' }, { hex: '#C8E6C9', label: 'Mint' }],
              },
            ].map((group) => (
              <div key={group.name} className="border rounded-xl overflow-hidden">
                <div className="flex h-14">
                  {group.colors.map((c) => (
                    <div key={c.hex} className="flex-1 border-r last:border-r-0" style={{ backgroundColor: c.hex }} />
                  ))}
                </div>
                <div className="flex divide-x text-center text-xs">
                  {group.colors.map((c) => (
                    <div key={c.hex} className="flex-1 py-2">
                      <div className="font-medium text-foreground">{c.label}</div>
                      <div className="font-mono text-muted-foreground">{c.hex}</div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t bg-muted/10">
                  <span className="text-xs font-medium">{group.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Panel */}
        <section className="border rounded-2xl p-8 bg-muted/20 text-center">
          <h2 className="text-2xl font-bold mb-3">Build Your Color Scheme</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Use TooStamply's free palette generator to create any of these color scheme types. Copy HEX codes, explore
            thousands of curated palettes, or upload an image to extract its colors.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/palette">
              <Button size="lg" className="rounded-full px-8">
                Browse Palettes
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/color-wheel">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Learn the Color Wheel
              </Button>
            </Link>
          </div>
        </section>

        {/* Related links */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Related Color Tools &amp; Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { to: '/color-wheel', label: 'Color Wheel Guide', desc: 'How to read a color wheel, complementary pairs, and all harmony types explained visually.' },
              { to: '/palette', label: 'Color Palette Browser', desc: 'Thousands of curated palettes with one-click HEX, RGB, and HSL copy.' },
              { to: '/color-palette-generator', label: 'Palette Generator', desc: 'Generate custom palettes from any starting color — export to CSS, Tailwind, and more.' },
              { to: '/pastel-color-palette', label: 'Pastel Palettes', desc: 'Soft, muted pastel color palettes for elegant and approachable designs.' },
              { to: '/blue-color-palette', label: 'Blue Color Palettes', desc: 'Curated shades of blue — navy, sky, teal, royal, cobalt, and more with HEX codes.' },
              { to: '/green-color-palette', label: 'Green Color Palettes', desc: 'Every shade of green — forest, mint, lime, sage, emerald — ready to copy.' },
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
          <h2 className="text-2xl font-bold text-center mb-8">Color Schemes FAQ</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              {
                q: 'What is a color scheme?',
                a: "A color scheme is a structured selection of colors chosen to work together harmoniously. Color schemes are based on the relationships between hues on the color wheel — complementary, analogous, triadic, monochromatic, and others. A well-chosen color scheme creates visual consistency, communicates brand personality, and guides the viewer's attention.",
              },
              {
                q: 'What are the most common color combinations?',
                a: 'The most common color combinations follow established harmony rules: complementary (opposite colors like blue and orange), analogous (adjacent colors like blue, teal, and green), triadic (three evenly spaced colors like red, yellow, and blue), and monochromatic (shades of a single hue). For branding, neutral palettes with a single accent color are extremely popular — for example, deep navy, white, and gold.',
              },
              {
                q: 'What is a monochromatic color scheme?',
                a: 'A monochromatic color scheme uses variations of a single hue — achieved by adjusting the lightness (adding white to create tints), darkness (adding black to create shades), or saturation (adding gray to create tones). Because all colors share the same underlying hue, monochromatic schemes feel cohesive and elegant. They are widely used in luxury branding, minimalist UI, and photography portfolios.',
              },
              {
                q: 'What is the difference between analogous and monochromatic color schemes?',
                a: 'A monochromatic scheme uses only variations of one hue (changing lightness and saturation), while an analogous scheme uses multiple adjacent hues on the color wheel. Monochromatic palettes are simpler and more unified; analogous palettes offer more variety while still feeling harmonious. Both schemes have low contrast and are good for calm, sophisticated designs.',
              },
              {
                q: 'How do I choose a color scheme for my brand?',
                a: 'Start by defining your brand personality — energetic brands often use triadic or complementary schemes; calm, trustworthy brands lean toward monochromatic or analogous palettes. Consider your industry: tech brands gravitate toward blues, food brands toward warm reds and yellows. Apply the 60-30-10 rule: 60% dominant color, 30% secondary, 10% accent. Test your palette in context — see how it looks on backgrounds, buttons, and text before committing.',
              },
              {
                q: 'What are complementary colors?',
                a: 'Complementary colors are pairs of hues that sit directly opposite each other on the color wheel, 180° apart. They create maximum contrast and visual tension — making both colors appear more vivid when placed side by side. The classic complementary pairs are red/green, blue/orange, and yellow/violet.',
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
          <h2 className="text-2xl font-bold mb-3">Ready to Build Your Color Scheme?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            TooStamply's free palette tools give you everything you need — from a full color wheel reference to a
            palette generator and thousands of curated combinations with HEX codes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/palette">
              <Button size="lg" className="rounded-full px-8">
                Open Palette Generator
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/color-wheel">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Explore the Color Wheel
              </Button>
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
