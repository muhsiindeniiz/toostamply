import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.softAutumnColorPalette.title,
  description: seoData.softAutumnColorPalette.description,
  keywords: seoData.softAutumnColorPalette.keywords,
  canonical: seoData.softAutumnColorPalette.canonical,
  ogTitle: seoData.softAutumnColorPalette.ogTitle,
  ogDescription: seoData.softAutumnColorPalette.ogDescription,
  h1: 'Soft Autumn Color Palette',
  intro: 'The soft autumn color palette features warm, muted earth tones with low contrast and medium depth. Think terracotta, dusty rose, sage green, warm beige, and golden brown — colors found in an autumn forest on a hazy, overcast day.',
  swatches: [
    { hex: '#C4956A', name: 'Terracotta', description: 'Warm, muted orange-brown — the anchor earth tone of soft autumn' },
    { hex: '#9CAF88', name: 'Sage Green', description: 'Dusty, muted green — calm and organic' },
    { hex: '#D4A5A5', name: 'Dusty Rose', description: 'Soft, warm pink — subtle and feminine without being bright' },
    { hex: '#C9B99A', name: 'Warm Beige', description: 'Neutral warm base — pairs with everything in the soft autumn palette' },
    { hex: '#8B7355', name: 'Warm Brown', description: 'Deep earthy brown — grounding and anchoring' },
    { hex: '#D4B896', name: 'Camel', description: 'Golden tan — a classic soft autumn neutral' },
    { hex: '#A8907A', name: 'Dusty Peach', description: 'Warm muted peachy-pink — soft and approachable' },
    { hex: '#7A9E7E', name: 'Muted Teal', description: 'Soft teal-green — the cooler accent of the soft autumn palette' },
    { hex: '#C4A882', name: 'Golden Sand', description: 'Warm sandy gold — earthy and sun-kissed' },
  ],
  characteristics: [
    'Warm undertones (yellow, orange, or golden base)',
    'Medium-low value (not too light, not too dark)',
    'Muted saturation — no bright or neon colors',
    'Soft contrast — colors blend together harmoniously',
    'Earth-inspired: terracotta, sage, rust, warm neutrals',
    'Organic and natural feeling — not bold or crisp',
  ],
  useCases: [
    { title: 'Brand Identity', body: 'Perfect for wellness, beauty, sustainable fashion, artisan food, and lifestyle brands that want a warm, approachable feel.' },
    { title: 'Web & App Design', body: 'Creates warm, cozy interfaces. Great for landing pages, portfolio sites, and wellness apps.' },
    { title: 'Interior Design', body: 'These tones work beautifully in living rooms, bedrooms, and kitchens — especially with natural wood and linen textures.' },
    { title: 'Fashion & Wardrobe', body: 'The soft autumn season wears these tones in clothing — camel, terracotta, sage, and dusty rose are signature soft autumn colors.' },
    { title: 'Packaging Design', body: 'Warm earthy packaging stands out on shelves while feeling premium and natural.' },
    { title: 'Photography Editing', body: 'Apply soft autumn tones as a color grade for portraits and lifestyle photography with a warm, hazy aesthetic.' },
  ],
  combinations: [
    { label: 'Terracotta + Sage + Warm Beige', colors: ['#C4956A', '#9CAF88', '#C9B99A'] },
    { label: 'Dusty Rose + Camel + Warm Brown', colors: ['#D4A5A5', '#D4B896', '#8B7355'] },
    { label: 'Muted Teal + Terracotta + Golden Sand', colors: ['#7A9E7E', '#C4956A', '#C4A882'] },
    { label: 'Full Soft Autumn Palette', colors: ['#C4956A', '#9CAF88', '#D4A5A5', '#C9B99A', '#8B7355'] },
  ],
  related: [
    { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/autumn-color-palette', label: 'Autumn Color Palette' },
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/pink-color-palette', label: 'Pink Color Palette' },
    { to: '/green-color-palette', label: 'Green Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is the soft autumn color palette?',
      a: 'The soft autumn color palette is a set of warm, muted earth tones with medium depth and low contrast. It includes colors like terracotta, sage green, dusty rose, camel, warm beige, and golden brown. These colors are warm-undertoned, desaturated, and harmonious — inspired by autumn landscapes on overcast days.',
    },
    {
      q: 'What colors are in the soft autumn palette?',
      a: 'Soft autumn colors include terracotta, sage green, dusty rose, warm beige, camel, dusty peach, golden sand, warm brown, and muted teal. The HEX codes for key soft autumn colors are: Terracotta #C4956A, Sage Green #9CAF88, Dusty Rose #D4A5A5, Warm Beige #C9B99A, Warm Brown #8B7355.',
    },
    {
      q: 'What is the difference between soft autumn and deep autumn?',
      a: 'Soft autumn is lighter and more muted — the colors have less depth and lower contrast. Deep autumn is darker, richer, and more intense — colors like burnt sienna, olive green, and chocolate brown. Both are warm-toned, but deep autumn has more contrast and depth.',
    },
    {
      q: 'Can I use the soft autumn color palette for web design?',
      a: 'Yes. The soft autumn palette works beautifully for web design — particularly for wellness, lifestyle, artisan, and beauty brands. Pair terracotta or camel as primary colors with sage green and warm beige as neutrals. Check WCAG contrast when using lighter tones for text.',
    },
    {
      q: 'How do I extract a soft autumn color palette from an image?',
      a: 'Upload a photo with warm, earthy, muted tones (autumn landscapes, wooden textures, terracotta pottery) to TooStamply\'s color palette generator. Use the "Muted" or "Balanced" algorithm to extract soft, desaturated earth tones. The result will closely match the soft autumn palette.',
    },
  ],
};

export default function SoftAutumnColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
