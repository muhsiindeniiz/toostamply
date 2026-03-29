import SeasonalColorPalettePage from './SeasonalColorPalettePage';

const config = {
  title: 'Summer Color Palette — Vibrant Summer Colors, HEX Codes & Color Schemes | TooStamply',
  description: 'Discover the summer color palette: ocean blue, coral, turquoise, and sunshine yellow. HEX codes for all summer colors. Summer colour palette for beach branding, fashion, and tropical design.',
  keywords: 'summer color palette, summer colors, summer color scheme, summer colour palette, tropical color palette, beach color palette, summer color combinations, bright summer colors',
  canonical: 'https://www.toostamply.com/summer-color-palette',
  ogTitle: 'Summer Color Palette — Vibrant Summer Colors, HEX Codes & Tropical Schemes',
  ogDescription: 'Ocean blue, coral, turquoise, sunshine yellow and more. Complete summer colour palette with HEX codes. Free generator.',
  h1: 'Summer Color Palette',
  intro: 'The summer color palette is vibrant, warm, and full of energy — think ocean blues, coral sunsets, turquoise waters, and sunshine yellow. These high-saturation colors capture the tropical heat of summer and work beautifully in fashion, marketing, and social media.',
  swatches: [
    { hex: '#006994', name: 'Ocean Blue', description: 'Deep, rich blue — the color of open sea water' },
    { hex: '#F4A460', name: 'Sandy Beige', description: 'Warm sandy tone — sun-bleached beach sand' },
    { hex: '#FF6B6B', name: 'Coral', description: 'Vivid warm red-pink — tropical coral reefs and summer sunsets' },
    { hex: '#40E0D0', name: 'Turquoise', description: 'Bright cyan-green — clear tropical waters' },
    { hex: '#FFD700', name: 'Sunshine Yellow', description: 'Intense golden yellow — peak summer sunshine' },
    { hex: '#FC6C85', name: 'Watermelon Pink', description: 'Juicy pink-red — the taste of summer fruit' },
    { hex: '#4CAF50', name: 'Palm Green', description: 'Rich, lush green — tropical palm fronds' },
    { hex: '#9DC3C1', name: 'Seafoam', description: 'Soft muted teal — gentle ocean seafoam' },
    { hex: '#FC8EAC', name: 'Flamingo', description: 'Warm pink — tropical flamingos and summer florals' },
  ],
  characteristics: [
    'Vibrant, warm, and energetic — high saturation throughout',
    'Warm oranges and pinks balanced with cool ocean blues',
    'Tropical feel — inspired by beaches, sea, and sunshine',
    'Bold and lively — not muted or earthy',
    'High contrast between warm and cool tones',
    'Joyful and playful — perfect for summer campaigns',
  ],
  useCases: [
    { title: 'Beachwear Brands', body: 'Ocean blue, turquoise, and coral are the go-to colors for swimwear, surf brands, and beach accessories. These colors immediately communicate summer.' },
    { title: 'Travel & Tourism', body: 'Tropical summer palettes dominate travel marketing — palm green, turquoise water, and sunshine yellow evoke destination aspirations.' },
    { title: 'Summer Events', body: 'Outdoor concerts, summer festivals, and beach parties use high-energy summer colors in banners, wristbands, and event collateral.' },
    { title: 'Food & Drink', body: 'Watermelon pink, sunshine yellow, and coral are perfect for summer beverage brands, ice cream packaging, and fresh food marketing.' },
    { title: 'Outdoor Marketing', body: 'These saturated tones hold up in bright sunlight and outdoor signage — critical for summer campaigns where materials are seen outdoors.' },
    { title: 'Social Media Aesthetics', body: 'Summer color palettes are among the most searched aesthetics on Pinterest and Instagram. Use this palette for cohesive summer grid content.' },
  ],
  combinations: [
    { label: 'Beach — Ocean Blue + Turquoise + Sandy Beige', colors: ['#006994', '#40E0D0', '#F4A460'] },
    { label: 'Tropical — Watermelon Pink + Sunshine Yellow + Palm Green', colors: ['#FC6C85', '#FFD700', '#4CAF50'] },
    { label: 'Sunset — Coral + Flamingo + Sunshine Yellow', colors: ['#FF6B6B', '#FC8EAC', '#FFD700'] },
    { label: 'Full Summer Palette', colors: ['#006994', '#FF6B6B', '#40E0D0', '#FFD700', '#FC6C85'] },
  ],
  related: [
    { to: '/spring-color-palette', label: 'Spring Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is a summer color palette?',
      a: 'A summer color palette is a vibrant, high-saturation set of colors inspired by warm-weather environments — beaches, tropical destinations, sunshine, and ocean water. It features colors like coral, turquoise, ocean blue, sunshine yellow, and watermelon pink. Summer palettes are energetic and bold, unlike the softer tones of spring.',
    },
    {
      q: 'What colors are in the summer color palette?',
      a: 'The summer color palette includes Ocean Blue #006994, Sandy Beige #F4A460, Coral #FF6B6B, Turquoise #40E0D0, Sunshine Yellow #FFD700, Watermelon Pink #FC6C85, Palm Green #4CAF50, Seafoam #9DC3C1, and Flamingo #FC8EAC. These are warm, vibrant, and tropical in character.',
    },
    {
      q: 'How is the summer color palette different from the spring color palette?',
      a: 'Summer colors are more saturated and bold — coral, turquoise, and hot pink replace spring\'s softer cherry blossom and lavender. Spring palettes feel gentle and pastel-adjacent; summer palettes feel energetic and tropical. Summer also leans into warm-weather lifestyle cues like beach and ocean, while spring evokes gardens and florals.',
    },
    {
      q: 'How do I use a summer color palette in UI design?',
      a: 'Use ocean blue or turquoise as your primary brand color with coral or sunshine yellow as an accent. Sandy beige and seafoam work as neutral backgrounds. Be mindful of contrast ratios — vibrant summer colors can be hard to read on light backgrounds. Pair coral or ocean blue text against white for WCAG compliance.',
    },
    {
      q: 'Can I combine multiple summer colors without them clashing?',
      a: 'Yes. The key is using a dominant color (like ocean blue or turquoise), one warm accent (coral or sunshine yellow), and a neutral (sandy beige or seafoam) to prevent visual overload. Avoid using more than three saturated colors at high intensity simultaneously — let one lead and use others sparingly.',
    },
  ],
};

export default function SummerColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
