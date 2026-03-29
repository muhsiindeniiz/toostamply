import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.deepWinterColorPalette.title,
  description: seoData.deepWinterColorPalette.description,
  keywords: seoData.deepWinterColorPalette.keywords,
  canonical: seoData.deepWinterColorPalette.canonical,
  ogTitle: seoData.deepWinterColorPalette.ogTitle,
  ogDescription: seoData.deepWinterColorPalette.ogDescription,
  h1: 'Deep Winter Color Palette',
  intro: 'The deep winter color palette is bold, cool, and high-contrast. Think true red, deep navy, emerald green, royal purple, black, and icy white — intense, jewel-toned colors with a cool undertone. Nothing soft, nothing muted — deep winter is powerful and dramatic.',
  swatches: [
    { hex: '#CC0000', name: 'True Red', description: 'Pure, saturated red — the signature deep winter statement color' },
    { hex: '#003366', name: 'Deep Navy', description: 'Very dark cool blue — authoritative and elegant' },
    { hex: '#006633', name: 'Emerald Green', description: 'Rich jewel-toned green — bold and cool' },
    { hex: '#660099', name: 'Royal Purple', description: 'Deep, saturated violet — dramatic and sophisticated' },
    { hex: '#1A1A2E', name: 'Near Black', description: 'Very dark navy-black — the deep winter dark neutral' },
    { hex: '#F0F0FF', name: 'Icy White', description: 'Cool, bluish white — the pure light neutral of deep winter' },
    { hex: '#CC0066', name: 'Deep Fuchsia', description: 'Dark, vivid cool pink — bold and high-contrast' },
    { hex: '#00CCCC', name: 'Icy Teal', description: 'Bright, cool teal — vibrant and crystalline' },
    { hex: '#000080', name: 'True Navy', description: 'Classic navy blue — the most versatile deep winter color' },
  ],
  characteristics: [
    'Cool undertones (blue or blue-pink base)',
    'Dark to medium value — rich and deep',
    'High saturation — vivid and jewel-toned',
    'High contrast — bold darks and icy lights',
    'No warmth — never yellow, orange, or warm red',
    'Dramatic and striking — the highest contrast seasonal palette',
  ],
  useCases: [
    { title: 'Luxury & High-End Brands', body: 'Deep, jewel-toned colors communicate authority, sophistication, and premium quality. Perfect for tech, finance, and luxury fashion.' },
    { title: 'Tech & SaaS Products', body: 'Deep navy, emerald, and black create sleek, modern digital interfaces with strong visual hierarchy.' },
    { title: 'Event & Entertainment', body: 'High-contrast deep winter colors are powerful for event branding, music, and entertainment — bold and unforgettable.' },
    { title: 'Editorial Design', body: 'Magazine layouts, book covers, and editorial photography benefit from the drama of deep winter colors.' },
    { title: 'Fashion', body: 'True red, deep navy, royal purple, and emerald are the signature wardrobe colors of the deep winter season.' },
    { title: 'Web Design', body: 'Creates powerful, high-contrast web interfaces. Dark navy backgrounds with icy white text and emerald or red accents.' },
  ],
  combinations: [
    { label: 'True Red + Deep Navy + Icy White', colors: ['#CC0000', '#003366', '#F0F0FF'] },
    { label: 'Emerald + Royal Purple + Near Black', colors: ['#006633', '#660099', '#1A1A2E'] },
    { label: 'Deep Fuchsia + Icy Teal + True Navy', colors: ['#CC0066', '#00CCCC', '#000080'] },
    { label: 'Full Deep Winter Core Palette', colors: ['#CC0000', '#003366', '#006633', '#660099', '#1A1A2E'] },
  ],
  related: [
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/blue-color-palette', label: 'Blue Color Palette' },
    { to: '/green-color-palette', label: 'Green Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is the deep winter color palette?',
      a: 'The deep winter color palette is a set of bold, cool, and high-contrast jewel tones. It includes true red, deep navy, emerald green, royal purple, near-black, and icy white. These colors have cool undertones, high saturation, and dramatic contrast — the most powerful of all seasonal color palettes.',
    },
    {
      q: 'What HEX colors are in the deep winter palette?',
      a: 'Key deep winter HEX codes: True Red #CC0000, Deep Navy #003366, Emerald Green #006633, Royal Purple #660099, Near Black #1A1A2E, Icy White #F0F0FF, Deep Fuchsia #CC0066, Icy Teal #00CCCC, True Navy #000080.',
    },
    {
      q: 'What is the difference between deep winter and cool winter?',
      a: 'Cool winter (also called true or clear winter) is the most saturated and highest-contrast winter sub-season. Deep winter shares the cool undertones but leans darker and slightly less icy — the colors have more depth and weight. Both avoid warm, muted, or earthy tones.',
    },
    {
      q: 'Can I use the deep winter palette in web design?',
      a: 'Yes — the deep winter palette creates powerful, sophisticated web interfaces. A common combination is a deep navy or near-black background (#003366 or #1A1A2E) with icy white text (#F0F0FF) and true red or emerald accents. This achieves very high WCAG contrast ratios.',
    },
    {
      q: 'What colors go with deep winter?',
      a: 'Deep winter colors pair best with other deep winter tones. True red pairs with navy and white. Emerald pairs with black and fuchsia. Royal purple pairs with icy teal. Always keep combinations cool and high-contrast — avoid warm, earthy, or muted colors.',
    },
  ],
};

export default function DeepWinterColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
