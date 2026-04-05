import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.greenColorPalette.title,
  description: seoData.greenColorPalette.description,
  keywords: seoData.greenColorPalette.keywords,
  canonical: seoData.greenColorPalette.canonical,
  ogTitle: seoData.greenColorPalette.ogTitle,
  ogDescription: seoData.greenColorPalette.ogDescription,
  h1: 'Green Color Palette',
  intro: 'Explore every shade of green — from deep forest green and dark olive to bright emerald, soft sage, and fresh mint. Green is the color of nature, growth, and sustainability — one of the most versatile colors in design. Find the perfect green HEX codes for branding, web design, and decor.',
  swatches: [
    { hex: '#14532D', name: 'Forest Green', description: 'Deep, rich green — nature, luxury, and depth' },
    { hex: '#16A34A', name: 'Emerald Green', description: 'Vivid jewel-toned green — bold and prestigious' },
    { hex: '#22C55E', name: 'Bright Green', description: 'Energetic, fresh green — optimistic and modern' },
    { hex: '#86EFAC', name: 'Light Green', description: 'Soft lime-green — fresh and friendly' },
    { hex: '#9CAF88', name: 'Sage Green', description: 'Muted, earthy green — calm and sophisticated' },
    { hex: '#6B7C35', name: 'Olive Green', description: 'Warm yellow-green — earthy and natural' },
    { hex: '#BBF7D0', name: 'Mint Green', description: 'Very light, fresh green — clean and airy' },
    { hex: '#2D6A4F', name: 'Hunter Green', description: 'Dark teal-green — traditional and established' },
    { hex: '#D4F1C4', name: 'Pale Sage', description: 'Almost-white green — minimal and natural' },
  ],
  characteristics: [
    'Ranges from very dark (forest, hunter) to very light (mint, pale sage)',
    'Warm greens (olive, sage) have yellow undertones',
    'Cool greens (emerald, mint) have blue undertones',
    'Associated with nature, growth, health, and sustainability',
    'Works in both organic/natural and modern/digital design contexts',
    'Extremely popular in 2020s design — especially sage and dark green',
  ],
  useCases: [
    { title: 'Sustainable & Eco Brands', body: 'Green is the universal language of sustainability. Forest green, emerald, and olive convey environmental commitment and natural integrity.' },
    { title: 'Health & Wellness', body: 'Fresh greens (bright, mint, light) communicate health, vitality, and cleanliness. Widely used in food, fitness, and wellness brands.' },
    { title: 'Luxury & Fashion', body: 'Emerald and dark forest green are experiencing a major luxury moment. Gucci, Bottega Veneta, and many premium brands use deep greens.' },
    { title: 'Interior Design', body: 'Sage green is the dominant interior trend of the decade — walls, cabinetry, textiles. Dark green accent walls are equally popular.' },
    { title: 'Financial & Finance', body: 'Green\'s association with money and growth makes it common in fintech, investing, and banking interfaces.' },
    { title: 'Web & App Design', body: 'Success states, CTAs, and growth indicators are often green. Sage works beautifully as a soft background for lifestyle brands.' },
  ],
  combinations: [
    { label: 'Emerald + Gold + Off-White (Luxury)', colors: ['#16A34A', '#C9A84C', '#FAF9F6'] },
    { label: 'Sage + Warm Beige + Terracotta', colors: ['#9CAF88', '#C9B99A', '#C4956A'] },
    { label: 'Forest + Cream + Dark Brown', colors: ['#14532D', '#FDF8F0', '#3D2B1F'] },
    { label: 'Green Gradient (Dark to Light)', colors: ['#14532D', '#2D6A4F', '#16A34A', '#86EFAC', '#BBF7D0'] },
  ],
  related: [
    { to: '/blue-color-palette', label: 'Blue Color Palette' },
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What are the most popular shades of green?',
      a: 'The most popular green shades are sage green (#9CAF88), forest green (#14532D), emerald (#16A34A), olive green (#6B7C35), mint (#BBF7D0), and hunter green (#2D6A4F). Sage green has been the dominant interior and fashion color of the 2020s.',
    },
    {
      q: 'What HEX code is sage green?',
      a: 'Sage green typically falls around #9CAF88 (muted, warm sage) or #B2B8A3 (cooler sage-gray). The exact HEX varies by interpretation — sage green is a desaturated, slightly gray-green with warm or cool undertones depending on the variant.',
    },
    {
      q: 'What is the difference between sage, olive, and forest green?',
      a: 'Sage green (#9CAF88) is light and muted — a gray-green with low saturation. Olive green (#6B7C35) is warmer and more yellow-green, with medium depth. Forest green (#14532D) is very dark and rich — a deep, natural green with blue undertones.',
    },
    {
      q: 'What colors go with green?',
      a: 'Green pairs well with: white (clean, fresh), gold or brass (luxurious), terracotta or warm earth tones (natural and grounded), navy blue (classic contrast), and beige or cream (soft and organic). Sage pairs especially well with warm neutrals and earthy tones.',
    },
    {
      q: 'How do I extract a green color palette from an image?',
      a: 'Upload a photo with green tones — forest photographs, plant close-ups, or garden imagery — to TooStamply\'s color palette generator. Use the "Dominant" or "Muted" algorithm to extract natural green shades. You\'ll get HEX codes with full 50–900 shade scales ready for design or development.',
    },
    {
      q: 'Is green a good color for web design?',
      a: 'Yes — green is excellent in web design. Sage and muted greens work beautifully as backgrounds for lifestyle and wellness brands. Emerald and forest green create premium, high-end aesthetics. Bright greens work for CTAs and success states. Always verify WCAG contrast for text on green backgrounds.',
    },
  ],
};

export default function GreenColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
