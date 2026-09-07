/**
 * Curated set of popular named colors, each a real search intent
 * ("coral color hex", "sage green hex code"). Powers the /color/:hex utility
 * pages. Kept as a hand-picked list (not a million auto-generated pages) so
 * every page targets a color people actually search for and carries a real
 * name + description. Add rows here to create more pages.
 */
export interface NamedColor {
  /** 6-digit lowercase hex, no #. */
  hex: string;
  name: string;
  /** Short, human description of the color and where it is used. */
  blurb: string;
  keywords: string[];
}

export const namedColors: NamedColor[] = [
  // ── Core web colors (highest-volume "hex code for X" searches) ──
  { hex: 'ff0000', name: 'Red', blurb: 'Pure red, the CSS keyword color "red". Bold, urgent, and attention-grabbing — the classic primary red for the web.', keywords: ['red color', 'red hex code', 'hex code for red', 'red color code'] },
  { hex: '0000ff', name: 'Blue', blurb: 'Pure blue, the CSS keyword color "blue". A calm, trustworthy primary used everywhere from links to logos.', keywords: ['blue color', 'blue hex code', 'hex code for blue', 'blue color code'] },
  { hex: '008000', name: 'Green', blurb: 'Standard web green, the CSS keyword color "green". Fresh and natural, the classic success and go color.', keywords: ['green color', 'green hex code', 'hex code for green', 'green color code'] },
  { hex: 'ffff00', name: 'Yellow', blurb: 'Pure yellow, the CSS keyword color "yellow". Bright and cheerful, the most visible color to the human eye.', keywords: ['yellow color', 'yellow hex code', 'hex code for yellow', 'yellow color code'] },
  { hex: 'ffa500', name: 'Orange', blurb: 'Web orange, the CSS keyword color "orange". Warm and energetic, popular for calls to action.', keywords: ['orange color', 'orange hex code', 'hex code for orange', 'orange color code'] },
  { hex: '800080', name: 'Purple', blurb: 'Standard web purple, the CSS keyword color "purple". Creative and regal, balancing warm red and cool blue.', keywords: ['purple color', 'purple hex code', 'hex code for purple', 'purple color code'] },
  { hex: 'ffc0cb', name: 'Pink', blurb: 'Web pink, the CSS keyword color "pink". Soft and warm, widely used in beauty and lifestyle design.', keywords: ['pink color', 'pink hex code', 'hex code for pink', 'pink color code'] },
  { hex: '000000', name: 'Black', blurb: 'Pure black, hex #000000. The deepest neutral, used for text, contrast, and premium design.', keywords: ['black color', 'black hex code', 'hex code for black', 'black color code'] },
  { hex: 'ffffff', name: 'White', blurb: 'Pure white, hex #FFFFFF. The brightest neutral and the default background for clean, minimal design.', keywords: ['white color', 'white hex code', 'hex code for white', 'white color code'] },
  { hex: '808080', name: 'Gray', blurb: 'Web gray, the CSS keyword color "gray". A balanced neutral for text, borders, and understated backgrounds.', keywords: ['gray color', 'grey hex code', 'hex code for gray', 'gray color code', 'grey color code'] },
  { hex: 'a52a2a', name: 'Brown', blurb: 'Web brown, the CSS keyword color "brown". Earthy and warm, common in natural and vintage palettes.', keywords: ['brown color', 'brown hex code', 'hex code for brown', 'brown color code'] },
  { hex: 'ff7f50', name: 'Coral', blurb: 'A warm pinkish-orange named after sea coral. Popular in fashion, weddings, and summer branding.', keywords: ['coral color', 'coral hex code', 'coral color code'] },
  { hex: '9caf88', name: 'Sage Green', blurb: 'A soft, muted grey-green. A staple of calm interiors, weddings, and modern brand palettes.', keywords: ['sage green', 'sage green hex code', 'sage color'] },
  { hex: 'e2725b', name: 'Terracotta', blurb: 'An earthy red-brown named after fired clay. Warm and grounding, common in interiors and autumn palettes.', keywords: ['terracotta color', 'terracotta hex', 'terracotta color code'] },
  { hex: 'de5d83', name: 'Blush', blurb: 'A soft, warm pink. Romantic and delicate, widely used in beauty and wedding design.', keywords: ['blush color', 'blush pink hex', 'blush color code'] },
  { hex: '800020', name: 'Burgundy', blurb: 'A deep red-purple named after the wine region. Rich and elegant, popular in fashion and branding.', keywords: ['burgundy color', 'burgundy hex code', 'burgundy color code'] },
  { hex: '000080', name: 'Navy Blue', blurb: 'A very dark blue named after naval uniforms. Professional, trustworthy, and endlessly versatile.', keywords: ['navy blue', 'navy blue hex code', 'navy color code'] },
  { hex: '40e0d0', name: 'Turquoise', blurb: 'A bright blue-green named after the gemstone. Fresh and tropical, common in summer and beach design.', keywords: ['turquoise color', 'turquoise hex code', 'turquoise color code'] },
  { hex: '50c878', name: 'Emerald Green', blurb: 'A vivid, saturated green named after the gemstone. Luxurious and lush.', keywords: ['emerald green', 'emerald hex code', 'emerald color code'] },
  { hex: 'ff69b4', name: 'Hot Pink', blurb: 'A vivid, electric pink. Bold and high-energy, a favorite in fashion and pop culture.', keywords: ['hot pink', 'hot pink hex code', 'hot pink color code'] },
  { hex: 'ffbf00', name: 'Amber', blurb: 'A warm golden-yellow named after fossilized resin. Rich and glowing.', keywords: ['amber color', 'amber hex code', 'amber color code'] },
  { hex: '7fffd4', name: 'Aquamarine', blurb: 'A pale blue-green named after the gemstone. Light, airy, and refreshing.', keywords: ['aquamarine color', 'aquamarine hex', 'aquamarine color code'] },
  { hex: 'b76e79', name: 'Rose Gold', blurb: 'A warm pinkish-gold. Trendy in jewelry, tech, and luxury branding.', keywords: ['rose gold color', 'rose gold hex code', 'rose gold color code'] },
  { hex: '4b0082', name: 'Indigo', blurb: 'A deep blue-violet between blue and purple on the spectrum. Mysterious and rich.', keywords: ['indigo color', 'indigo hex code', 'indigo color code'] },
  { hex: 'f5f5dc', name: 'Beige', blurb: 'A pale sandy neutral. Warm, calm, and a workhorse background color.', keywords: ['beige color', 'beige hex code', 'beige color code'] },
  { hex: 'fffdd0', name: 'Cream', blurb: 'A soft off-white with a warm yellow tint. Gentle and elegant as a background.', keywords: ['cream color', 'cream hex code', 'cream color code'] },
  { hex: '36454f', name: 'Charcoal', blurb: 'A dark blue-grey. A sophisticated near-black used for text and modern interiors.', keywords: ['charcoal color', 'charcoal grey hex', 'charcoal color code'] },
  { hex: 'c0c0c0', name: 'Silver', blurb: 'A light metallic grey. Sleek and modern, common in tech branding.', keywords: ['silver color', 'silver hex code', 'silver color code'] },
  { hex: 'ffd700', name: 'Gold', blurb: 'A rich metallic yellow. Signals luxury, quality, and achievement.', keywords: ['gold color', 'gold hex code', 'gold color code'] },
  { hex: 'cd7f32', name: 'Bronze', blurb: 'A warm metallic brown named after the alloy. Earthy and premium.', keywords: ['bronze color', 'bronze hex code', 'bronze color code'] },
  { hex: 'dcae96', name: 'Dusty Rose', blurb: 'A muted, brownish pink. Vintage and romantic, a wedding-palette favorite.', keywords: ['dusty rose color', 'dusty rose hex', 'dusty rose color code'] },
  { hex: '708090', name: 'Slate Gray', blurb: 'A blue-tinted medium grey named after the rock. Cool and understated.', keywords: ['slate gray', 'slate grey hex code', 'slate color code'] },
  { hex: 'f7e7ce', name: 'Champagne', blurb: 'A pale warm beige with a golden tint. Soft and luxurious for weddings and beauty.', keywords: ['champagne color', 'champagne hex code', 'champagne color code'] },
  { hex: '6b8e23', name: 'Olive Green', blurb: 'A muted yellow-green named after the fruit. Earthy, military, and natural.', keywords: ['olive green', 'olive green hex code', 'olive color code'] },
  { hex: '89cff0', name: 'Baby Blue', blurb: 'A light, soft blue. Gentle and calming, popular for nurseries and soft branding.', keywords: ['baby blue', 'baby blue hex code', 'baby blue color code'] },
  { hex: 'ff6347', name: 'Tomato', blurb: 'A warm red-orange named after the fruit. Energetic and appetizing.', keywords: ['tomato color', 'tomato red hex', 'tomato color code'] },
  { hex: '9966cc', name: 'Amethyst', blurb: 'A medium purple named after the gemstone. Calm, creative, and regal.', keywords: ['amethyst color', 'amethyst hex code', 'amethyst purple'] },
  { hex: 'fadadd', name: 'Pale Pink', blurb: 'A very light, delicate pink. Soft and sweet for beauty and baby design.', keywords: ['pale pink', 'pale pink hex code', 'light pink color code'] },
  { hex: '007ba7', name: 'Cerulean', blurb: 'A deep sky blue. Vivid and calming, common in ocean and travel branding.', keywords: ['cerulean color', 'cerulean blue hex', 'cerulean color code'] },
  { hex: 'e97451', name: 'Burnt Sienna', blurb: 'A warm reddish-brown named after the pigment. Earthy and autumnal.', keywords: ['burnt sienna', 'burnt sienna hex', 'burnt sienna color code'] },
  { hex: '98ff98', name: 'Mint Green', blurb: 'A pale, fresh green. Clean and cool, popular in beauty and wellness design.', keywords: ['mint green', 'mint green hex code', 'mint color code'] },
  { hex: 'fbceb1', name: 'Apricot', blurb: 'A soft peachy orange named after the fruit. Warm and gentle.', keywords: ['apricot color', 'apricot hex code', 'apricot color code'] },
  { hex: '702963', name: 'Byzantium', blurb: 'A dark reddish-purple. Deep, historic, and luxurious.', keywords: ['byzantium color', 'dark purple hex', 'byzantium color code'] },
  { hex: 'c19a6b', name: 'Camel', blurb: 'A warm tan named after the animal. Classic and neutral in fashion.', keywords: ['camel color', 'camel hex code', 'camel color code'] },
  { hex: 'ff2400', name: 'Scarlet', blurb: 'A bright, fiery red with a slight orange lean. Bold and attention-grabbing.', keywords: ['scarlet color', 'scarlet red hex', 'scarlet color code'] },
  { hex: '008080', name: 'Teal', blurb: 'A blue-green named after the duck. Balanced, calm, and versatile.', keywords: ['teal color', 'teal hex code', 'teal color code'] },
  { hex: 'e0b0ff', name: 'Mauve', blurb: 'A pale grey-purple. Soft, vintage, and sophisticated.', keywords: ['mauve color', 'mauve hex code', 'mauve color code'] },
  { hex: 'f0e68c', name: 'Khaki', blurb: 'A pale sandy yellow-brown. Neutral and practical, from fashion to design.', keywords: ['khaki color', 'khaki hex code', 'khaki color code'] },
  { hex: 'ff004f', name: 'Folly', blurb: 'A vivid pinkish-red. Loud, modern, and energetic.', keywords: ['folly color', 'bright pink red hex', 'folly color code'] },
  { hex: '2e8b57', name: 'Sea Green', blurb: 'A medium blue-green named after the ocean. Natural and calming.', keywords: ['sea green', 'sea green hex code', 'sea green color code'] },
  { hex: 'faf0e6', name: 'Linen', blurb: 'A very pale warm off-white named after the fabric. Soft and natural as a background.', keywords: ['linen color', 'linen hex code', 'linen color code'] },
  { hex: 'cc5500', name: 'Burnt Orange', blurb: 'A deep, warm orange. Autumnal and cozy, a fall-palette staple.', keywords: ['burnt orange', 'burnt orange hex code', 'burnt orange color code'] },
  { hex: '191970', name: 'Midnight Blue', blurb: 'A very dark blue. Deep, calm, and dramatic for backgrounds and branding.', keywords: ['midnight blue', 'midnight blue hex', 'midnight blue color code'] },
  { hex: 'ace1af', name: 'Celadon', blurb: 'A pale grey-green named after the ceramic glaze. Delicate and serene.', keywords: ['celadon color', 'celadon green hex', 'celadon color code'] },
  { hex: 'da70d6', name: 'Orchid', blurb: 'A bright pinkish-purple named after the flower. Vibrant and feminine.', keywords: ['orchid color', 'orchid hex code', 'orchid purple'] },
  { hex: 'b7410e', name: 'Rust', blurb: 'A reddish-brown named after oxidized iron. Warm, earthy, and vintage.', keywords: ['rust color', 'rust hex code', 'rust color code'] },
  { hex: '00a86b', name: 'Jade', blurb: 'A rich blue-green named after the stone. Lush and premium.', keywords: ['jade color', 'jade green hex', 'jade color code'] },
  { hex: 'fff8dc', name: 'Cornsilk', blurb: 'A pale, warm off-white with a hint of yellow. Soft and gentle as a background.', keywords: ['cornsilk color', 'cornsilk hex code', 'cornsilk color code'] },
  { hex: '4682b4', name: 'Steel Blue', blurb: 'A medium blue with a grey tint. Calm, professional, and reliable.', keywords: ['steel blue', 'steel blue hex code', 'steel blue color code'] },
];

export function getNamedColor(hex: string): NamedColor | undefined {
  const h = hex.replace(/^#/, '').toLowerCase();
  return namedColors.find((c) => c.hex === h);
}
