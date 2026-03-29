import SeasonalColorPalettePage from './SeasonalColorPalettePage';

const config = {
  title: 'Winter Color Palette — True Winter Colors, HEX Codes & Color Schemes | TooStamply',
  description: 'Explore the winter color palette: icy blue, deep navy, crimson red, snow white, and silver. HEX codes for all true winter colors. Complete winter colour palette for fashion, holiday, and design.',
  keywords: 'winter color palette, true winter color palette, winter colours, winter color scheme, winter colour palette, deep winter color palette, winter colors for design, cool winter palette',
  canonical: 'https://www.toostamply.com/winter-color-palette',
  ogTitle: 'Winter Color Palette — True Winter Colors, HEX Codes & Color Schemes',
  ogDescription: 'Icy blue, deep navy, crimson, snow white and more. Complete winter colour palette with HEX codes. Free palette generator.',
  h1: 'Winter Color Palette',
  intro: 'The winter color palette is cool, crisp, and high-contrast — icy blues, clean whites, deep navies, and striking reds. These colors evoke frozen landscapes, holiday elegance, and dramatic winter nights. Unlike the warm earth tones of autumn, winter colors are pure, cool-toned, and bold.',
  swatches: [
    { hex: '#A5F2F3', name: 'Icy Blue', description: 'Cool, luminous blue — frozen water and icy winter skies' },
    { hex: '#FFFAFA', name: 'Snow White', description: 'Pure, clean white — freshly fallen snow' },
    { hex: '#1C2951', name: 'Deep Navy', description: 'Dark, rich navy — the depth of winter midnight' },
    { hex: '#C0C0C0', name: 'Silver', description: 'Metallic cool gray — frost and winter shimmer' },
    { hex: '#191970', name: 'Midnight Blue', description: 'Very dark blue — winter night skies' },
    { hex: '#DC143C', name: 'Crimson Red', description: 'Vivid, pure red — bold holiday accent and winter drama' },
    { hex: '#2D6A4F', name: 'Forest Pine', description: 'Deep, cool green — evergreen trees under winter snow' },
    { hex: '#36454F', name: 'Charcoal', description: 'Dark cool gray — winter slate and stone' },
    { hex: '#FFB6C1', name: 'Ice Pink', description: 'Pale, cool pink — delicate winter florals and frost-touched petals' },
  ],
  characteristics: [
    'Cool undertones throughout — blue, silver, and icy tones dominate',
    'High contrast between darks (navy, charcoal) and lights (snow white, icy blue)',
    'Clean and dramatic — no warm or muted tones',
    'Pure, saturated accents like crimson red and icy blue',
    'Elegant and striking — evokes winter luxury and holiday occasion',
    'Sharp, crisp aesthetic — unlike the soft blur of other seasons',
  ],
  useCases: [
    { title: 'Winter Fashion', body: 'Deep navy, charcoal, and snow white anchor winter wardrobe collections. Crimson red and icy blue serve as statement accent colors for outerwear and evening wear.' },
    { title: 'Holiday & Christmas Design', body: 'Crimson red, forest pine, snow white, and silver are the classic Christmas palette. Winter color schemes dominate holiday card design, gift wrapping, and seasonal packaging.' },
    { title: 'Corporate Winter Campaigns', body: 'Deep navy and silver convey professionalism and sophistication — ideal for Q4 marketing, end-of-year reports, and winter product launches.' },
    { title: 'Cold-Weather Brands', body: 'Ski resorts, winter sports brands, and outdoor cold-weather gear use icy blues, charcoal, and deep navy to communicate their environment.' },
    { title: 'Luxury & Premium Branding', body: 'The high-contrast combination of snow white, deep navy, and silver creates a premium, editorial aesthetic for luxury brands year-round.' },
    { title: 'Interior Design', body: 'Winter palettes in interiors create calm, sophisticated spaces — navy and charcoal as wall colors with silver accents and crisp white trim.' },
  ],
  combinations: [
    { label: 'Ice Storm — Icy Blue + Snow White + Silver', colors: ['#A5F2F3', '#FFFAFA', '#C0C0C0'] },
    { label: 'Holiday — Crimson Red + Forest Pine + Snow White', colors: ['#DC143C', '#2D6A4F', '#FFFAFA'] },
    { label: 'Midnight — Deep Navy + Midnight Blue + Charcoal', colors: ['#1C2951', '#191970', '#36454F'] },
    { label: 'Full Winter Palette', colors: ['#A5F2F3', '#1C2951', '#DC143C', '#FFFAFA', '#C0C0C0'] },
  ],
  related: [
    { to: '/deep-winter-color-palette', label: 'Deep Winter Color Palette' },
    { to: '/autumn-color-palette', label: 'Autumn Color Palette' },
    { to: '/blue-color-palette', label: 'Blue Color Palette' },
    { to: '/color-palette-generator', label: 'Color Palette Generator' },
  ],
  faq: [
    {
      q: 'What is the winter color palette?',
      a: 'The winter color palette is a set of cool, high-contrast colors inspired by the winter season — icy blues, snow whites, deep navies, silver, and crimson red. These colors are cool-undertoned, pure, and dramatic. In color analysis, the winter palette also refers to people whose natural coloring — skin, hair, and eyes — is best complemented by these cool, vivid tones.',
    },
    {
      q: 'What is the "true winter" color palette?',
      a: 'True winter (also called "clear winter" or "bright winter" in seasonal color analysis) is one of the three winter sub-seasons. It is characterized by the highest contrast of all seasons — very light skin or eyes combined with very dark hair, or striking cool coloring. True winter colors are pure, saturated, and cool: snow white, deep navy, icy blue, and crimson red. There are no muted or warm tones in a true winter palette.',
    },
    {
      q: 'What HEX codes are in the winter color palette?',
      a: 'Key winter color HEX codes: Icy Blue #A5F2F3, Snow White #FFFAFA, Deep Navy #1C2951, Silver #C0C0C0, Midnight Blue #191970, Crimson Red #DC143C, Forest Pine #2D6A4F, Charcoal #36454F, Ice Pink #FFB6C1. These are all cool-toned and work together as a cohesive winter color scheme.',
    },
    {
      q: 'What is the difference between winter and deep winter color palettes?',
      a: 'The winter palette is the broad seasonal grouping — cool, high-contrast, and crisp. Deep winter is one of three winter sub-seasons and leans into the darkest, most saturated end of the winter range. Deep winter adds colors like black, dark plum, and deep emerald green. Regular winter includes more icy and pure tones; deep winter is darker and more intense throughout.',
    },
    {
      q: 'How do I use a winter color palette for holiday design?',
      a: 'The classic holiday combination from the winter palette is Crimson Red #DC143C, Forest Pine #2D6A4F, and Snow White #FFFAFA — the traditional Christmas trio. Add silver for a more modern, elegant feel. For a non-traditional holiday look, use Icy Blue, Midnight Blue, and Silver for a cool, frosty winter aesthetic without red or green.',
    },
  ],
};

export default function WinterColorPalettePage() {
  return <SeasonalColorPalettePage config={config} />;
}
