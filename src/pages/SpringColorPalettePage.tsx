import SeasonalColorPalettePage from './SeasonalColorPalettePage';

const config = {
  title: 'Spring Color Palette — Fresh Spring Colors, HEX Codes & Color Schemes | TooStamply',
  description: 'Explore the spring color palette: cherry blossom pink, fresh mint, sky blue, daffodil yellow, and lavender. HEX codes for all spring colours. Spring color scheme for design, fashion, and weddings.',
  keywords: 'spring color palette, spring colors, spring color scheme, spring colour palette, spring color combinations, pastel spring palette, spring aesthetic colors, spring color ideas',
  canonical: 'https://www.toostamply.com/spring-color-palette',
  ogTitle: 'Spring Color Palette — Fresh Spring Colors, HEX Codes & Color Schemes',
  ogDescription: 'Cherry blossom pink, fresh mint, sky blue, daffodil yellow and more. Complete spring color palette with HEX codes. Free generator.',
  h1: 'Spring Color Palette',
  intro: 'The spring color palette captures the freshness and renewal of the season — cherry blossom pinks, soft sky blues, daffodil yellows, and lush greens. These colors are light, bright, and nature-inspired, evoking blooming gardens, warm breezes, and new beginnings.',
  swatches: [
    { hex: '#FFB7C5', name: 'Cherry Blossom Pink', description: 'Delicate, soft pink — the iconic color of spring blossoms' },
    { hex: '#98E4C2', name: 'Fresh Mint', description: 'Cool, refreshing green — like new spring leaves' },
    { hex: '#87CEEB', name: 'Sky Blue', description: 'Soft, open blue — clear spring skies' },
    { hex: '#FFD700', name: 'Daffodil Yellow', description: 'Bright, cheerful yellow — the energy of spring sunshine' },
    { hex: '#E6CCFF', name: 'Lavender', description: 'Light purple-toned lavender — soft and dreamy' },
    { hex: '#B2C9AD', name: 'Sage Green', description: 'Muted soft green — fresh garden foliage' },
    { hex: '#FFCBA4', name: 'Peach Blossom', description: 'Warm peachy tone — gentle and approachable' },
    { hex: '#C8A4D4', name: 'Soft Lilac', description: 'Dusty purple-pink — spring wildflowers' },
    { hex: '#90EE90', name: 'Grass Green', description: 'Fresh, vivid green — new spring grass' },
  ],
  characteristics: [
    'Fresh, light, and nature-inspired tones',
    'Warm pinks and yellows balanced by cool greens and blues',
    'No dark or muted tones — high brightness with soft saturation',
    'Evokes blooming flowers, open skies, and new growth',
    'Pastel-adjacent but slightly more vivid than true pastels',
    'Harmonious and joyful — not bold or heavy',
  ],
  useCases: [
    { title: 'Spring Fashion', body: 'These tones translate beautifully to spring collections — cherry blossom pink, lavender, and peach blossom work across apparel, accessories, and lookbooks.' },
    { title: 'Wedding Color Schemes', body: 'Spring weddings often feature blush pinks, sage green, and soft lilac. This palette is ideal for invitations, floral arrangements, and venue décor.' },
    { title: 'Easter Design', body: 'Daffodil yellow, sky blue, lavender, and fresh mint are classic Easter color combinations for packaging, greeting cards, and social media.' },
    { title: 'Garden & Outdoor Brands', body: 'Garden centers, outdoor events, and landscaping brands benefit from the fresh, natural energy of spring greens and florals.' },
    { title: 'Baby Products', body: 'The soft, gentle tones in the spring palette — peach blossom, soft lilac, and baby blues — are perfect for nursery décor and baby product packaging.' },
    { title: 'Outdoor Events', body: 'Farmers markets, spring festivals, and outdoor pop-ups use these colors in signage, tents, and branding to feel fresh and welcoming.' },
  ],
  combinations: [
    { label: 'Bloom — Cherry Blossom Pink + Peach Blossom + Daffodil Yellow', colors: ['#FFB7C5', '#FFCBA4', '#FFD700'] },
    { label: 'Garden — Fresh Mint + Grass Green + Sage Green', colors: ['#98E4C2', '#90EE90', '#B2C9AD'] },
    { label: 'Sky — Sky Blue + Lavender + Soft Lilac', colors: ['#87CEEB', '#E6CCFF', '#C8A4D4'] },
    { label: 'Full Spring Palette', colors: ['#FFB7C5', '#98E4C2', '#87CEEB', '#FFD700', '#E6CCFF'] },
  ],
  related: [
    { to: '/summer-color-palette', label: 'Summer Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is a spring color palette?',
      a: 'A spring color palette is a set of fresh, light, nature-inspired colors that evoke the spring season — blooming flowers, new leaves, clear skies, and warm sunshine. Spring colors include cherry blossom pink, daffodil yellow, sky blue, fresh mint, lavender, and sage green. They are bright and soft but not dark or muted.',
    },
    {
      q: 'What colors are in the spring color palette?',
      a: 'Classic spring colors include Cherry Blossom Pink #FFB7C5, Fresh Mint #98E4C2, Sky Blue #87CEEB, Daffodil Yellow #FFD700, Lavender #E6CCFF, Sage Green #B2C9AD, Peach Blossom #FFCBA4, Soft Lilac #C8A4D4, and Grass Green #90EE90. These tones are high in brightness with soft, natural saturation.',
    },
    {
      q: 'How is a spring color palette different from a summer color palette?',
      a: 'Spring palettes lean lighter and more pastel-adjacent, with a mix of warm florals and cool greens and blues. Summer palettes are more saturated and vibrant — think coral, turquoise, and hot pink rather than cherry blossom and lavender. Spring feels gentle and fresh; summer feels bold and energetic.',
    },
    {
      q: 'How do I use a spring color palette in graphic design?',
      a: 'Use cherry blossom pink or daffodil yellow as hero colors and pair them with sage green or sky blue as supporting tones. White or off-white works well as a background to let spring colors breathe. Avoid heavy drop shadows or dark outlines — spring design feels light and airy.',
    },
    {
      q: 'Can I extract a spring color palette from a photo?',
      a: 'Yes. Upload a spring landscape, floral bouquet, or garden photo to TooStamply\'s color palette generator. Use the "Vibrant" or "Pastel" extraction mode to pull cherry blossoms, grass greens, and sky blues. This is a fast way to build a custom spring palette from real seasonal imagery.',
    },
  ],
};

export default function SpringColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
