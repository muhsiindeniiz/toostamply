import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { seoData } from '@/lib/seoData';

export default function TailwindPaletteGuidePage() {
  const seo = seoData.tailwindPalette;

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={seo.canonical} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.canonical} />
        <meta property="og:type" content="article" />
        <meta name="keywords" content={seo.keywords} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Tailwind CSS Color Palette Generator — Custom Colors from Image (Free)',
          description: seo.description,
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/tailwind-color-palette-generator' },
        })}</script>
      </Helmet>

      <article className="mx-auto max-w-3xl px-4 py-12 space-y-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Tailwind CSS Color Palette Generator
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          Tailwind CSS ships with a carefully crafted default color palette, but
          most real-world projects need custom brand colors. TooStamply&apos;s
          free Tailwind Color Palette Generator lets you extract colors from any
          image and instantly export them as a full Tailwind shade scale &mdash;
          complete with 50 through 900 values &mdash; in both v3 config and v4{' '}
          <code>@theme</code> format. No manual hex picking, no guesswork, no
          signup.
        </p>

        {/* --- How Tailwind Colors Work --- */}
        <h2 className="text-2xl font-bold">How Tailwind Colors Work</h2>

        <p className="text-muted-foreground leading-relaxed">
          Tailwind organizes colors into named scales. Each scale has 10 shades
          numbered from 50 (lightest) to 900 (darkest), with 500 typically
          representing the &quot;base&quot; hue. You reference these in your
          markup as utility classes like <code>bg-primary-500</code> or{' '}
          <code>text-accent-200</code>.
        </p>

        <p className="text-muted-foreground leading-relaxed">
          In <strong>Tailwind v3</strong>, you define custom colors inside{' '}
          <code>tailwind.config.js</code> (or <code>.ts</code>) under{' '}
          <code>theme.extend.colors</code>. The configuration file is
          JavaScript, and each color is an object mapping shade numbers to hex
          values:
        </p>

        <pre className="overflow-x-auto rounded-lg bg-muted/50 p-4 text-sm">
          <code>{`// tailwind.config.js (v3)
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          // ... 200 through 800
          900: '#312e81',
        },
      },
    },
  },
};`}</code>
        </pre>

        <p className="text-muted-foreground leading-relaxed">
          In <strong>Tailwind v4</strong>, configuration moves into your CSS file
          using the new <code>@theme</code> directive. Colors become CSS custom
          properties under a structured namespace:
        </p>

        <pre className="overflow-x-auto rounded-lg bg-muted/50 p-4 text-sm">
          <code>{`/* tailwind v4 */
@theme {
  --color-primary-50:  #eef2ff;
  --color-primary-100: #e0e7ff;
  /* ... 200 through 800 */
  --color-primary-900: #312e81;
}`}</code>
        </pre>

        <p className="text-muted-foreground leading-relaxed">
          TooStamply exports both formats. Just pick the tab that matches your
          project and copy the code.
        </p>

        {/* --- Generating Custom Colors from an Image --- */}
        <h2 className="text-2xl font-bold">
          Generating Custom Tailwind Colors from an Image
        </h2>

        <ol className="list-decimal list-inside space-y-3 text-muted-foreground leading-relaxed">
          <li>
            Open the{' '}
            <Link to="/palette" className="text-primary underline underline-offset-4">
              Color Palette Generator
            </Link>
            .
          </li>
          <li>
            Upload a brand image, mood board screenshot, or product photo.
          </li>
          <li>
            Choose 5 to 10 colors and select your preferred extraction
            algorithm.
          </li>
          <li>
            Review the auto-assigned roles (primary, secondary, accent, etc.).
            Adjust if needed.
          </li>
          <li>
            In the Export panel, click <strong>Tailwind v3</strong> or{' '}
            <strong>Tailwind v4</strong>.
          </li>
          <li>
            Copy the generated code into your project&apos;s configuration file.
          </li>
          <li>
            Optionally download a ZIP with all 9 export formats for your design
            handoff.
          </li>
        </ol>

        {/* --- v3 vs v4 Key Differences --- */}
        <h2 className="text-2xl font-bold">
          Tailwind v3 vs v4: Key Differences
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-4 py-2 font-semibold border-b">Feature</th>
                <th className="px-4 py-2 font-semibold border-b">
                  Tailwind v3
                </th>
                <th className="px-4 py-2 font-semibold border-b">
                  Tailwind v4
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="px-4 py-2">Config format</td>
                <td className="px-4 py-2">
                  JavaScript (<code>tailwind.config.js</code>)
                </td>
                <td className="px-4 py-2">
                  CSS (<code>@theme</code> directive)
                </td>
              </tr>
              <tr className="border-b">
                <td className="px-4 py-2">Color definition</td>
                <td className="px-4 py-2">JS object with shade keys</td>
                <td className="px-4 py-2">CSS custom properties</td>
              </tr>
              <tr className="border-b">
                <td className="px-4 py-2">Build tool</td>
                <td className="px-4 py-2">PostCSS plugin</td>
                <td className="px-4 py-2">
                  Standalone Rust-based engine (Oxide)
                </td>
              </tr>
              <tr className="border-b">
                <td className="px-4 py-2">Dark mode colors</td>
                <td className="px-4 py-2">
                  Requires <code>dark:</code> variant
                </td>
                <td className="px-4 py-2">
                  Native <code>@theme(dark)</code> block support
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2">Browser access</td>
                <td className="px-4 py-2">
                  Colors not visible at runtime without extra setup
                </td>
                <td className="px-4 py-2">
                  CSS custom properties available everywhere
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-muted-foreground leading-relaxed">
          Regardless of which version you use, TooStamply generates the correct
          syntax so you can drop the output directly into your project.
        </p>

        {/* --- Shade Generation Explained --- */}
        <h2 className="text-2xl font-bold">Shade Generation Explained</h2>

        <p className="text-muted-foreground leading-relaxed">
          When TooStamply extracts a color, it treats that color as the 500
          (base) shade and algorithmically generates the remaining 9 shades.
          Lighter shades (50 through 400) are produced by increasing lightness
          toward near-white while gently reducing saturation to prevent washed-out
          neons. Darker shades (600 through 900) reduce lightness toward near-black
          while slightly boosting saturation to preserve vibrancy in dark modes.
        </p>

        <p className="text-muted-foreground leading-relaxed">
          The result is a perceptually smooth scale where each step feels
          intentional. Shade 50 works perfectly as a tinted background, 200 for
          hover states, 500 for buttons and links, 700 for pressed states, and
          900 for high-contrast text on light surfaces. This mirrors the
          structure of Tailwind&apos;s built-in palette so your custom colors
          feel native.
        </p>

        {/* --- Best Practices --- */}
        <h2 className="text-2xl font-bold">
          Best Practices for Tailwind Color Palettes
        </h2>

        <ul className="list-disc list-inside space-y-3 text-muted-foreground leading-relaxed">
          <li>
            <strong>Limit your palette to 3-5 semantic colors.</strong> More
            colors means more cognitive load for users and more maintenance for
            developers. A primary, secondary, accent, and a neutral scale is
            enough for most projects.
          </li>
          <li>
            <strong>Use the 500 shade as your brand anchor.</strong> When
            marketing materials reference &quot;our brand blue,&quot; it should
            correspond to the 500 shade. The rest of the scale derives from it.
          </li>
          <li>
            <strong>Test in both light and dark mode.</strong> A color that looks
            great on a white background may not provide enough contrast on a dark
            surface. Use TooStamply&apos;s WCAG checker to verify both scenarios.
          </li>
          <li>
            <strong>Prefer semantic names over color names.</strong> Name your
            Tailwind colors <code>primary</code>, <code>accent</code>, and{' '}
            <code>surface</code> instead of <code>blue</code>, <code>orange</code>,
            and <code>white</code>. Semantic names survive rebrand without a
            global find-and-replace.
          </li>
          <li>
            <strong>Commit your generated config.</strong> Treat the exported
            Tailwind config as a source of truth. Store it in version control so
            every team member uses the same palette.
          </li>
        </ul>

        {/* --- CTA --- */}
        <div className="rounded-xl border bg-muted/30 p-8 text-center space-y-4">
          <p className="text-lg font-semibold">
            Generate your custom Tailwind palette in seconds.
          </p>
          <Link
            to="/palette"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Try the Free Color Palette Generator &rarr;
          </Link>
        </div>

        {/* Internal links */}
        <nav className="pt-6 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">Explore more</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/color-palette-from-image" className="text-primary hover:underline">Color Palette from Image Guide</Link>
            <Link to="/color-palette-generator" className="text-primary hover:underline">Color Palette Generator</Link>
            <Link to="/soft-autumn-color-palette" className="text-primary hover:underline">Soft Autumn Color Palette</Link>
            <Link to="/blue-color-palette" className="text-primary hover:underline">Blue Color Palette</Link>
            <Link to="/green-color-palette" className="text-primary hover:underline">Green Color Palette</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
