import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoData } from '@/lib/seoData';

const swatches = [
  { hex: '#B8A9C9', name: 'Soft Lavender', description: 'Cool muted purple — the defining color of soft summer' },
  { hex: '#9FB8B8', name: 'Dusty Blue', description: 'Grayed cool blue — calm and sophisticated' },
  { hex: '#D4A5B5', name: 'Blush Pink', description: 'Cool, muted rose — soft and elegant' },
  { hex: '#B5C4C1', name: 'Sage Gray', description: 'Cool sage with a gray undertone — grounding and neutral' },
  { hex: '#C8B8D4', name: 'Muted Mauve', description: 'Cool gray-purple — quiet and refined' },
  { hex: '#A8B8C8', name: 'Powder Blue', description: 'Light, hazy blue — airy and serene' },
  { hex: '#C4B5B8', name: 'Rose Gray', description: 'Cool dusty pink-gray — versatile soft summer neutral' },
  { hex: '#8FA8A8', name: 'Steel Teal', description: 'Deep, muted teal-blue — a grounding cool accent' },
  { hex: '#D4C4CC', name: 'Dusty Rose Blush', description: 'Pale cool pink — the lightest soft summer tone' },
];

const faq = [
  {
    q: 'What is the soft summer color palette?',
    a: 'The soft summer color palette is a set of cool, muted, and dusty tones with low contrast and low saturation. It includes soft lavender, dusty blue, blush pink, sage gray, muted mauve, and powder blue. All colors have a cool, grayed-down quality — elegant and refined without being vivid.',
  },
  {
    q: 'What colors are in the soft summer palette?',
    a: 'Soft summer colors include: Soft Lavender #B8A9C9, Dusty Blue #9FB8B8, Blush Pink #D4A5B5, Sage Gray #B5C4C1, Muted Mauve #C8B8D4, Powder Blue #A8B8C8, Rose Gray #C4B5B8, Steel Teal #8FA8A8, Dusty Rose Blush #D4C4CC.',
  },
  {
    q: 'What colors go with soft summer?',
    a: 'Soft summer colors pair best with other cool, muted tones. The most successful combinations are: dusty blue + blush pink + sage gray, lavender + powder blue + rose gray, and muted mauve + steel teal + dusty blush. Avoid warm colors (orange, golden yellow, camel) and vivid colors — they overwhelm the palette. Use soft charcoal instead of black.',
  },
  {
    q: 'What colors to wear for soft summer?',
    a: 'Soft summer clothing colors: tops in soft lavender, dusty blue, powder blue, blush pink, and rose gray. Bottoms in sage gray, muted mauve, soft greige, and dusty blue. Outerwear in dusty blue, cool gray, and muted lavender. Accessories in silver, soft lavender, and dusty rose. Avoid black (too harsh), warm oranges, coral, and vivid saturated colors.',
  },
  {
    q: 'What is the difference between soft summer and cool summer?',
    a: 'Soft summer and cool summer are closely related. Cool summer (also called true summer or light summer) can have slightly more contrast and slightly more saturation. Soft summer is the most muted version — the softest, dustiest, and lowest contrast of all the summer sub-seasons.',
  },
  {
    q: 'What is the difference between soft summer and soft autumn?',
    a: 'Both are muted and low-contrast, but soft summer is cool-toned (blue/pink base) while soft autumn is warm-toned (yellow/orange base). Soft summer colors feel crisp and misty; soft autumn colors feel earthy and hazy. If warm, earthy tones suit you more, you are likely soft autumn. If cool, dusty tones suit you more, you are likely soft summer.',
  },
  {
    q: 'Is the soft summer palette good for wedding colors?',
    a: 'Yes — the soft summer palette is one of the most popular wedding color choices worldwide. Dusty blue bridesmaids, blush pink florals, lavender accents, and sage green foliage are classic wedding palette staples that photograph beautifully in natural light and feel timeless and elegant.',
  },
  {
    q: 'What makeup colors suit soft summer?',
    a: 'Soft summer makeup: foundations with pink or neutral undertones, muted dusty rose or mauve-pink blush, cool eyeshadows (lavender, soft blue-gray, dusty taupe), and dusty rose or muted berry lip colors. Avoid warm bronzers, coral lips, and warm gold eyeshadows — these clash with soft summer\'s cool muted base.',
  },
  {
    q: 'Can soft summers wear black?',
    a: 'Black is generally too harsh and high-contrast for soft summer. Better alternatives: soft charcoal (#4A4A52), deep slate navy (#3A4A58), or deep dusty plum (#4A3D52). These dark anchors provide contrast without overwhelming the palette\'s delicate quality. Near-black in a cool-toned muted version works better than pure black.',
  },
  {
    q: 'What hair colors work for soft summer?',
    a: 'For soft summer coloring, ideal hair colors include: ash blonde, cool medium brown, light ash brown, and dusty/cool dark blonde. Colors to avoid: golden highlights, warm red, copper, caramel, and brassy tones — these clash with soft summer\'s cool undertone. If coloring artificially, look for shades labeled "ash," "cool," or "iridescent."',
  },
  {
    q: 'What metals and jewelry suit soft summer?',
    a: 'Soft summer\'s best metals are silver, white gold, rose gold (the muted warm-pink version, not bright gold), and pewter/antique silver. Avoid yellow gold and bright copper — they are too warm and vivid. Best gemstones: rose quartz, aquamarine, grey pearl, moonstone, amethyst, and labradorite.',
  },
  {
    q: 'How do I create a soft summer color palette from an image?',
    a: 'Upload an image with cool, muted tones — coastal photography, misty landscapes, or soft floral arrangements — to TooStamply\'s Color Palette Generator. Use the "Muted" algorithm to extract desaturated, cool-toned colors. The result will closely match the soft summer aesthetic.',
  },
];

