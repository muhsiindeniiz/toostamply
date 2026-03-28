import { useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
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
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: seo.description,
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
      <section className="mx-auto max-w-3xl px-4 py-12 space-y-8 lg:ml-80 lg:mr-96">
        <h2 className="text-2xl font-bold">
          How to Extract a Color Palette from an Image
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          TooStamply&apos;s Color Palette Generator lets you upload any image
          &mdash; a photo, logo, illustration, or screenshot &mdash; and
          instantly extract a harmonious set of colors. Choose between dominant,
          vibrant, muted, or balanced extraction algorithms to get exactly the
          palette you need. Every color comes with auto-generated shades from 50
          to 900, ready for any design system.
        </p>

        <h2 className="text-2xl font-bold">
          What is a Color Role in a Palette?
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          A color role defines how each color is used in your UI. Roles like
          primary, secondary, accent, background, surface, text, muted, and
          neutral map directly to the functional slots in design systems such as
          Tailwind CSS and Material Design. TooStamply automatically assigns
          roles based on luminance and saturation analysis, but you can manually
          reassign any role to fine-tune your palette.
        </p>

        <h2 className="text-2xl font-bold">
          Tailwind v3 vs v4 Color Export: What&apos;s Different?
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Tailwind CSS v3 uses a JavaScript-based <code>tailwind.config.js</code>{' '}
          file where you extend the theme with color objects. Tailwind v4
          introduces a CSS-first configuration model using <code>@theme</code>{' '}
          directives and CSS custom properties. TooStamply exports both formats
          so you can drop the generated code directly into your project
          regardless of which version you use.
        </p>

        <h2 className="text-2xl font-bold">What is WCAG Contrast Ratio?</h2>
        <p className="text-muted-foreground leading-relaxed">
          The Web Content Accessibility Guidelines (WCAG) define minimum
          contrast ratios between foreground and background colors to ensure text
          is readable for everyone, including people with visual impairments. A
          ratio of 4.5:1 meets AA for normal text, while 7:1 meets AAA.
          TooStamply&apos;s built-in WCAG checker automatically tests your
          palette&apos;s role pairings so you can ship accessible designs with
          confidence.
        </p>

        <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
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

        <div className="pt-4 text-center">
          <Link
            to="/color-palette-from-image"
            className="text-primary underline underline-offset-4 hover:text-primary/80 mr-6"
          >
            Read: How to Extract a Color Palette from Any Image
          </Link>
          <Link
            to="/tailwind-color-palette-generator"
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Read: Tailwind CSS Color Palette Generator Guide
          </Link>
        </div>
      </section>
    </>
  );
}
