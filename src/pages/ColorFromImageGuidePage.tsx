import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { seoData } from '@/lib/seoData';

export default function ColorFromImageGuidePage() {
  const seo = seoData.colorFromImage;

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
          headline: 'Extract Color Palette from Image — Free Online Tool',
          description: seo.description,
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/color-palette-from-image' },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'How to Extract a Color Palette from an Image',
          description: 'Step-by-step guide to extracting a color palette from any photo or artwork using TooStamply.',
          totalTime: 'PT3M',
          step: [
            { '@type': 'HowToStep', name: 'Upload your image', text: 'Drag and drop a JPG, PNG, WebP, or SVG image onto the upload zone, or paste an image URL.' },
            { '@type': 'HowToStep', name: 'Choose color count', text: 'Set the number of colors to extract (2–12) using the color count slider.' },
            { '@type': 'HowToStep', name: 'Select an algorithm', text: 'Choose Dominant, Vibrant, Muted, or Balanced extraction algorithm.' },
            { '@type': 'HowToStep', name: 'Review and edit colors', text: 'Click any swatch to edit colors manually. Reassign color roles as needed.' },
            { '@type': 'HowToStep', name: 'Check WCAG contrast', text: 'Use the built-in WCAG checker to ensure your palette is accessible.' },
            { '@type': 'HowToStep', name: 'Export your palette', text: 'Choose from 9 formats and copy the code to use in your project.' },
          ],
        })}</script>
      </Helmet>

      <article className="mx-auto max-w-3xl px-4 py-12 space-y-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          How to Extract a Color Palette from Any Image
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          Color palettes are the foundation of every great design. Whether you
          are building a website, branding a product, or designing an app,
          starting from an image can give you a cohesive and emotionally resonant
          set of colors. In this guide, we walk you through the entire process of
          extracting a color palette from an image using TooStamply&apos;s free
          online tool &mdash; from uploading your source material to exporting
          production-ready code.
        </p>

        {/* --- Why Extract Colors --- */}
        <h2 className="text-2xl font-bold">Why Extract Colors from Images?</h2>

        <p className="text-muted-foreground leading-relaxed">
          Choosing colors from scratch is one of the hardest parts of design.
          Color theory provides rules, but applying those rules in practice takes
          experience and an eye for harmony. By extracting colors from an image
          you admire &mdash; a photograph, a painting, a film still, or even a
          product shot &mdash; you skip the guesswork and start with a palette
          that already works visually.
        </p>

        <p className="text-muted-foreground leading-relaxed">
          Brands frequently derive their palettes from key imagery. A travel
          company might pull ocean blues and sandy neutrals from a beach
          photograph. A food brand might extract warm reds and earthy tones from
          a styled photo of their hero product. Starting with a real image
          ensures that your colors feel grounded and intentional rather than
          arbitrary.
        </p>

        <p className="text-muted-foreground leading-relaxed">
          Beyond branding, color extraction is invaluable for front-end
          developers who need to quickly generate a design token set from a
          client&apos;s mood board. Instead of manually eyedropping individual
          pixels, a palette generator analyzes the full image and returns a
          curated set of the most significant colors &mdash; saving hours of
          tedious back-and-forth.
        </p>

        {/* --- Step by Step --- */}
        <h2 className="text-2xl font-bold">
          Step-by-Step: Extract Colors with TooStamply
        </h2>

        <ol className="list-decimal list-inside space-y-4 text-muted-foreground leading-relaxed">
          <li>
            <strong>Open the tool.</strong> Navigate to the{' '}
            <Link to="/palette" className="text-primary underline underline-offset-4">
              Color Palette Generator
            </Link>{' '}
            page. No signup or account is required.
          </li>
          <li>
            <strong>Upload an image.</strong> Drag and drop a file into the
            upload zone, click to browse your file system, or paste a direct
            image URL. Supported formats include JPG, PNG, WebP, GIF, and SVG.
          </li>
          <li>
            <strong>Choose the number of colors.</strong> Use the color count
            selector to pick 5, 6, 8, or 10 colors. Fewer colors give you a
            tighter, more focused palette. More colors give you greater range.
          </li>
          <li>
            <strong>Select an extraction algorithm.</strong> Choose between
            Dominant (most frequent colors), Vibrant (high saturation), Muted
            (low saturation), or All Tones (a balanced mix). Each algorithm uses
            a different weighting strategy during quantization.
          </li>
          <li>
            <strong>Review the extracted swatches.</strong> The tool displays
            each extracted color with its hex value, name, role, and shade strip.
            You can click any swatch to edit its hex value, rename it, or change
            its role.
          </li>
          <li>
            <strong>Fine-tune your palette.</strong> Add new colors manually,
            remove unwanted ones, lock colors you want to keep, or use the
            Shuffle Roles button to let the algorithm reassign roles based on
            luminance and saturation.
          </li>
          <li>
            <strong>Preview in context.</strong> Switch between Dashboard,
            Landing Page, and Card UI mockups to see how your palette looks in a
            real interface. Toggle between mobile, tablet, and desktop viewports.
          </li>
          <li>
            <strong>Export your palette.</strong> Choose from 9 export formats
            including Tailwind CSS v3, Tailwind CSS v4, CSS Custom Properties,
            SCSS, Bootstrap, Flutter, React Native, SwiftUI, and JSON. Copy the
            generated code or download all formats as a ZIP archive.
          </li>
        </ol>

        {/* --- Understanding Color Roles --- */}
        <h2 className="text-2xl font-bold">Understanding Color Roles</h2>

        <p className="text-muted-foreground leading-relaxed">
          TooStamply assigns one of eight roles to each extracted color:
          <strong> primary</strong> (your brand&apos;s main action color),
          <strong> secondary</strong> (a supporting accent),
          <strong> accent</strong> (used for highlights and call-to-actions),
          <strong> background</strong> (the page&apos;s base layer),
          <strong> surface</strong> (cards, modals, elevated containers),
          <strong> text</strong> (body copy and headings),
          <strong> muted</strong> (subtle borders, disabled states), and
          <strong> neutral</strong> (a general-purpose fallback).
        </p>

        <p className="text-muted-foreground leading-relaxed">
          Roles are assigned automatically using a scoring function that
          evaluates each color&apos;s hue, saturation, and lightness. Dark
          colors score high for the text role, very light colors score high for
          background and surface, and saturated mid-tone colors compete for
          primary and accent. You can always override any assignment manually.
        </p>

        {/* --- Tips for Better Palettes --- */}
        <h2 className="text-2xl font-bold">Tips for Better Color Palettes</h2>

        <ol className="list-decimal list-inside space-y-3 text-muted-foreground leading-relaxed">
          <li>
            <strong>Start with a high-quality image.</strong> Low-resolution or
            heavily compressed images introduce artifacts that pollute the
            quantization. Use the highest quality source you can find.
          </li>
          <li>
            <strong>Crop before uploading.</strong> If your image has large areas
            of irrelevant color (a white background, for example), crop them out
            first so the extractor focuses on the meaningful content.
          </li>
          <li>
            <strong>Experiment with algorithms.</strong> The Vibrant algorithm is
            great for illustration and graphic design sources. Muted works
            beautifully for photography with soft, natural tones. Try all four
            and compare.
          </li>
          <li>
            <strong>Check contrast early.</strong> Use the built-in WCAG checker
            to verify that your text-on-background and primary-on-surface
            pairings meet at least AA (4.5:1 ratio). Accessibility is much
            easier to achieve when you check during the design phase rather than
            after implementation.
          </li>
          <li>
            <strong>Use shades for depth.</strong> Each extracted color comes
            with a full shade scale from 50 (lightest) to 900 (darkest). Use
            lighter shades for hover states and backgrounds, and darker shades
            for pressed states and borders.
          </li>
        </ol>

        {/* --- Export to Any Framework --- */}
        <h2 className="text-2xl font-bold">Export to Any Framework</h2>

        <p className="text-muted-foreground leading-relaxed">
          TooStamply supports 9 export formats so your palette works everywhere.
          Front-end developers can grab Tailwind CSS v3 config objects or
          Tailwind v4 <code>@theme</code> directives. CSS purists can use CSS
          Custom Properties. Sass projects get SCSS variables. Bootstrap users
          get override files. Mobile developers can export to Flutter (Dart),
          React Native (JavaScript), or SwiftUI (Swift). And if you just need
          the raw data, there is a JSON export. You can also download every
          format at once in a single ZIP file.
        </p>

        {/* --- CTA --- */}
        <div className="rounded-xl border bg-muted/30 p-8 text-center space-y-4">
          <p className="text-lg font-semibold">
            Ready to build your perfect palette?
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
            <Link to="/tailwind-color-palette-generator" className="text-primary hover:underline">Tailwind CSS Color Palette Generator</Link>
            <Link to="/color-palette-generator" className="text-primary hover:underline">Color Palette Generator Guide</Link>
            <Link to="/soft-autumn-color-palette" className="text-primary hover:underline">Soft Autumn Color Palette</Link>
            <Link to="/pastel-color-palette" className="text-primary hover:underline">Pastel Color Palette</Link>
            <Link to="/blue-color-palette" className="text-primary hover:underline">Blue Color Palette</Link>
          </div>
        </nav>
      </article>
    </>
  );
}