export default function SoftSummerColorPalettePage() {
  const title = seoData.softSummerColorPalette.title;
  const description = seoData.softSummerColorPalette.description;
  const canonical = seoData.softSummerColorPalette.canonical;
  const ogTitle = seoData.softSummerColorPalette.ogTitle;
  const ogDescription = seoData.softSummerColorPalette.ogDescription;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Soft Summer Color Palette',
      description,
      image: 'https://www.toostamply.com/toostamply-og.png',
      datePublished: '2026-04-05',
      dateModified: '2026-04-05',
      author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
      publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={seoData.softSummerColorPalette.keywords} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd[0])}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd[1])}</script>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">Soft Summer Color Palette</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-6">
            The soft summer color palette is cool, muted, and delicately dusty. Think soft lavender, dusty blue,
            blush pink, muted mauve, and sage gray — the colors of a misty summer day at the coast. Everything is
            toned down, elegant, and effortlessly refined.
          </p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Generate Your Own Palette &rarr;
          </Link>
        </div>

        {/* Swatches */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Soft Summer HEX Codes & Color Swatches</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {swatches.map(({ hex, name, description }) => (
              <div key={hex} className="rounded-xl border bg-card overflow-hidden">
                <div className="h-24 w-full" style={{ backgroundColor: hex }} />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{name}</span>
                    <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded">{hex}</code>
                  </div>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Palette strip */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Full Palette Overview</h2>
          <div className="flex h-16 rounded-xl overflow-hidden">
            {swatches.map(({ hex, name }) => (
              <div key={hex} className="flex-1 group relative" style={{ backgroundColor: hex }} title={`${name}: ${hex}`}>
                <div className="absolute inset-0 flex items-end justify-center pb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-mono bg-black/60 text-white px-1 rounded">{hex}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Characteristics */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Palette Characteristics</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              'Cool undertones (blue, pink, or gray base)',
              'Low to medium value — light to medium depth',
              'Muted saturation — all colors are grayed down, never vivid',
              'Low contrast — colors blend softly into each other',
              'Dusty and hazy — like a watercolor painting',
              'Refined and quiet — never loud or dramatic',
            ].map((char) => (
              <li key={char} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5 shrink-0">✓</span>
                {char}
              </li>
            ))}
          </ul>
        </section>

        {/* Am I a Soft Summer? — KEY MISSING SECTION vs competitors */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Am I a Soft Summer? How to Identify Your Season</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Soft summer is one of 12 seasonal color analysis types. You are likely a soft summer if your natural
            coloring has these features:
          </p>
          <div className="grid gap-4 sm:grid-cols-3 mb-6">
            {[
              {
                label: 'Skin',
                detail: 'Cool or neutral undertone — pink, rosy, or beige-pink. Skin may have a translucent or porcelain quality. Rarely tans deeply; may flush pink easily.',
              },
              {
                label: 'Eyes',
                detail: 'Soft, muted, and cool — gray-blue, gray-green, soft hazel, or blue-gray. Eyes tend to have a hazy or clouded quality rather than bright clarity.',
              },
              {
                label: 'Hair',
                detail: 'Cool ash tones — light ash brown, cool medium brown, ash blonde, or dark blonde with no golden/warm highlights. Often described as "mousy" naturally.',
              },
            ].map(({ label, detail }) => (
              <div key={label} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold mb-2">{label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <div className="bg-muted/40 rounded-lg p-5 text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">The Draping Test:</strong> Hold a soft lavender (#B8A9C9) and
            a warm terracotta fabric near your face in natural light. If the lavender makes your skin look clear,
            bright, and healthy — and the terracotta makes you look sallow or tired — you are likely a soft summer.
            Low contrast between your features (hair, eyes, skin all similar in depth) is another strong indicator.
          </div>
        </section>

        {/* Colors to Avoid — KEY MISSING SECTION */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Colors to Avoid for Soft Summer</h2>
          <p className="text-muted-foreground mb-5 leading-relaxed">
            These color types clash with soft summer's cool, muted quality and will make the palette feel discordant:
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { type: 'Warm oranges & golden yellows', reason: 'Too warm — directly opposite to soft summer\'s cool undertone' },
              { type: 'Pure black (#000000)', reason: 'Too high-contrast and harsh — use soft charcoal or dark slate navy instead' },
              { type: 'Pure white (#FFFFFF)', reason: 'Slightly too stark — use off-white, ivory, or soft cream instead' },
              { type: 'Vivid / saturated colors', reason: 'Bright red, electric blue, vivid green — too much intensity overwhelms the muted palette' },
              { type: 'Coral & peach', reason: 'Too warm and orange-tinted — even "soft" corals lean warm' },
              { type: 'Camel, tan, warm beige', reason: 'Too warm and yellow-toned — opt for cool greige or warm-neutral in its most muted form' },
              { type: 'Warm browns (chocolate, caramel)', reason: 'Too warm and earthy — the domain of soft autumn, not soft summer' },
              { type: 'Yellow gold jewelry', reason: 'Warm metal clashes with cool undertone — choose silver, white gold, or rose gold' },
            ].map(({ type, reason }) => (
              <div key={type} className="flex gap-3 rounded-lg border bg-card p-4">
                <span className="text-red-400 mt-0.5 shrink-0 text-sm">✗</span>
                <div>
                  <p className="font-medium text-sm">{type}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{reason}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Season Comparisons — KEY MISSING SECTION */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Soft Summer vs. Similar Seasons</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 pr-4 font-semibold">Season</th>
                  <th className="text-left py-3 pr-4 font-semibold">Undertone</th>
                  <th className="text-left py-3 pr-4 font-semibold">Saturation</th>
                  <th className="text-left py-3 pr-4 font-semibold">Depth</th>
                  <th className="text-left py-3 font-semibold">Contrast</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { season: 'Soft Summer ← You', undertone: 'Cool', sat: 'Low — very muted', depth: 'Light–medium', contrast: 'Low', bold: true },
                  { season: 'True Summer', undertone: 'Cool', sat: 'Low–medium', depth: 'Light–medium', contrast: 'Medium', bold: false },
                  { season: 'Light Summer', undertone: 'Cool', sat: 'Low', depth: 'Very light', contrast: 'Low', bold: false },
                  { season: 'Soft Autumn', undertone: 'Warm', sat: 'Low — muted', depth: 'Light–medium', contrast: 'Low', bold: false },
                  { season: 'True Spring', undertone: 'Warm', sat: 'High — vivid', depth: 'Light', contrast: 'Medium–high', bold: false },
                  { season: 'Deep Winter', undertone: 'Cool', sat: 'High — vivid', depth: 'Deep', contrast: 'Very high', bold: false },
                ].map(({ season, undertone, sat, depth, contrast, bold }) => (
                  <tr key={season} className={bold ? 'bg-primary/5 font-medium' : ''}>
                    <td className="py-2.5 pr-4">{season}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{undertone}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{sat}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{depth}</td>
                    <td className="py-2.5 text-muted-foreground">{contrast}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">When to Use the Soft Summer Palette</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Beauty & Wellness Brands', body: 'Soft summer tones feel luxurious and calm. Perfect for skincare, spa, yoga, and mindfulness brands.' },
              { title: 'Wedding Design', body: 'Dusty blue, blush, lavender, and sage are among the most popular wedding color palettes worldwide. They photograph beautifully in natural light.' },
              { title: 'Web & UI Design', body: 'Creates soft, elegant interfaces. Ideal for lifestyle blogs, portfolio sites, and feminine brand identities.' },
              { title: 'Interior Design', body: 'Soft summer colors work beautifully in bedrooms, nurseries, and bathrooms with soft linen and natural light.' },
              { title: 'Fashion & Personal Styling', body: 'The soft summer season wears muted, dusty, and cool colors — blush, lavender, dusty blue, and mauve.' },
              { title: 'Stationery & Print', body: 'Cool dusty tones print beautifully and feel premium on matte or textured papers.' },
            ].map(({ title, body }) => (
              <div key={title} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Color combinations */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Soft Summer Color Combinations</h2>
          <div className="space-y-4">
            {[
              { label: 'Lavender + Dusty Blue + Sage Gray', colors: ['#B8A9C9', '#9FB8B8', '#B5C4C1'] },
              { label: 'Blush Pink + Muted Mauve + Rose Gray', colors: ['#D4A5B5', '#C8B8D4', '#C4B5B8'] },
              { label: 'Powder Blue + Steel Teal + Dusty Blush', colors: ['#A8B8C8', '#8FA8A8', '#D4C4CC'] },
              { label: 'Full Soft Summer Core Palette', colors: ['#B8A9C9', '#9FB8B8', '#D4A5B5', '#B5C4C1', '#C8B8D4'] },
            ].map(({ label, colors }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="flex gap-2 shrink-0">
                  {colors.map((c) => (
                    <div key={c} className="w-10 h-10 rounded-lg border border-black/5 shadow-sm" style={{ backgroundColor: c }} title={c} />
                  ))}
                </div>
                <div>
                  <span className="font-medium text-sm">{label}</span>
                  <div className="text-xs text-muted-foreground font-mono">{colors.join(' · ')}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Metals & Accessories — KEY MISSING SECTION */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Metals, Jewelry & Accessories for Soft Summer</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border bg-card p-5">
              <h3 className="font-semibold mb-3 text-green-600 dark:text-green-400">Best Metals ✓</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Silver</strong> — The best metal for soft summer. Cool, understated, and muted.</li>
                <li><strong className="text-foreground">White gold</strong> — Elegant cool alternative to silver for fine jewelry.</li>
                <li><strong className="text-foreground">Rose gold (muted)</strong> — Works if it leans pink rather than bright copper-gold.</li>
                <li><strong className="text-foreground">Pewter / antique silver</strong> — Muted, cool, and vintage — a beautiful soft summer alternative.</li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-5">
              <h3 className="font-semibold mb-3 text-red-500">Avoid ✗</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Yellow gold</strong> — Too warm and vivid for soft summer's cool base.</li>
                <li><strong className="text-foreground">Bright copper</strong> — Too warm and orange-toned.</li>
                <li><strong className="text-foreground">Brass</strong> — Too warm and low-quality looking against soft summer skin.</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 rounded-lg border bg-card p-5">
            <h3 className="font-semibold mb-3">Best Gemstones for Soft Summer</h3>
            <div className="flex flex-wrap gap-2 text-sm">
              {['Rose quartz', 'Aquamarine', 'Grey pearl', 'Moonstone', 'Amethyst (light)', 'Labradorite', 'Blue topaz', 'Morganite'].map((gem) => (
                <span key={gem} className="rounded-full border px-3 py-1 text-muted-foreground">{gem}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Patterns & Prints — KEY MISSING SECTION */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Patterns & Prints for Soft Summer</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Scale',
                body: 'Medium to small-scale patterns. Oversized bold prints clash with soft summer\'s low-contrast quality. Delicate, fine patterns — small florals, subtle stripes, fine dots — suit this palette.',
              },
              {
                title: 'Contrast',
                body: 'Low to medium contrast within the print. Avoid stark black-and-white patterns. Dusty blue on powder blue, lavender on rose gray — colors that stay within the palette\'s tonal range.',
              },
              {
                title: 'Motifs',
                body: 'Watercolor florals, soft botanicals, misty landscapes, abstract organic shapes, and subtle geometrics. Anything that feels painterly, impressionistic, or soft in character.',
              },
              {
                title: 'Textures',
                body: 'Matte fabrics work best — linen, jersey, brushed cotton, cashmere. Soft satin and dull silk work in moderation. Avoid high-gloss or shiny fabrics which amplify color intensity.',
              },
            ].map(({ title, body }) => (
              <div key={title} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mb-14 rounded-xl border bg-card p-8">
          <h2 className="text-xl font-bold mb-2">Extract a Soft Summer Palette from Any Image</h2>
          <p className="text-muted-foreground mb-4 text-sm">
            Upload a misty coastal photo, watercolor painting, or soft floral arrangement to TooStamply's
            Color Palette Generator. Export the result to Tailwind CSS, SCSS, CSS variables, and more — free.
          </p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open Free Color Palette Generator &rarr;
          </Link>
        </section>

        {/* Related palettes */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Related Color Palettes</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
              { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
              { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
              { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
              { to: '/blue-color-palette', label: 'Blue Color Palette' },
              { to: '/pink-color-palette', label: 'Pink Color Palette' },
              { to: '/color-schemes', label: 'Color Schemes Generator' },
              { to: '/color-palette-generator', label: 'Color Palette Generator' },
              { to: '/blog/soft-summer-color-palette-guide', label: 'Soft Summer Complete Guide (Blog)' },
            ].map(({ to, label }) => (
              <Link key={to} to={to} className="group rounded-lg border p-4 hover:border-primary/40 transition-colors">
                <span className="font-medium text-sm group-hover:text-primary transition-colors">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faq.map(({ q, a }) => (
              <div key={q} className="border-b pb-6 last:border-0">
                <h3 className="font-semibold mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom links */}
        <nav className="pt-6 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">More tools</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/palette" className="text-primary hover:underline">Color Palette Generator</Link>
            <Link to="/color-palette-from-image" className="text-primary hover:underline">Extract Colors from Image</Link>
            <Link to="/tailwind-color-palette-generator" className="text-primary hover:underline">Tailwind Color Palette</Link>
            <Link to="/color-schemes" className="text-primary hover:underline">Color Schemes</Link>
            <Link to="/color-wheel" className="text-primary hover:underline">Color Wheel</Link>
            <Link to="/blog/soft-summer-color-palette-guide" className="text-primary hover:underline">Soft Summer Blog Guide</Link>
          </div>
        </nav>
      </div>
    </>
  );
}
