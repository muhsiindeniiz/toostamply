import SeasonalColorPalettePage from './SeasonalColorPalettePage';
import { seoData } from '@/lib/seoData';

const config = {
  title: seoData.softSummerColorPalette.title,
  description: seoData.softSummerColorPalette.description,
  keywords: seoData.softSummerColorPalette.keywords,
  canonical: seoData.softSummerColorPalette.canonical,
  ogTitle: seoData.softSummerColorPalette.ogTitle,
  ogDescription: seoData.softSummerColorPalette.ogDescription,
  h1: 'Soft Summer Color Palette',
  intro: 'The soft summer color palette is cool, muted, and delicately dusty. Think soft lavender, dusty blue, blush pink, muted mauve, and sage gray — the colors of a misty summer day at the coast. Everything is toned down, elegant, and effortlessly refined.',
  swatches: [
    { hex: '#B8A9C9', name: 'Soft Lavender', description: 'Cool muted purple — the defining color of soft summer' },
    { hex: '#9FB8B8', name: 'Dusty Blue', description: 'Grayed cool blue — calm and sophisticated' },
    { hex: '#D4A5B5', name: 'Blush Pink', description: 'Cool, muted rose — soft and elegant' },
    { hex: '#B5C4C1', name: 'Sage Gray', description: 'Cool sage with a gray undertone — grounding and neutral' },
    { hex: '#C8B8D4', name: 'Muted Mauve', description: 'Cool gray-purple — quiet and refined' },
    { hex: '#A8B8C8', name: 'Powder Blue', description: 'Light, hazy blue — airy and serene' },
    { hex: '#C4B5B8', name: 'Rose Gray', description: 'Cool dusty pink-gray — versatile soft summer neutral' },
    { hex: '#8FA8A8', name: 'Steel Blue', description: 'Deep, muted teal-blue — a grounding cool accent' },
    { hex: '#D4C4CC', name: 'Dusty Rose Blush', description: 'Pale cool pink — the lightest soft summer tone' },
  ],
  characteristics: [
    'Cool undertones (blue, pink, or gray base)',
    'Low to medium value — light to medium depth',
    'Muted saturation — all colors are grayed down, never vivid',
    'Low contrast — colors blend softly into each other',
    'Dusty and hazy — like a watercolor painting',
    'Refined and quiet — never loud or dramatic',
  ],
  useCases: [
    { title: 'Beauty & Wellness Brands', body: 'Soft summer tones feel luxurious and calm. Perfect for skincare, spa, yoga, and mindfulness brands.' },
    { title: 'Wedding Design', body: 'Dusty blue, blush, lavender, and sage are among the most popular wedding color palettes worldwide.' },
    { title: 'Web Design', body: 'Creates soft, elegant interfaces. Ideal for lifestyle blogs, portfolio sites, and feminine brand identities.' },
    { title: 'Interior Design', body: 'Soft summer colors work beautifully in bedrooms, nurseries, and bathrooms with soft linen and natural light.' },
    { title: 'Fashion', body: 'The soft summer season wears muted, dusty, and cool colors — blush, lavender, dusty blue, and mauve.' },
    { title: 'Stationery & Print', body: 'Cool dusty tones print beautifully and feel premium on matte or textured papers.' },
  ],
  combinations: [
    { label: 'Lavender + Dusty Blue + Sage Gray', colors: ['#B8A9C9', '#9FB8B8', '#B5C4C1'] },
    { label: 'Blush Pink + Muted Mauve + Rose Gray', colors: ['#D4A5B5', '#C8B8D4', '#C4B5B8'] },
    { label: 'Powder Blue + Steel Blue + Dusty Blush', colors: ['#A8B8C8', '#8FA8A8', '#D4C4CC'] },
    { label: 'Full Soft Summer Core Palette', colors: ['#B8A9C9', '#9FB8B8', '#D4A5B5', '#B5C4C1', '#C8B8D4'] },
  ],
  related: [
    { to: '/soft-autumn-color-palette', label: 'Soft Autumn Color Palette' },
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/deep-autumn-color-palette', label: 'Deep Autumn Color Palette' },
    { to: '/pastel-color-palette', label: 'Pastel Color Palette' },
    { to: '/blue-color-palette', label: 'Blue Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is the soft summer color palette?',
      a: 'The soft summer color palette is a set of cool, muted, and dusty tones with low contrast and low saturation. It includes soft lavender, dusty blue, blush pink, sage gray, muted mauve, and powder blue. All colors have a cool, grayed-down quality — elegant and refined without being vivid.',
    },
    {
      q: 'What colors are in the soft summer palette?',
      a: 'Soft summer colors include: Soft Lavender #B8A9C9, Dusty Blue #9FB8B8, Blush Pink #D4A5B5, Sage Gray #B5C4C1, Muted Mauve #C8B8D4, Powder Blue #A8B8C8, Rose Gray #C4B5B8, Steel Blue #8FA8A8.',
    },
    {
      q: 'What is the difference between soft summer and cool summer?',
      a: 'Soft summer and cool summer are closely related. Cool summer (also called true summer or light summer) can have slightly more contrast and slightly more saturation. Soft summer is the most muted version — the softest, dustiest, and lowest contrast of all the summer sub-seasons.',
    },
    {
      q: 'Is the soft summer palette good for wedding colors?',
      a: 'Yes — the soft summer palette is one of the most popular wedding color choices. Dusty blue, blush pink, lavender, and sage gray are classic wedding palette staples that photograph beautifully and feel timeless and elegant.',
    },
    {
      q: 'How do I create a soft summer color palette from an image?',
      a: 'Upload an image with cool, muted tones — coastal photography, misty landscapes, or soft floral arrangements — to TooStamply\'s generator. Use the "Muted" algorithm to extract desaturated, cool-toned colors. The result will closely match the soft summer aesthetic.',
    },
  ],
};

export default function SoftSummerColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
