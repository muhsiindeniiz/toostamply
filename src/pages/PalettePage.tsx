import { useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ToolDiscoveryBanner } from '@/components/layout/ToolDiscoveryBanner';
import { usePaletteState } from '@/hooks/usePaletteState';
import { extractColors, rgbToHex, rgbToHsl } from '@/lib/colorExtractor';
import { assignRoles } from '@/lib/roleAssigner';
import { generateShades } from '@/lib/shadeGenerator';
import { getColorName } from '@/lib/colorNamer';
import { seoData } from '@/lib/seoData';
import { PaletteUploadZone } from '@/components/palette/PaletteUploadZone';
import { ColorCountSelector } from '@/components/palette/ColorCountSelector';
import { AlgorithmSelector } from '@/components/palette/AlgorithmSelector';
import { PaletteSwatchList } from '@/components/palette/PaletteSwatchList';
import MockupPreview from '@/components/palette/MockupPreview';
import { WCAGChecker } from '@/components/palette/WCAGChecker';
import { ExportPanel } from '@/components/palette/ExportPanel';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import type { ExtractedColor } from '@/types/palette';

const FAQ_ITEMS = [
  {
    q: 'Is TooStamply Color Palette Generator really free?',
    a: 'Yes, the tool is completely free to use with no signup required. You can extract colors, assign roles, preview mockups, and export to all 9 supported formats without any cost.',
  },
  {
    q: 'What image formats are supported?',
    a: 'You can upload JPG, PNG, WebP, GIF, and SVG images. You can also paste a direct image URL to extract colors from remote images.',
  },
  {
    q: 'Can I use the exported palettes in my commercial projects?',
    a: 'Absolutely. The generated color code is yours to use in any project, personal or commercial, without attribution.',
  },
  {
    q: 'How many colors can I extract from an image?',
    a: 'You can extract between 2 and 12 colors from a single image. Use the color count slider to control how many dominant colors are pulled from your photo or artwork.',
  },
  {
    q: 'What export formats are available?',
    a: 'TooStamply exports to 9 formats: Tailwind CSS v3 (tailwind.config.js), Tailwind CSS v4 (@theme), CSS Custom Properties, SCSS variables, Bootstrap overrides, Flutter MaterialColor, React Native StyleSheet, SwiftUI Color, and JSON. All formats include full shade scales from 50 to 900.',
  },
  {
    q: 'What extraction algorithms are available?',
    a: 'There are 4 algorithms: Dominant (most frequent colors by pixel count), Vibrant (most saturated colors), Muted (desaturated, earthy tones), and Balanced (a mix of dominant and vibrant). Each produces a different aesthetic result from the same image.',
  },
  {
    q: 'What is a color palette generator?',
    a: 'A color palette generator is a tool that creates harmonious sets of colors for use in design projects. TooStamply\'s generator extracts colors directly from uploaded images, making it ideal for brand identity, web design, illustration, and interior design projects.',
  },
];

