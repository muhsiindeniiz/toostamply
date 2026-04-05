import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.blueColorPalette.title,
  description: seoData.blueColorPalette.description,
  keywords: seoData.blueColorPalette.keywords,
  canonical: seoData.blueColorPalette.canonical,
  ogTitle: seoData.blueColorPalette.ogTitle,
  ogDescription: seoData.blueColorPalette.ogDescription,
  h1: 'Blue Color Palette',
  intro: 'Explore every shade of blue — from the deepest navy and midnight blue to the softest baby blue and powder blue. Blue is the world\'s most popular color, used in everything from brand identity and web design to interior decor and fashion. Find the perfect blue HEX codes for your project.',
  swatches: [
    { hex: '#1E3A5F', name: 'Midnight Navy', description: 'Very deep dark blue — powerful and authoritative' },
    { hex: '#003399', name: 'Royal Blue', description: 'Classic saturated blue — confident and traditional' },
    { hex: '#2563EB', name: 'Cobalt Blue', description: 'Vivid modern blue — popular in tech and digital design' },
    { hex: '#0EA5E9', name: 'Sky Blue', description: 'Bright, open blue — fresh and energetic' },
    { hex: '#7DD3FC', name: 'Powder Blue', description: 'Light, airy blue — calm and approachable' },
    { hex: '#BAE6FD', name: 'Baby Blue', description: 'Very soft pale blue — gentle and friendly' },
    { hex: '#0D9488', name: 'Teal Blue', description: 'Blue-green hybrid — fresh and modern' },
    { hex: '#1D4ED8', name: 'True Blue', description: 'Balanced saturated blue — versatile and dependable' },
    { hex: '#DBEAFE', name: 'Ice Blue', description: 'Nearly white blue — minimal and clean' },
  ],
  characteristics: [
    'Cool undertones across all shades',
    'Ranges from very dark (navy) to very light (baby blue)',
    'Highly versatile — works in formal, casual, and creative contexts',
    'The most universally trusted and liked color globally',
    'Associated with calm, trust, professionalism, and intelligence',
    'Strong digital design history — used by Facebook, Twitter, LinkedIn, PayPal',
  ],
  useCases: [
    { title: 'Corporate & Finance', body: 'Navy and royal blue communicate trust, stability, and authority. The default choice for banks, law firms, and professional services.' },
    { title: 'Tech & SaaS Products', body: 'Cobalt and bright blue are dominant in tech interfaces. See Tailwind, Linear, Notion, and hundreds of popular SaaS products.' },
    { title: 'Healthcare', body: 'Light blue and teal are associated with cleanliness and calm — widely used in medical, dental, and wellness contexts.' },
    { title: 'Fashion', body: 'Navy is a wardrobe staple. Light blue denim is universal. Sky blue and cobalt appear every spring/summer season.' },
    { title: 'Interior Design', body: 'Navy accent walls, powder blue bedrooms, and teal kitchens are enduringly popular interior design choices.' },
    { title: 'Social Media & Branding', body: 'Blue is the most used color in logo design. It works across B2B, consumer, and nonprofit organizations.' },
  ],
  combinations: [
    { label: 'Navy + White + Gold (Classic)', colors: ['#1E3A5F', '#FFFFFF', '#C9A84C'] },
    { label: 'Cobalt + Light Blue + Off-White', colors: ['#2563EB', '#7DD3FC', '#F8FAFC'] },
    { label: 'Teal + Navy + Powder Blue', colors: ['#0D9488', '#003399', '#BAE6FD'] },
    { label: 'Blue Gradient (Dark to Light)', colors: ['#1E3A5F', '#1D4ED8', '#0EA5E9', '#7DD3FC', '#DBEAFE'] },
  ],
  related: [
    { to: '/green-color-palette', label: 'Green Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/pink-color-palette', label: 'Pink Color Palette' },
    { to: '/soft-summer-color-palette', label: 'Soft Summer Color Palette' },
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What are the most popular shades of blue?',
      a: 'The most popular blue shades are navy (#003366), royal blue (#003399), cobalt (#2563EB), sky blue (#0EA5E9), baby blue (#BAE6FD), teal (#0D9488), and powder blue (#7DD3FC). Each has distinct connotations — navy is formal, cobalt is modern, sky blue is fresh, baby blue is gentle.',
    },
    {
      q: 'What HEX code is the best blue for web design?',
      a: 'The most commonly used blue in modern web design is a mid-range cobalt or true blue around #2563EB (used by Tailwind CSS) or #1D4ED8. For dark themes, navy (#1E3A5F or #003399) is excellent. For light, airy designs, sky blue #0EA5E9 or powder blue #7DD3FC work well.',
    },
    {
      q: 'What colors go well with blue?',
      a: 'Blue pairs beautifully with white (clean and classic), gold or yellow (bold and complementary), orange (vibrant contrast), green (natural and harmonious), and gray (sophisticated and modern). Navy pairs especially well with white, cream, and gold.',
    },
    {
      q: 'What is the difference between navy, royal, and cobalt blue?',
      a: 'Navy (#1E3A5F) is very dark, almost black-blue — formal and traditional. Royal blue (#003399) is medium-dark and vivid — classic and regal. Cobalt (#2563EB) is a brighter, more modern blue — popular in digital design. All three are blue but convey different tones and energy.',
    },
    {
      q: 'How do I extract a blue color palette from an image?',
      a: 'Upload a photo with blue tones — ocean photography, sky photos, or blue architecture — to TooStamply\'s color palette generator. The "Vibrant" or "Dominant" algorithm will extract the dominant blue shades. You\'ll get HEX, RGB, and HSL values with full shade scales ready for your design.',
    },
  ],
};

export default function BlueColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
