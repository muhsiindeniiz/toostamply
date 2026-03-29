import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.deepAutumnColorPalette.title,
  description: seoData.deepAutumnColorPalette.description,
  keywords: seoData.deepAutumnColorPalette.keywords,
  canonical: seoData.deepAutumnColorPalette.canonical,
  ogTitle: seoData.deepAutumnColorPalette.ogTitle,
  ogDescription: seoData.deepAutumnColorPalette.ogDescription,
  h1: 'Deep Autumn Color Palette',
  intro: 'The deep autumn color palette is rich, dark, and intensely warm. Think burnt sienna, olive green, chocolate brown, mustard gold, and deep teal — the saturated, earthy colors of a forest floor in late autumn. Bold and grounding without being harsh.',
  swatches: [
    { hex: '#8B4513', name: 'Burnt Sienna', description: 'Deep warm orange-brown — the defining color of deep autumn' },
    { hex: '#6B7C35', name: 'Olive Green', description: 'Dark yellow-green — earthy and complex' },
    { hex: '#3D2B1F', name: 'Chocolate Brown', description: 'Very deep warm brown — a rich dark neutral' },
    { hex: '#8B6914', name: 'Mustard Gold', description: 'Deep golden yellow — warm and bold' },
    { hex: '#556B2F', name: 'Dark Olive', description: 'Forest green with a warm undertone' },
    { hex: '#7B3F00', name: 'Dark Rust', description: 'Deep red-orange — intense and earthy' },
    { hex: '#4A5240', name: 'Deep Sage', description: 'Dark desaturated green — moody and grounding' },
    { hex: '#9B4400', name: 'Pumpkin Spice', description: 'Warm deep orange — autumnal and spiced' },
    { hex: '#2F4030', name: 'Deep Forest', description: 'Very dark warm green — rich and complex' },
  ],
  characteristics: [
    'Warm undertones (yellow, orange, or bronze base)',
    'Medium to dark value — deep and rich',
    'Moderate to high saturation — bolder than soft autumn',
    'High warmth — these are some of the warmest colors in the palette system',
    'Earthy and organic — browns, olives, sienna, mustard',
    'Pairs beautifully with leather, wood, and natural textures',
  ],
  useCases: [
    { title: 'Luxury Branding', body: 'Deep autumn tones feel premium and established. Ideal for leather goods, spirits, organic beauty, and artisan brands.' },
    { title: 'Web Design', body: 'Creates rich, sophisticated interfaces. Works for portfolio sites, editorial blogs, and premium landing pages.' },
    { title: 'Interior Design', body: 'Deep autumn colors work in living rooms and studies with dark wood, leather furniture, and brass accents.' },
    { title: 'Packaging', body: 'Dark earthy packaging with gold or mustard accents communicates quality and authenticity.' },
    { title: 'Fashion', body: 'Deep autumn season wears burnt sienna, olive, chocolate, and mustard in clothing and accessories.' },
    { title: 'Photography', body: 'Apply deep autumn color grading for moody, warm, richly saturated portrait and nature photography.' },
  ],
  combinations: [
    { label: 'Burnt Sienna + Olive + Chocolate', colors: ['#8B4513', '#6B7C35', '#3D2B1F'] },
    { label: 'Mustard Gold + Dark Rust + Deep Sage', colors: ['#8B6914', '#7B3F00', '#4A5240'] },
    { label: 'Pumpkin + Dark Olive + Deep Forest', colors: ['#9B4400', '#556B2F', '#2F4030'] },
    { label: 'Full Deep Autumn Core Palette', colors: ['#8B4513', '#6B7C35', '#3D2B1F', '#8B6914', '#556B2F'] },
  ],
  related: [
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/green-color-palette', label: 'Green Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is the deep autumn color palette?',
      a: 'The deep autumn color palette is a set of rich, dark, warm earth tones with bold saturation. It includes colors like burnt sienna, olive green, chocolate brown, mustard gold, dark rust, and deep teal. These are warmer and darker than soft autumn, with more depth and intensity.',
    },
    {
      q: 'What HEX colors are in the deep autumn palette?',
      a: 'Key deep autumn HEX codes: Burnt Sienna #8B4513, Olive Green #6B7C35, Chocolate Brown #3D2B1F, Mustard Gold #8B6914, Dark Olive #556B2F, Dark Rust #7B3F00, Pumpkin Spice #9B4400.',
    },
    {
      q: 'What is the difference between dark autumn and deep autumn?',
      a: 'Dark autumn and deep autumn refer to the same seasonal color analysis category. The deep/dark autumn palette is characterized by warm, dark, and richly saturated earth tones. It is darker and bolder than soft autumn, with higher contrast and more intensity.',
    },
    {
      q: 'Can I use deep autumn colors in web design?',
      a: 'Yes. Deep autumn colors are excellent for premium web design. Use chocolate brown or deep forest as background tones, mustard or burnt sienna as accent colors, and off-white or warm cream for text. Always check WCAG contrast ratios for accessibility.',
    },
    {
      q: 'What colors go with deep autumn?',
      a: 'Deep autumn colors pair best with each other — burnt sienna with olive green, chocolate with mustard, dark rust with deep sage. Neutral pairings work with warm cream, ivory, or off-white. Avoid cool grays, bright whites, or neon colors which clash with the warm palette.',
    },
  ],
};

export default function DeepAutumnColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