export default function PalettePage() {
  const {
    state,
    getState,
    updateState,
    setColors,
    updateColor,
    removeColor,
    setFormat,
    setAlgorithm,
    setMockupView,
    setMockupDevice,
  } = usePaletteState();

  const handleImageSelected = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result as string;
        updateState({
          imageSource: dataUrl,
          imageName: file.name,
          isExtracting: true,
        });

        const img = new Image();
        img.onload = async () => {
          updateState({
            imageDimensions: { w: img.naturalWidth, h: img.naturalHeight },
          });
          try {
            const colors = await extractColors(dataUrl, state.colorCount, state.algorithm);
            setColors(colors);
          } finally {
            updateState({ isExtracting: false });
          }
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    },
    [state.colorCount, state.algorithm, updateState, setColors],
  );

  const handleUrlSubmit = useCallback(
    async (url: string) => {
      updateState({ imageSource: url, imageName: url, isExtracting: true });
      try {
        const colors = await extractColors(url, state.colorCount, state.algorithm);
        setColors(colors);
      } finally {
        updateState({ isExtracting: false });
      }
    },
    [state.colorCount, state.algorithm, updateState, setColors],
  );

  const handleRegenerate = useCallback(async () => {
    const current = getState();
    if (!current.imageSource) return;
    updateState({ isExtracting: true });
    try {
      const colors = await extractColors(current.imageSource, current.colorCount, current.algorithm);
      setColors(colors);
    } finally {
      updateState({ isExtracting: false });
    }
  }, [getState, updateState, setColors]);

  const handleAddColor = useCallback(() => {
    const current = getState();
    const randomHex = rgbToHex(
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256),
    );
    const rgb = {
      r: parseInt(randomHex.slice(1, 3), 16),
      g: parseInt(randomHex.slice(3, 5), 16),
      b: parseInt(randomHex.slice(5, 7), 16),
    };
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const newColor: ExtractedColor = {
      id: crypto.randomUUID(),
      hex: randomHex,
      rgb,
      hsl,
      name: getColorName(hsl),
      role: 'neutral',
      population: 0,
      locked: false,
      shades: generateShades(randomHex),
    };
    setColors([...current.colors, newColor]);
  }, [getState, setColors]);

  const handleShuffleRoles = useCallback(() => {
    const current = getState();
    const reshuffled = assignRoles(current.colors, true);
    setColors(reshuffled);
  }, [getState, setColors]);

  const seo = seoData.palette;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TooStamply Color Palette Generator',
    url: seo.canonical,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
    image: 'https://www.toostamply.com/toostamply-og.png',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    description: seo.description,
    featureList: [
      'Extract colors from any image (JPG, PNG, WebP, SVG)',
      '4 extraction algorithms: Dominant, Vibrant, Muted, Balanced',
      'Export to Tailwind CSS v3/v4, SCSS, CSS Variables, Bootstrap',
      'Flutter MaterialColor, React Native, SwiftUI export',
      'WCAG contrast checker',
      'UI mockup preview',
      'Color role assignment',
      'Full shade scale generation (50-900)',
      'No signup required',
      'No watermark',
    ],
    provider: {
      '@type': 'Organization',
      name: 'TooStamply',
      url: 'https://www.toostamply.com',
    },
  };

  const sidebar = (
    <>
      <PaletteUploadZone
        imageSource={state.imageSource}
        imageName={state.imageName}
        imageDimensions={state.imageDimensions}
        isExtracting={state.isExtracting}
        onImageSelected={handleImageSelected}
        onUrlSubmit={handleUrlSubmit}
        onClear={() =>
          updateState({
            imageSource: null,
            imageName: null,
            imageDimensions: null,
            colors: [],
          })
        }
      />
      <ColorCountSelector
        value={state.colorCount}
        onChange={(v) => updateState({ colorCount: v })}
      />
      <AlgorithmSelector value={state.algorithm} onChange={setAlgorithm} />
      <PaletteSwatchList
        colors={state.colors}
        onUpdateColor={updateColor}
        onRemoveColor={removeColor}
        onRegenerate={handleRegenerate}
        onAddColor={handleAddColor}
        onShuffleRoles={handleShuffleRoles}
      />
    </>
  );

  const mainContent = (
    <>
      <MockupPreview
        colors={state.colors}
        mockupView={state.mockupView}
        mockupDevice={state.mockupDevice}
        onViewChange={setMockupView}
        onDeviceChange={setMockupDevice}
      />
      <div className="mt-6">
        <h3 className="text-sm font-semibold mb-2">WCAG Contrast Checker</h3>
        <WCAGChecker colors={state.colors} />
      </div>
    </>
  );

  const exportSidebar = (
    <ExportPanel
      colors={state.colors}
      activeFormat={state.activeFormat}
      onFormatChange={setFormat}
    />
  );

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <link rel="canonical" href={seo.canonical} />
        <meta property="og:title" content={seo.ogTitle} />
        <meta property="og:description" content={seo.ogDescription} />
        <meta property="og:url" content={seo.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.toostamply.com/toostamply-og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.ogTitle} />
        <meta name="twitter:description" content={seo.ogDescription} />
        <meta name="twitter:image" content="https://www.toostamply.com/toostamply-og.png" />
        <script type="application/ld+json">{JSON.stringify(appJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      {/* Desktop layout */}
      <div className="hidden lg:block">
        {/* Left sidebar – fixed */}
        <aside className="fixed top-16 left-0 w-80 h-[calc(100vh-4rem)] border-r overflow-y-auto p-4 space-y-6 bg-background z-10">
          {sidebar}
        </aside>
        {/* Right sidebar – fixed */}
        <aside className="fixed top-16 right-0 w-96 h-[calc(100vh-4rem)] border-l overflow-y-auto p-4 bg-background z-10">
          {exportSidebar}
        </aside>
        {/* Center content – scrollable */}
        <div className="ml-80 mr-96 p-4">{mainContent}</div>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden px-4 py-6 space-y-8">
        <div className="space-y-6">{sidebar}</div>
        <div>{mainContent}</div>
        <div>{exportSidebar}</div>
      </div>

      {/* SEO content section */}
      <section className="mx-auto max-w-3xl px-4 py-12 space-y-10 lg:ml-80 lg:mr-96">

        <div>
          <h1 className="text-3xl font-bold mb-3">Color Palette Generator from Image</h1>
          <p className="text-muted-foreground leading-relaxed">
            Upload any image — a photo, brand logo, illustration, or screenshot — and instantly
            extract a harmonious color palette. Choose between 4 extraction algorithms (dominant,
            vibrant, muted, balanced), get full shade scales from 50 to 900, and export directly
            to Tailwind CSS, SCSS, CSS Variables, Bootstrap, Flutter, React Native, and more.
            Free, no signup, no limits.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: '4 Extraction Algorithms', body: 'Dominant, Vibrant, Muted, and Balanced — each produces a different aesthetic from the same image.' },
            { title: '9 Export Formats', body: 'Tailwind v3/v4, CSS Variables, SCSS, Bootstrap, Flutter, React Native, SwiftUI, JSON.' },
            { title: 'Full Shade Scales', body: 'Every color comes with auto-generated shades 50–900, ready to drop into any design system.' },
            { title: 'WCAG Contrast Checker', body: 'Built-in accessibility checker tests your palette role pairings against AA and AAA standards.' },
            { title: 'Color Roles', body: 'Auto-assigned roles (primary, secondary, accent, background, surface, text, muted, neutral) with manual override.' },
            { title: 'Mockup Preview', body: 'Preview your palette applied to a real UI mockup on desktop and mobile before exporting.' },
          ].map(({ title, body }) => (
            <div key={title} className="rounded-lg border bg-card p-4">
              <h3 className="font-semibold mb-1 text-sm">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">
            How to Extract a Color Palette from an Image
          </h2>
          <ol className="space-y-3 text-muted-foreground">
            {[
              'Upload an image by dragging and dropping a file, clicking to browse, or pasting an image URL.',
              'Set the number of colors to extract (2–12) using the color count slider.',
              'Choose an extraction algorithm: Dominant for most-used colors, Vibrant for saturated hues, Muted for earthy tones, or Balanced for a mix.',
              'Review the extracted palette. Edit any color manually by clicking its swatch.',
              'Reassign color roles (primary, secondary, accent…) as needed.',
              'Check WCAG contrast ratios in the built-in accessibility checker.',
              'Preview your palette in the UI mockup on desktop or mobile.',
              'Select your export format and copy the generated code.',
            ].map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">{i + 1}</span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">What is a Color Role in a Palette?</h2>
          <p className="text-muted-foreground leading-relaxed">
            A color role defines how each color is used in your UI. Roles like primary, secondary,
            accent, background, surface, text, muted, and neutral map directly to the functional
            slots in design systems such as Tailwind CSS and Material Design. TooStamply automatically
            assigns roles based on luminance and saturation analysis, but you can manually reassign
            any role to fine-tune your palette.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">Tailwind v3 vs v4 Color Export</h2>
          <p className="text-muted-foreground leading-relaxed">
            Tailwind CSS v3 uses a JavaScript-based <code className="bg-muted px-1 rounded text-sm">tailwind.config.js</code> file
            where you extend the theme with color objects. Tailwind v4 introduces a CSS-first
            configuration model using <code className="bg-muted px-1 rounded text-sm">@theme</code> directives and CSS
            custom properties. TooStamply exports both formats so you can drop the generated code
            directly into your project regardless of which version you use.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">What is WCAG Contrast Ratio?</h2>
          <p className="text-muted-foreground leading-relaxed">
            The Web Content Accessibility Guidelines (WCAG) define minimum contrast ratios between
            foreground and background colors to ensure text is readable for everyone, including
            people with visual impairments. A ratio of 4.5:1 meets AA for normal text, while 7:1
            meets AAA. TooStamply's built-in WCAG checker automatically tests your palette's role
            pairings so you can ship accessible designs with confidence.
          </p>
        </div>

        {/* Related palette pages */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Explore Color Palettes</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { to: '/color-schemes', label: 'Color Schemes', desc: 'Complementary, analogous, monochromatic & more' },
              { to: '/color-wheel', label: 'Color Wheel', desc: 'Find complementary & opposite colors' },
              { to: '/spring-color-palette', label: 'Spring Color Palette', desc: 'Cherry blossom, mint, sky blue' },
              { to: '/summer-color-palette', label: 'Summer Color Palette', desc: 'Coral, ocean blue, turquoise' },
              { to: '/autumn-color-palette', label: 'Autumn Color Palette', desc: 'Rust, gold, forest green' },
              { to: '/winter-color-palette', label: 'Winter Color Palette', desc: 'Icy blue, navy, crimson' },
              { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette', desc: 'Warm muted earth tones' },
              { to: '/warm-autumn-color-palette', label: 'Warm Autumn Color Palette', desc: 'Terracotta, copper, amber' },
              { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette', desc: 'Bold, high-contrast cool colors' },
              { to: '/pastel-color-palette', label: 'Pastel Color Palette', desc: 'Soft, light color combinations' },
              { to: '/pink-color-palette', label: 'Pink Color Palette', desc: 'Hot pink, blush, dusty rose & more' },
              { to: '/blue-color-palette', label: 'Blue Color Palette', desc: 'All shades of blue with HEX codes' },
              { to: '/green-color-palette', label: 'Green Color Palette', desc: 'Sage, forest, emerald & more' },
              { to: '/color-palette-generator', label: 'Color Palette Generator Guide', desc: 'Complete color palette guide' },
            ].map(({ to, label, desc }) => (
              <Link key={to} to={to} className="group flex flex-col gap-0.5 rounded-lg border p-4 hover:border-primary/40 transition-colors">
                <span className="font-medium text-sm group-hover:text-primary transition-colors">{label}</span>
                <span className="text-xs text-muted-foreground">{desc}</span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          <Accordion>
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} value={String(i)}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="pt-2 flex flex-wrap gap-4 text-sm">
          <Link to="/color-palette-from-image" className="text-primary underline underline-offset-4 hover:text-primary/80">
            How to Extract a Color Palette from Any Image
          </Link>
          <Link to="/tailwind-color-palette-generator" className="text-primary underline underline-offset-4 hover:text-primary/80">
            Tailwind CSS Color Palette Generator Guide
          </Link>
          <Link to="/color-palette-generator" className="text-primary underline underline-offset-4 hover:text-primary/80">
            Color Palette Generator
          </Link>
        </div>
      </section>

      <ToolDiscoveryBanner currentPath="/palette" />
    </>
  );
}
