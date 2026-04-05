import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.pastelColorPalette.title,
  description: seoData.pastelColorPalette.description,
  keywords: seoData.pastelColorPalette.keywords,
  canonical: seoData.pastelColorPalette.canonical,
  ogTitle: seoData.pastelColorPalette.ogTitle,
  ogDescription: seoData.pastelColorPalette.ogDescription,
  h1: 'Pastel Color Palette',
  intro: 'Pastel color palettes feature soft, light, low-saturation tones created by mixing vivid colors with white. Pastel pink, pastel blue, mint green, lavender, peach, and soft yellow — gentle and dreamy colors used widely in design, fashion, and decor.',
  swatches: [
    { hex: '#FFB3C6', name: 'Pastel Pink', description: 'Soft, light pink — the most iconic pastel color' },
    { hex: '#AEC6E8', name: 'Pastel Blue', description: 'Light sky blue — calm and airy' },
    { hex: '#B5EAD7', name: 'Mint Green', description: 'Light, fresh green-mint — clean and soothing' },
    { hex: '#E6CCFF', name: 'Lavender', description: 'Soft purple — dreamy and delicate' },
    { hex: '#FFDAC1', name: 'Peach', description: 'Warm light orange-pink — sweet and friendly' },
    { hex: '#FFFACD', name: 'Pastel Yellow', description: 'Soft, buttery yellow — cheerful and light' },
    { hex: '#C5E0DC', name: 'Pastel Teal', description: 'Light aqua-teal — fresh and modern' },
    { hex: '#FFD1DC', name: 'Rose Pastel', description: 'Light rosy pink — romantic and soft' },
    { hex: '#D4F1C4', name: 'Pastel Green', description: 'Light lime green — fresh and natural' },
  ],
  characteristics: [
    'Very high lightness — all colors are close to white',
    'Low saturation — the vivid hue is diluted with white',
    'Soft and gentle — no harsh or vivid tones',
    'Wide variety — pastels exist in every hue family',
    'Versatile — works in warm, cool, and neutral combinations',
    'Inclusive feel — welcoming and approachable across all audiences',
  ],
  useCases: [
    { title: 'Children\'s Products & Toys', body: 'Pastel colors are universally associated with children\'s products — toys, clothing, nursery design, and educational materials.' },
    { title: 'Beauty & Cosmetics', body: 'Pastel packaging is popular in skincare, makeup, and personal care brands for a gentle, premium feel.' },
    { title: 'Spring & Easter Design', body: 'Pastel palettes are the go-to for spring seasonal design, Easter campaigns, and Mother\'s Day marketing.' },
    { title: 'Aesthetic Web Design', body: 'Pastel interfaces are popular in lifestyle apps, social platforms, and creative portfolios for a soft, approachable aesthetic.' },
    { title: 'Wedding Design', body: 'Pastel pink, lavender, mint, and peach are among the most popular wedding color palettes for ceremonies and stationery.' },
    { title: 'Fashion & Lifestyle', body: 'Pastel clothing and accessories are perennial spring and summer fashion favorites. Lavender, mint, and baby blue lead each season.' },
  ],
  combinations: [
    { label: 'Classic Pastel Rainbow', colors: ['#FFB3C6', '#FFDAC1', '#FFFACD', '#B5EAD7', '#AEC6E8', '#E6CCFF'] },
    { label: 'Pastel Pink + Lavender + Mint', colors: ['#FFB3C6', '#E6CCFF', '#B5EAD7'] },
    { label: 'Peach + Yellow + Pastel Green', colors: ['#FFDAC1', '#FFFACD', '#D4F1C4'] },
    { label: 'Pastel Blue + Teal + Rose', colors: ['#AEC6E8', '#C5E0DC', '#FFD1DC'] },
  ],
  related: [
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/pink-color-palette', label: 'Pink Color Palette' },
    { to: '/blue-color-palette', label: 'Blue Color Palette' },
    { to: '/green-color-palette', label: 'Green Color Palette' },
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is a pastel color palette?',
      a: 'A pastel color palette is a set of soft, light colors created by mixing vivid hues with white. Pastel colors have high lightness and low saturation — they are gentle, dreamy, and versatile. Common pastels include pink (#FFB3C6), blue (#AEC6E8), mint (#B5EAD7), lavender (#E6CCFF), peach (#FFDAC1), and yellow (#FFFACD).',
    },
    {
      q: 'What HEX codes are pastel colors?',
      a: 'Common pastel HEX codes: Pastel Pink #FFB3C6, Pastel Blue #AEC6E8, Mint Green #B5EAD7, Lavender #E6CCFF, Peach #FFDAC1, Pastel Yellow #FFFACD, Pastel Teal #C5E0DC, Rose Pastel #FFD1DC, Pastel Green #D4F1C4.',
    },
    {
      q: 'What is the difference between pastel and muted colors?',
      a: 'Pastel colors are created by adding white to a vivid color — they are light and airy. Muted colors are created by adding gray (or the complementary color) to a vivid color — they are more complex and earthy. Pastels feel soft and bright; muted colors feel dusty and sophisticated.',
    },
    {
      q: 'Are pastel colors good for web design?',
      a: 'Yes, but be careful with contrast. Pastel backgrounds can look beautiful, but light pastel text on white fails WCAG contrast standards. Use pastel colors as backgrounds or accents, and pair them with dark text (deep navy, charcoal, or dark purple) for accessible, beautiful designs.',
    },
    {
      q: 'How do I create a pastel color palette from an image?',
      a: 'Upload a photo with soft, light tones — spring flowers, watercolor art, or baby items — to TooStamply\'s color palette generator. Use the "Vibrant" or "Balanced" algorithm, then manually adjust the lightness of extracted colors to move them into pastel territory.',
    },
    {
      q: 'What colors go with pastel pink?',
      a: 'Pastel pink pairs beautifully with white, cream, lavender, mint green, peach, and pastel yellow. For contrast, pair with dusty rose or light purple. For a modern look, pair pastel pink with deep navy or charcoal as an anchor dark.',
    },
  ],
};

export default function PastelColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
