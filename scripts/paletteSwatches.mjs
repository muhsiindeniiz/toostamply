/**
 * Representative swatches (HEX + name) for each seasonal / named palette route,
 * used at build time to render a crawler-visible swatch table with real HEX
 * codes — the indexable value for queries like "hot pink hex code". Sourced
 * from each page's live config so the static body matches what users see.
 */
export const paletteSwatches = {
  '/soft-autumn-color-palette': [
    ['#C4956A', 'Terracotta'], ['#9CAF88', 'Sage Green'], ['#D4A5A5', 'Dusty Rose'],
    ['#C9B99A', 'Warm Beige'], ['#8B7355', 'Warm Brown'], ['#D4B896', 'Camel'],
    ['#A8907A', 'Dusty Peach'], ['#7A9E7E', 'Muted Teal'], ['#C4A882', 'Golden Sand'],
  ],
  '/deep-autumn-color-palette': [
    ['#8B4513', 'Burnt Sienna'], ['#6B7C35', 'Olive Green'], ['#3D2B1F', 'Chocolate Brown'],
    ['#8B6914', 'Mustard Gold'], ['#556B2F', 'Dark Olive'], ['#7B3F00', 'Dark Rust'],
    ['#4A5240', 'Deep Sage'], ['#9B4400', 'Pumpkin Spice'], ['#2F4030', 'Deep Forest'],
  ],
  '/soft-summer-color-palette': [
    ['#B8A9C9', 'Soft Lavender'], ['#9FB8B8', 'Dusty Blue'], ['#D4A5B5', 'Blush Pink'],
    ['#B5C4C1', 'Sage Gray'], ['#C8B8D4', 'Muted Mauve'], ['#A8B8C8', 'Powder Blue'],
    ['#C4B5B8', 'Rose Gray'], ['#8FA8A8', 'Steel Teal'], ['#D4C4CC', 'Dusty Rose Blush'],
  ],
  '/deep-winter-color-palette': [
    ['#CC0000', 'True Red'], ['#003366', 'Deep Navy'], ['#006633', 'Emerald Green'],
    ['#660099', 'Royal Purple'], ['#1A1A2E', 'Near Black'], ['#F0F0FF', 'Icy White'],
    ['#CC0066', 'Deep Fuchsia'], ['#00CCCC', 'Icy Teal'], ['#000080', 'True Navy'],
  ],
  '/pastel-color-palette': [
    ['#FFB3C6', 'Pastel Pink'], ['#AEC6E8', 'Pastel Blue'], ['#B5EAD7', 'Mint Green'],
    ['#E6CCFF', 'Lavender'], ['#FFDAC1', 'Peach'], ['#FFFACD', 'Pastel Yellow'],
    ['#C5E0DC', 'Pastel Teal'], ['#FFD1DC', 'Rose Pastel'], ['#D4F1C4', 'Pastel Green'],
  ],
  '/blue-color-palette': [
    ['#1E3A5F', 'Midnight Navy'], ['#003399', 'Royal Blue'], ['#2563EB', 'Cobalt Blue'],
    ['#0EA5E9', 'Sky Blue'], ['#7DD3FC', 'Powder Blue'], ['#BAE6FD', 'Baby Blue'],
    ['#0D9488', 'Teal Blue'], ['#1D4ED8', 'True Blue'], ['#DBEAFE', 'Ice Blue'],
  ],
  '/green-color-palette': [
    ['#14532D', 'Forest Green'], ['#16A34A', 'Emerald Green'], ['#22C55E', 'Bright Green'],
    ['#86EFAC', 'Light Green'], ['#9CAF88', 'Sage Green'], ['#6B7C35', 'Olive Green'],
    ['#BBF7D0', 'Mint Green'], ['#2D6A4F', 'Hunter Green'], ['#D4F1C4', 'Pale Sage'],
  ],
  '/spring-color-palette': [
    ['#FFB7C5', 'Cherry Blossom Pink'], ['#98E4C2', 'Fresh Mint'], ['#87CEEB', 'Sky Blue'],
    ['#FFD700', 'Daffodil Yellow'], ['#E6CCFF', 'Lavender'], ['#B2C9AD', 'Sage Green'],
    ['#FFCBA4', 'Peach Blossom'], ['#C8A4D4', 'Soft Lilac'], ['#90EE90', 'Grass Green'],
  ],
  '/summer-color-palette': [
    ['#006994', 'Ocean Blue'], ['#F4A460', 'Sandy Beige'], ['#FF6B6B', 'Coral'],
    ['#40E0D0', 'Turquoise'], ['#FFD700', 'Sunshine Yellow'], ['#FC6C85', 'Watermelon Pink'],
    ['#4CAF50', 'Palm Green'], ['#9DC3C1', 'Seafoam'], ['#FC8EAC', 'Flamingo'],
  ],
  '/autumn-color-palette': [
    ['#B7410E', 'Rust Orange'], ['#DAA520', 'Golden Yellow'], ['#2D5016', 'Forest Green'],
    ['#800020', 'Burgundy'], ['#FF7518', 'Pumpkin'], ['#8B4513', 'Saddle Brown'],
    ['#CC5500', 'Burnt Orange'], ['#6B4226', 'Coffee Brown'], ['#C19A6B', 'Wheat'],
  ],
  '/winter-color-palette': [
    ['#A5F2F3', 'Icy Blue'], ['#FFFAFA', 'Snow White'], ['#1C2951', 'Deep Navy'],
    ['#C0C0C0', 'Silver'], ['#191970', 'Midnight Blue'], ['#DC143C', 'Crimson Red'],
    ['#2D6A4F', 'Forest Pine'], ['#36454F', 'Charcoal'], ['#FFB6C1', 'Ice Pink'],
  ],
  '/warm-autumn-color-palette': [
    ['#C4704F', 'Terracotta'], ['#CC5500', 'Burnt Orange'], ['#8B6914', 'Golden Brown'],
    ['#C68642', 'Caramel'], ['#6B7C35', 'Warm Olive'], ['#006D5B', 'Deep Teal'],
    ['#B87333', 'Copper'], ['#FFBF00', 'Amber'], ['#4A0F0F', 'Mahogany'],
  ],
  '/pink-color-palette': [
    ['#FF69B4', 'Hot Pink'], ['#FF007F', 'Rose'], ['#FFADB0', 'Blush'],
    ['#F4C2C2', 'Baby Pink'], ['#DCAE96', 'Dusty Rose'], ['#FFC1CC', 'Bubblegum'],
    ['#FF00FF', 'Magenta'], ['#FFA6C9', 'Carnation Pink'], ['#FF91A4', 'Salmon Pink'],
    ['#E75480', 'Deep Pink'], ['#FFB6C1', 'Light Pink'], ['#C4956A', 'Rose Gold'],
  ],
};
