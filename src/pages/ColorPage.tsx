import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { HreflangTags } from '@/components/layout/HreflangTags';
import { normalizeHex, rgbString, hslString, cmykString, getHarmonies, readableTextColor } from '@/lib/colorMath';
import { getNamedColor, namedColors } from '@/lib/namedColors';
import { getColorName } from '@/lib/colorNamer';
import { generateShades, hexToHsl } from '@/lib/shadeGenerator';

const BASE = 'https://www.toostamply.com';

function Swatch({ hex, label }: { hex: string; label?: string }) {
  const h = '#' + hex.replace(/^#/, '');
  return (
    <div className="rounded-lg overflow-hidden border text-center">
      <div className="h-16" style={{ backgroundColor: h }} />
      <div className="py-1.5 px-1">
        {label && <div className="text-[11px] text-muted-foreground truncate">{label}</div>}
        <code className="text-xs font-mono">{h.toUpperCase()}</code>
      </div>
    </div>
  );
}

export default function ColorPage() {
  const { hex: raw } = useParams<{ hex: string }>();
  const hex = raw ? normalizeHex(raw) : null;

  if (!hex) return <Navigate to="/color-wheel" replace />;

  const named = getNamedColor(hex);
  const hsl = hexToHsl('#' + hex);
  const name = named?.name || getColorName(hsl);
  const display = '#' + hex.toUpperCase();
  const url = `${BASE}/color/${hex}`;
  const harmonies = getHarmonies(hex);
  const shades = generateShades('#' + hex);
  const textOn = readableTextColor(hex);

  const title = `${name} Color — ${display} HEX, RGB, HSL & Color Codes | TooStamply`;
  const description = `${name} is the color ${display}. Get its RGB ${rgbString(hex)}, HSL ${hslString(hex)}, CMYK, CSS, Tailwind and SCSS codes, plus complementary, analogous, and triadic color schemes.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${name} Color (${display})`,
    url,
    description,
    isPartOf: { '@type': 'WebSite', name: 'TooStamply', url: BASE },
  };

  const cssVar = `--color-${(named?.name || name).toLowerCase().replace(/\s+/g, '-')}: ${display.toLowerCase()};`;
  const scss = `$${(named?.name || name).toLowerCase().replace(/\s+/g, '-')}: ${display.toLowerCase()};`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {named && <meta name="keywords" content={named.keywords.join(', ')} />}
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta name="theme-color" content={display} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <HreflangTags path={`/color/${hex}`} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[{ label: 'Colors', href: '/color-wheel' }, { label: `${name} (${display})` }]} />

        {/* Hero */}
        <div
          className="rounded-2xl p-8 mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
          style={{ backgroundColor: display, color: textOn }}
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{name}</h1>
            <p className="text-lg opacity-90 mt-1">{display}</p>
          </div>
          <div className="font-mono text-sm space-y-0.5 opacity-90">
            <div>{rgbString(hex)}</div>
            <div>{hslString(hex)}</div>
          </div>
        </div>

        {named && <p className="text-muted-foreground leading-relaxed mb-8">{named.blurb}</p>}

        {/* Color codes */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">{name} color codes</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  ['HEX', display],
                  ['RGB', rgbString(hex)],
                  ['HSL', hslString(hex)],
                  ['CMYK', cmykString(hex)],
                  ['CSS variable', cssVar],
                  ['SCSS', scss],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b last:border-0">
                    <td className="py-2.5 pr-4 font-medium w-32">{k}</td>
                    <td className="py-2.5 font-mono text-muted-foreground">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Shades */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Shades &amp; tints</h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-11 gap-2">
            {Object.entries(shades).map(([step, hx]) => (
              <Swatch key={step} hex={hx} label={step} />
            ))}
          </div>
        </section>

        {/* Harmonies */}
        <section className="mb-10 space-y-6">
          <h2 className="text-2xl font-bold">Color schemes with {name}</h2>
          {([
            ['Complementary', harmonies.complementary],
            ['Analogous', harmonies.analogous],
            ['Triadic', harmonies.triadic],
            ['Split-complementary', harmonies.splitComplementary],
            ['Tetradic', harmonies.tetradic],
            ['Monochromatic', harmonies.monochromatic],
          ] as const).map(([label, colors]) => (
            <div key={label}>
              <h3 className="font-semibold mb-2">{label}</h3>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {colors.map((c, i) => (
                  <Swatch key={c + i} hex={c} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className="mb-10 rounded-xl border bg-primary/5 p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Build a full palette from {name}</h2>
          <p className="text-sm text-muted-foreground mb-4">Use the free color tools to generate and export palettes to Tailwind, SCSS, and CSS.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/palette" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">Palette Generator</Link>
            <Link to="/color-wheel" className="rounded-full border px-5 py-2 text-sm font-semibold hover:bg-accent transition-colors">Color Wheel</Link>
          </div>
        </section>

        {/* Related colors */}
        <nav className="pt-6 border-t">
          <p className="text-sm font-medium text-muted-foreground mb-3">Popular colors</p>
          <div className="flex flex-wrap gap-2">
            {namedColors.filter((c) => c.hex !== hex).slice(0, 16).map((c) => (
              <Link
                key={c.hex}
                to={`/color/${c.hex}`}
                className="inline-flex items-center gap-1.5 rounded-full border pl-1.5 pr-3 py-1 text-xs hover:border-primary/40 transition-colors"
              >
                <span className="h-3.5 w-3.5 rounded-full border" style={{ backgroundColor: '#' + c.hex }} />
                {c.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
