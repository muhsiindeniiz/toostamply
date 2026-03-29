import SeasonalColorPalettePage from './SeasonalColorPalettePage';

const config = {
  title: 'Warm Autumn Color Palette — Warm Autumn Colours, HEX Codes & Color Analysis | TooStamply',
  description: 'Discover the warm autumn color palette: terracotta, burnt orange, copper, and amber. HEX codes, warm autumn colour analysis, and styling tips. The richest, most golden autumn sub-season.',
  keywords: 'warm autumn color palette, warm autumn colour palette, warm autumn colors, warm autumn colours, warm autumn season, warm autumn color analysis, autumn color palette, warm fall color palette',
  canonical: 'https://www.toostamply.com/warm-autumn-color-palette',
  ogTitle: 'Warm Autumn Color Palette — Warm Autumn Colours, HEX Codes & Styling',
  ogDescription: 'Terracotta, burnt orange, copper, amber. Complete warm autumn colour palette with HEX codes and color analysis guide.',
  h1: 'Warm Autumn Color Palette',
  intro: 'The warm autumn color palette represents the deepest warmth in the autumn family — rich terracottas, burnt oranges, golden browns, copper, and earthy olives. These colors carry the most intense warmth of any season, with bronze and gold undertones that complement warm, golden complexions in personal color analysis.',
  swatches: [
    { hex: '#C4704F', name: 'Terracotta', description: 'Warm red-orange clay — the signature earth tone of warm autumn' },
    { hex: '#CC5500', name: 'Burnt Orange', description: 'Deep, vivid orange — intense warmth and autumn fire' },
    { hex: '#8B6914', name: 'Golden Brown', description: 'Rich warm brown with golden undertone — autumn harvest fields' },
    { hex: '#C68642', name: 'Caramel', description: 'Sweet, warm golden tan — smooth caramel and honey tones' },
    { hex: '#6B7C35', name: 'Warm Olive', description: 'Yellow-green with warm depth — earthy and organic' },
    { hex: '#006D5B', name: 'Deep Teal', description: 'Cool-leaning teal — the contrasting accent of the warm autumn palette' },
    { hex: '#B87333', name: 'Copper', description: 'Metallic warm orange-brown — the defining metallic of warm autumn' },
    { hex: '#FFBF00', name: 'Amber', description: 'Glowing golden yellow — like amber resin and autumn light' },
    { hex: '#4A0F0F', name: 'Mahogany', description: 'Very deep red-brown — the darkest anchor of the warm autumn palette' },
  ],
  characteristics: [
    'Deepest warmth of all autumn sub-seasons — gold, bronze, and orange dominate',
    'Higher contrast than soft autumn, less dark than deep autumn',
    'Earthy and rich — inspired by spices, leather, metals, and harvest tones',
    'No cool or muted tones — every color has a warm, golden base',
    'Strong metallic affinity — copper and gold are natural fits',
    'Intense and grounded — not pastel or light in any way',
  ],
  useCases: [
    { title: 'Warm Autumn Personal Color Analysis', body: 'In seasonal color analysis, warm autumn is for people with warm golden or peachy skin, auburn or golden brown hair, and brown, hazel, or warm green eyes. This palette is specifically curated to flatter their natural coloring.' },
    { title: 'Autumn Fashion Styling', body: 'Burnt orange coats, terracotta knitwear, caramel leather bags, and copper accessories — warm autumn is one of the richest seasons for fashion styling.' },
    { title: 'Earthy Interior Design', body: 'Terracotta walls, mahogany furniture, warm olive textiles, and copper accents create warm autumn interiors that feel rich and welcoming.' },
    { title: 'Leather Goods Branding', body: 'Copper, caramel, and golden brown are natural colors for leather goods brands — bags, shoes, and belts benefit from the tactile richness of warm autumn tones.' },
    { title: 'Artisan & Craft Brands', body: 'Pottery, candle, and handmade goods brands use warm autumn colors to convey craftsmanship, authenticity, and natural materials.' },
    { title: 'Spice & Food Packaging', body: 'Terracotta, amber, and burnt orange are the colors of turmeric, paprika, and cinnamon — ideal for spice brands, health foods, and artisan food packaging.' },
  ],
  combinations: [
    { label: 'Spice — Terracotta + Burnt Orange + Golden Brown', colors: ['#C4704F', '#CC5500', '#8B6914'] },
    { label: 'Earth — Caramel + Copper + Mahogany', colors: ['#C68642', '#B87333', '#4A0F0F'] },
    { label: 'Nature — Warm Olive + Deep Teal + Amber', colors: ['#6B7C35', '#006D5B', '#FFBF00'] },
    { label: 'Full Warm Autumn Palette', colors: ['#C4704F', '#CC5500', '#C68642', '#B87333', '#FFBF00'] },
  ],
  related: [
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
    { to: '/autumn-color-palette', label: 'Autumn Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is the warm autumn color palette?',
      a: 'The warm autumn color palette is one of the three autumn sub-seasons in seasonal color analysis. It is characterized by the deepest, most intense warm tones of any season — terracotta, burnt orange, golden brown, copper, caramel, and amber. These colors have no cool undertones and are rich, earthy, and highly saturated compared to soft autumn.',
    },
    {
      q: 'What is the difference between warm autumn and soft autumn?',
      a: 'Warm autumn is more intense and saturated than soft autumn. Soft autumn colors are muted and gentle — dusty rose, sage green, camel. Warm autumn colors are vivid and rich — burnt orange, terracotta, copper. Both are warm-toned, but warm autumn has higher contrast and bolder, more golden hues. Soft autumn blends harmoniously; warm autumn makes a statement.',
    },
    {
      q: 'What colors suit warm autumn in color analysis?',
      a: 'People with warm autumn coloring (golden or peachy skin, auburn or warm brown hair, brown or hazel eyes) are best suited by burnt orange, terracotta, caramel, golden brown, warm olive, copper, and amber. Avoid cool-toned colors like silver, icy blue, and pink. Deep teal is an occasional contrast color that works for warm autumn.',
    },
    {
      q: 'What clothing colors are recommended for warm autumn?',
      a: 'Warm autumn clothing recommendations include: burnt orange coats and jackets, terracotta tops and dresses, caramel and golden brown knitwear, warm olive trousers and trench coats, copper and amber accessories, and mahogany or dark brown boots and bags. These tones harmonize with warm autumn natural coloring rather than competing with it.',
    },
    {
      q: 'How do I use warm autumn colors in branding?',
      a: 'Use terracotta or burnt orange as your primary brand color for a warm, earthy feel. Pair with caramel or golden brown as a secondary tone and copper as a metallic accent. Warm autumn palettes work well for artisan, food, leather goods, wellness, and sustainable brands. Avoid stark white backgrounds — use warm cream or golden beige instead.',
    },
  ],
};

export default function WarmAutumnColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
