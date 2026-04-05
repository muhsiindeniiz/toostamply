import SeasonalColorPalettePage from './SeasonalColorPalettePage';

const config = {
  title: 'Autumn Color Palette — Fall Colors, HEX Codes & Color Schemes | TooStamply',
  description: 'Explore the autumn color palette: rust orange, golden yellow, forest green, and burgundy. HEX codes for all fall colors. Warm autumn colour palette for design, fashion, and interior styling.',
  keywords: 'autumn color palette, fall color palette, autumn colors, fall colors, autumn colour palette, warm autumn color palette, warm autumn colour palette, fall color scheme, autumn color scheme, autumn color combinations',
  canonical: 'https://www.toostamply.com/autumn-color-palette',
  ogTitle: 'Autumn Color Palette — Fall Colors, HEX Codes & Warm Autumn Colour Palette',
  ogDescription: 'Rust orange, golden yellow, forest green, burgundy and more. Complete autumn / fall color palette with HEX codes. Free palette generator.',
  h1: 'Autumn Color Palette',
  intro: 'The autumn color palette draws from the rich, warm tones of the fall season — rust orange, golden yellow, deep red, forest green, and earthy browns. These colors are warm, cozy, and grounded, evoking crisp air, falling leaves, harvest festivals, and fireside warmth.',
  swatches: [
    { hex: '#B7410E', name: 'Rust Orange', description: 'Deep warm orange — the color of dried autumn leaves and aged iron' },
    { hex: '#DAA520', name: 'Golden Yellow', description: 'Rich, warm gold — harvest fields and maple canopies' },
    { hex: '#228B22', name: 'Forest Green', description: 'Deep, saturated green — evergreen trees in fall landscapes' },
    { hex: '#800020', name: 'Burgundy', description: 'Dark wine red — rich, sophisticated autumn depth' },
    { hex: '#FF7518', name: 'Pumpkin', description: 'Vivid warm orange — October pumpkins and fall harvest' },
    { hex: '#8B5E3C', name: 'Warm Brown', description: 'Earthy mid-brown — bark, soil, and autumn earth tones' },
    { hex: '#E1AD01', name: 'Mustard', description: 'Muted golden yellow — classic fall mustard fields' },
    { hex: '#8B0000', name: 'Deep Red', description: 'Dark, intense red — fallen red oak leaves in late autumn' },
    { hex: '#808000', name: 'Olive', description: 'Yellow-green brown — autumnal olive trees and dried herbs' },
  ],
  characteristics: [
    'Warm, rich, and earthy — dominated by oranges, reds, and yellows',
    'Evokes changing leaves, harvest, and cozy interiors',
    'Medium to high depth — not pastel or light',
    'Natural and organic — no neons or cool tones',
    'High versatility across fashion, interior design, and branding',
    'Balanced between warm vibrance (pumpkin) and deep richness (burgundy)',
  ],
  useCases: [
    { title: 'Fall Fashion', body: 'Rust orange, mustard, burgundy, and warm brown are the foundation of every autumn wardrobe. These tones work across knitwear, outerwear, and accessories.' },
    { title: 'Harvest & Thanksgiving Design', body: 'Golden yellow, pumpkin, and warm brown are synonymous with harvest themes — ideal for Thanksgiving invitations, menus, and packaging.' },
    { title: 'Earthy Brands', body: 'Sustainable, artisan, and natural brands often use autumn palettes to convey warmth, authenticity, and groundedness.' },
    { title: 'Autumn Weddings', body: 'Burgundy, rust orange, and mustard create stunning autumn wedding palettes — particularly when combined with dried florals and wooden textures.' },
    { title: 'Seasonal Marketing', body: 'Fall campaigns for food, beverage, home goods, and lifestyle brands lean heavily on autumn color schemes to trigger seasonal association.' },
    { title: 'Interior Design', body: 'Burnt sienna walls, mustard throw pillows, and forest green accents — the autumn palette brings warmth and richness to residential and commercial spaces.' },
  ],
  combinations: [
    { label: 'Harvest — Rust Orange + Golden Yellow + Mustard', colors: ['#B7410E', '#DAA520', '#E1AD01'] },
    { label: 'Forest — Forest Green + Olive + Warm Brown', colors: ['#228B22', '#808000', '#8B5E3C'] },
    { label: 'Warm — Pumpkin + Burgundy + Deep Red', colors: ['#FF7518', '#800020', '#8B0000'] },
    { label: 'Full Autumn Palette', colors: ['#B7410E', '#DAA520', '#800020', '#FF7518', '#228B22'] },
  ],
  related: [
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
    { to: '/warm-autumn-color-palette', label: 'Warm Autumn Color Palette' },
    { to: '/winter-color-palette', label: 'Winter Color Palette' },
    { to: '/spring-color-palette', label: 'Spring Color Palette' },
    { to: '/color-schemes', label: 'Color Schemes Generator' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is an autumn color palette?',
      a: 'An autumn color palette is a set of warm, rich, earthy colors inspired by the fall season — the changing leaves, harvest landscapes, and cozy interiors of autumn. It includes rust orange, golden yellow, forest green, burgundy, pumpkin, warm brown, mustard, deep red, and olive. These tones are warm-undertoned and range from vivid (pumpkin) to deep (burgundy).',
    },
    {
      q: 'Is there a difference between "autumn" and "fall" colors?',
      a: '"Autumn" and "fall" refer to the same season — autumn is the British English term, fall is the American English term. The color palettes are identical. Both describe the warm, earthy tones of the season: oranges, reds, yellows, and browns. Searches for "autumn color palette" and "fall color palette" refer to the same thing.',
    },
    {
      q: 'What HEX codes are in the autumn color palette?',
      a: 'Key autumn color HEX codes: Rust Orange #B7410E, Golden Yellow #DAA520, Forest Green #228B22, Burgundy #800020, Pumpkin #FF7518, Warm Brown #8B5E3C, Mustard #E1AD01, Deep Red #8B0000, Olive #808000. Copy these directly into your design tool for accurate autumn color reproduction.',
    },
    {
      q: 'How do I combine autumn colors in a design?',
      a: 'Start with one warm anchor color (rust orange or pumpkin) and pair with a deep tone (burgundy or deep red) for contrast. Add a neutral like warm brown or olive to ground the palette. For a three-color combination, the "Harvest" set of Rust Orange, Golden Yellow, and Mustard is a reliable starting point for autumn-themed designs.',
    },
    {
      q: 'Can I use an autumn color palette for interior design?',
      a: 'Absolutely. Autumn palettes are among the most popular for interior design — particularly for living rooms and dining rooms in the fall season. Use forest green or burgundy as a statement wall color, warm brown and mustard in textiles and cushions, and pumpkin as an accent in ceramics and décor. These tones work well with natural wood, linen, and leather textures.',
    },
  ],
};

export default function AutumnColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
