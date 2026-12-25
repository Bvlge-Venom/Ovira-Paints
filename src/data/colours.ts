export type ShadeTone = 'Light' | 'Medium' | 'Dark';

export interface ColourFamily {
  id: string;
  name: string;
  description: string;
  swatchHex: string;
  accentHex: string;
  mood: string;
}

export interface ColourShade {
  id: string;
  code: string;
  name: string;
  hex: string;
  familyId: string;
  familyName: string;
  tone: ShadeTone;
  undertone: string;
  recommendedRooms: string[];
  isPopular?: boolean;
}

export interface ColourCollection {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  shadeCodes: string[];
  heroHex: string;
}

/**
 * NOTE: Sample colour catalogue generated for interactive exploration.
 * Replace this dataset with the official OVIRA PAINTS shade deck when available.
 */
export const COLOUR_FAMILIES: ColourFamily[] = [
  {
    id: 'whites-off-whites',
    name: 'Whites & Off Whites',
    description: 'Luminous architectural whites and calm off-whites crafted to open up sunlit spaces.',
    swatchHex: '#F4F1EA',
    accentHex: '#E8E3D9',
    mood: 'Airy · Timeless · Calm',
  },
  {
    id: 'creams-beiges',
    name: 'Creams & Beiges',
    description: 'Warm sandstone, parchment, and linen hues suited for welcoming living rooms and facades.',
    swatchHex: '#E5D5BE',
    accentHex: '#CDB89B',
    mood: 'Warm · Inviting · Soft',
  },
  {
    id: 'yellows',
    name: 'Yellows',
    description: 'From gentle buttercream to radiant marigold tones inspired by Indian daylight.',
    swatchHex: '#ECC86E',
    accentHex: '#CFA03D',
    mood: 'Optimistic · Sunlit · Lively',
  },
  {
    id: 'oranges',
    name: 'Oranges',
    description: 'Soft apricot, muted coral, and baked terracotta hues rich with warmth and energy.',
    swatchHex: '#D98657',
    accentHex: '#B66337',
    mood: 'Expressive · Festive · Earthy',
  },
  {
    id: 'reds',
    name: 'Reds',
    description: 'Velvety crimson, rosewood, and spiced brick accents for unforgettable feature walls.',
    swatchHex: '#A6464C',
    accentHex: '#7A2D33',
    mood: 'Bold · Heritage · Intimate',
  },
  {
    id: 'pinks',
    name: 'Pinks',
    description: 'Powdery blush, lotus petal, and signature Ovira magenta-inspired accents.',
    swatchHex: '#D47AA3',
    accentHex: '#B81C74',
    mood: 'Modern · Graceful · Playful',
  },
  {
    id: 'purples',
    name: 'Purples',
    description: 'Quiet lavenders, smoky plums, and royal indigo-violets echoing the Ovira identity.',
    swatchHex: '#6F4C8A',
    accentHex: '#3A1F63',
    mood: 'Regal · Artistic · Serene',
  },
  {
    id: 'blues',
    name: 'Blues',
    description: 'Mist sky, coastal slate, and deep monsoon indigo tones built for focus and calm.',
    swatchHex: '#4E7599',
    accentHex: '#2C4B6E',
    mood: 'Restful · Crisp · Balanced',
  },
  {
    id: 'greens',
    name: 'Greens',
    description: 'Botanical sage, cardamom leaf, and deep courtyard emerald bringing nature indoors.',
    swatchHex: '#6A8B6F',
    accentHex: '#3C5E45',
    mood: 'Fresh · Organic · Grounding',
  },
  {
    id: 'browns',
    name: 'Browns',
    description: 'Filter-coffee umber, warm walnut, and cocoa bark for quiet sophistication.',
    swatchHex: '#7E5E47',
    accentHex: '#523A2A',
    mood: 'Grounded · Classic · Tactile',
  },
  {
    id: 'greys',
    name: 'Greys',
    description: 'Silver mist, limestone ash, and architectural charcoal built for contemporary minimalism.',
    swatchHex: '#8E8B95',
    accentHex: '#4D4956',
    mood: 'Refined · Minimal · Urban',
  },
  {
    id: 'earthy-colours',
    name: 'Earthy Colours',
    description: 'Sun-baked clay, raw sienna, and mineral mud tones steeped in regional architecture.',
    swatchHex: '#9C7A63',
    accentHex: '#6D4F3C',
    mood: 'Artisanal · Raw · Enduring',
  },
];

type RawShade = [string, string, ShadeTone, string, string[]?, boolean?];

const RAW_SHADES_BY_FAMILY: Record<string, RawShade[]> = {
  'whites-off-whites': [
    ['Pure Alabaster', '#FAF9F6', 'Light', 'Neutral', ['Living Room', 'Bedroom', 'Ceiling'], true],
    ['Chalk Pearl', '#F7F6F2', 'Light', 'Warm Neutral', ['Living Room', 'Hallway']],
    ['Jasmine Silk', '#F9F5EB', 'Light', 'Soft Yellow', ['Living Room', 'Pooja Room'], true],
    ['Cloud Veil', '#F4F6F8', 'Light', 'Cool Blue', ['Office', 'Bathroom']],
    ['Porcelain Whisper', '#F5F2EE', 'Light', 'Warm Pink', ['Bedroom', 'Living Room']],
    ['Morning Linen', '#F2EDE4', 'Light', 'Cream', ['Bedroom', 'Dining Room'], true],
    ['Salt Mist', '#EEF0F0', 'Light', 'Cool Grey', ['Kitchen', 'Office']],
    ['Ivory Wash', '#F3ECE0', 'Light', 'Warm Beige', ['Living Room', 'Exterior']],
    ['Lotus White', '#F6F0F3', 'Light', 'Soft Lavender', ['Bedroom', 'Kids Room']],
    ['Marble Dust', '#EBE9E4', 'Medium', 'Greige', ['Living Room', 'Corridor']],
    ['Limestone Pale', '#E5E2DB', 'Medium', 'Warm Grey', ['Exterior', 'Kitchen']],
    ['Pebble Milk', '#DDD8CF', 'Dark', 'Muted Taupe', ['Hallway', 'Exterior']],
  ],
  'creams-beiges': [
    ['Almond Milk', '#EFE6D8', 'Light', 'Warm Ivory', ['Living Room', 'Bedroom'], true],
    ['Silk Custard', '#F1E4CD', 'Light', 'Golden Cream', ['Dining Room', 'Kitchen']],
    ['Vanilla Pod', '#EBDCC2', 'Light', 'Neutral Cream', ['Living Room', 'Bedroom']],
    ['Oatmeal Frost', '#E5DAC8', 'Light', 'Cool Beige', ['Office', 'Living Room']],
    ['Sandstone Glow', '#DFCCA8', 'Medium', 'Warm Sand', ['Living Room', 'Exterior'], true],
    ['Kora Cotton', '#D9C8B2', 'Medium', 'Taupe Beige', ['Bedroom', 'Corridor']],
    ['Biscuit Clay', '#CEB698', 'Medium', 'Amber Beige', ['Dining Room', 'Living Room']],
    ['Jaisalmer Dune', '#C9AE8A', 'Medium', 'Ochre Beige', ['Exterior', 'Courtyard'], true],
    ['Chai Foam', '#C1A78C', 'Medium', 'Spiced Tan', ['Kitchen', 'Dining Room']],
    ['Wheat Stalk', '#B49A7D', 'Dark', 'Earthy Beige', ['Exterior', 'Study']],
    ['Raw Burlap', '#A68E72', 'Dark', 'Olive Beige', ['Exterior', 'Accent Wall']],
    ['Caramel Suede', '#95785C', 'Dark', 'Deep Warm Tan', ['Study', 'Living Room']],
  ],
  yellows: [
    ['Butter Glow', '#F8ECC0', 'Light', 'Soft Cream', ['Kids Room', 'Kitchen']],
    ['Lemon Chiffon', '#F7E7A4', 'Light', 'Crisp Citrus', ['Kitchen', 'Bathroom']],
    ['Sunlight Pale', '#F5DF90', 'Light', 'Warm Gold', ['Living Room', 'Dining Room']],
    ['Daffodil Mist', '#F2D879', 'Light', 'Bright Warm', ['Kids Room', 'Balcony']],
    ['Saffron Cream', '#ECCD68', 'Medium', 'Golden Ochre', ['Dining Room', 'Pooja Room'], true],
    ['Honey Amber', '#E4B94F', 'Medium', 'Deep Gold', ['Living Room', 'Kitchen']],
    ['Marigold Soft', '#E0B03F', 'Medium', 'Warm Orange-Yellow', ['Accent Wall', 'Hallway'], true],
    ['Turmeric Leaf', '#D6A136', 'Medium', 'Earthy Gold', ['Dining Room', 'Exterior']],
    ['Brass Ochre', '#BE8B2D', 'Dark', 'Antique Gold', ['Study', 'Accent Wall']],
    ['Mustard Seed', '#B07D28', 'Dark', 'Spiced Yellow', ['Dining Room', 'Entryway']],
    ['Haridra Deep', '#996A22', 'Dark', 'Brown-Yellow', ['Study', 'Library']],
    ['Antique Pollen', '#875B1E', 'Dark', 'Muted Amber', ['Accent Wall', 'Commercial']],
  ],
  oranges: [
    ['Peach Whisper', '#F6DFCE', 'Light', 'Soft Pink-Orange', ['Bedroom', 'Kids Room']],
    ['Apricot Milk', '#F4CEB3', 'Light', 'Warm Peach', ['Living Room', 'Dining Room']],
    ['Cantaloupe Veil', '#EFA880', 'Light', 'Sunny Coral', ['Kids Room', 'Balcony']],
    ['Papaya Mist', '#E99B6B', 'Light', 'Warm Citrus', ['Kitchen', 'Dining Room']],
    ['Sunset Clay', '#DC8658', 'Medium', 'Terracotta Orange', ['Accent Wall', 'Exterior'], true],
    ['Soft Terracotta', '#D47B4F', 'Medium', 'Earthy Red-Orange', ['Living Room', 'Courtyard'], true],
    ['Spiced Tangerine', '#CE703F', 'Medium', 'Vibrant Warm', ['Kids Room', 'Cafe']],
    ['Cinnamon Peel', '#C06134', 'Medium', 'Rusty Amber', ['Dining Room', 'Study']],
    ['Jaipur Terracotta', '#AF532E', 'Dark', 'Brick Orange', ['Exterior', 'Feature Wall'], true],
    ['Burnt Apricot', '#9B4626', 'Dark', 'Warm Rust', ['Accent Wall', 'Lounge']],
    ['Roasted Copper', '#873C21', 'Dark', 'Deep Clay', ['Study', 'Exterior']],
    ['Saffron Umber', '#70301A', 'Dark', 'Brownish Orange', ['Feature Wall', 'Commercial']],
  ],
  reds: [
    ['Rose Quartz Mist', '#F2DCDE', 'Light', 'Cool Pink-Red', ['Bedroom', 'Kids Room']],
    ['Blush Clay', '#E6C2C2', 'Light', 'Dusty Rose', ['Bedroom', 'Living Room']],
    ['Coral Petal', '#D89695', 'Light', 'Warm Rose', ['Dining Room', 'Nursery']],
    ['Dusty Hibiscus', '#C87879', 'Medium', 'Muted Berry', ['Bedroom', 'Accent Wall']],
    ['Muted Crimson', '#B55B5D', 'Medium', 'Soft Brick', ['Dining Room', 'Study'], true],
    ['Sindoor Earth', '#A94649', 'Medium', 'Warm Red', ['Feature Wall', 'Pooja Room']],
    ['Rosewood Velvet', '#983B41', 'Medium', 'Cool Plum-Red', ['Living Room', 'Lounge'], true],
    ['Chili Brick', '#8B3034', 'Dark', 'Deep Terracotta', ['Exterior', 'Feature Wall']],
    ['Garnet Silk', '#7A272E', 'Dark', 'Wine Red', ['Dining Room', 'Library']],
    ['Maroon Heritage', '#692128', 'Dark', 'Royal Red', ['Living Room', 'Lobby']],
    ['Oxblood Plum', '#561B23', 'Dark', 'Purple-Red', ['Study', 'Restaurant']],
    ['Velvet Claret', '#46151D', 'Dark', 'Deep Burgundy', ['Feature Wall', 'Lounge']],
  ],
  pinks: [
    ['Pearl Blush', '#F8EBF0', 'Light', 'Cool Rose', ['Bedroom', 'Nursery'], true],
    ['Rosewater Tint', '#F3DCE5', 'Light', 'Soft Pink', ['Kids Room', 'Bedroom']],
    ['Champa Petal', '#ECCBDA', 'Light', 'Warm Pink', ['Living Room', 'Dressing']],
    ['Dusty Cameo', '#E2B4C7', 'Light', 'Muted Mauve-Pink', ['Bedroom', 'Study']],
    ['Lotus Bloom', '#D892B2', 'Medium', 'Orchid Pink', ['Kids Room', 'Accent Wall'], true],
    ['Rose Velvet', '#CB729B', 'Medium', 'Berry Pink', ['Bedroom', 'Boutique']],
    ['Orchid Berry', '#BA5186', 'Medium', 'Magenta-Rose', ['Feature Wall', 'Creative Studio']],
    ['Ovira Rose', '#C21873', 'Medium', 'Brand Magenta', ['Feature Wall', 'Commercial'], true],
    ['Plum Magenta', '#A22266', 'Dark', 'Deep Fuchsia', ['Feature Wall', 'Lounge']],
    ['Rani Silk', '#8F1958', 'Dark', 'Jewel Pink', ['Festive Accent', 'Dining Room']],
    ['Mulberry Flush', '#76234E', 'Dark', 'Muted Berry', ['Study', 'Bedroom']],
    ['Wine Petal', '#5C1B3D', 'Dark', 'Dark Plum-Pink', ['Feature Wall', 'Lobby']],
  ],
  purples: [
    ['Lavender Air', '#EFEBF5', 'Light', 'Cool Violet', ['Bedroom', 'Kids Room'], true],
    ['Wisteria Mist', '#E3DAF0', 'Light', 'Soft Lilac', ['Bedroom', 'Reading Nook']],
    ['Heather Veil', '#D4C7E3', 'Light', 'Muted Grey-Purple', ['Living Room', 'Office']],
    ['Soft Iris', '#C2AED8', 'Light', 'Orchid Lavender', ['Kids Room', 'Dressing']],
    ['Dusty Mauve', '#A990BC', 'Medium', 'Warm Grey-Purple', ['Bedroom', 'Living Room'], true],
    ['Amethyst Haze', '#8E71A8', 'Medium', 'Soft Royal', ['Study', 'Feature Wall']],
    ['Orchid Royal', '#7A4692', 'Medium', 'Brand Violet', ['Feature Wall', 'Lounge'], true],
    ['Mulberry Dusk', '#68397D', 'Medium', 'Warm Plum', ['Dining Room', 'Bedroom']],
    ['Deccan Plum', '#532B67', 'Dark', 'Deep Purple', ['Living Room', 'Feature Wall']],
    ['Eggplant Velvet', '#422253', 'Dark', 'Smoky Indigo', ['Study', 'Library']],
    ['Ovira Indigo', '#2B1A5C', 'Dark', 'Brand Royal Indigo', ['Feature Wall', 'Lobby'], true],
    ['Midnight Violet', '#1F1240', 'Dark', 'Deepest Indigo', ['Home Theatre', 'Accent']],
  ],
  blues: [
    ['Sky Cotton', '#EBF2F7', 'Light', 'Cool Ice', ['Kids Room', 'Bathroom'], true],
    ['Monsoon Mist', '#DCE7F0', 'Light', 'Soft Slate', ['Bedroom', 'Office']],
    ['Ice Fjord', '#C9DBE8', 'Light', 'Pale Cyan-Blue', ['Living Room', 'Kitchen']],
    ['Periwinkle Cloud', '#B9CDE2', 'Light', 'Soft Violet-Blue', ['Bedroom', 'Nursery']],
    ['Cerulean Calm', '#8CAEC8', 'Medium', 'Soft Coastal', ['Bedroom', 'Study']],
    ['Coastal Slate', '#6E91AF', 'Medium', 'Muted Grey-Blue', ['Living Room', 'Office'], true],
    ['Harbour Blue', '#517494', 'Medium', 'Dusty Denim', ['Bedroom', 'Dining Room']],
    ['Peacock Teal', '#366580', 'Medium', 'Green-Blue', ['Feature Wall', 'Study'], true],
    ['Royal Sapphire', '#2D527C', 'Dark', 'Classic Indigo', ['Living Room', 'Library']],
    ['Deep Monsoon', '#233F62', 'Dark', 'Muted Navy', ['Bedroom', 'Office']],
    ['Twilight Marine', '#1B2E4B', 'Dark', 'Dark Slate Blue', ['Study', 'Feature Wall']],
    ['Ink Indigo', '#16243C', 'Dark', 'Midnight Blue', ['Home Theatre', 'Exterior']],
  ],
  greens: [
    ['Eucalyptus Frost', '#EBF2EC', 'Light', 'Cool Mint', ['Kitchen', 'Bathroom']],
    ['Dewy Sage', '#DCE6DA', 'Light', 'Soft Grey-Green', ['Bedroom', 'Living Room'], true],
    ['Pistachio Milk', '#D3DFC8', 'Light', 'Warm Yellow-Green', ['Kitchen', 'Kids Room']],
    ['Seafoam Calm', '#BED2C6', 'Light', 'Blue-Green', ['Bathroom', 'Bedroom']],
    ['Cardamom Leaf', '#A0B89E', 'Medium', 'Muted Botanical', ['Living Room', 'Study'], true],
    ['Olive Mist', '#8E9D7B', 'Medium', 'Warm Earthy Green', ['Dining Room', 'Exterior']],
    ['Courtyard Sage', '#748F73', 'Medium', 'Balanced Herbal', ['Living Room', 'Bedroom']],
    ['Moss Stone', '#5B765B', 'Medium', 'Muted Forest', ['Study', 'Office']],
    ['Emerald Garden', '#3E654E', 'Dark', 'Cool Jewel Green', ['Feature Wall', 'Dining Room'], true],
    ['Neem Canopy', '#31523E', 'Dark', 'Deep Botanical', ['Library', 'Exterior']],
    ['Pine Shadow', '#264234', 'Dark', 'Blue-Green Dark', ['Study', 'Lounge']],
    ['Forest Ink', '#1D3329', 'Dark', 'Deepest Green', ['Accent Wall', 'Lobby']],
  ],
  browns: [
    ['Driftwood Pale', '#E8DDD2', 'Light', 'Cool Taupe', ['Living Room', 'Corridor']],
    ['Latte Cream', '#DCCBC0', 'Light', 'Pink-Brown', ['Bedroom', 'Living Room']],
    ['Cinnamon Mist', '#CBB39F', 'Light', 'Warm Tan', ['Dining Room', 'Kitchen']],
    ['Mocha Veil', '#B69984', 'Light', 'Soft Cocoa', ['Living Room', 'Office']],
    ['Sand Walnut', '#9F7F68', 'Medium', 'Muted Amber-Brown', ['Study', 'Exterior'], true],
    ['Teak Bark', '#8A6952', 'Medium', 'Warm Wood', ['Feature Wall', 'Dining Room']],
    ['Filter Coffee', '#74543F', 'Medium', 'Roasted Brown', ['Study', 'Cafe'], true],
    ['Chestnut Husk', '#634634', 'Medium', 'Red-Brown', ['Library', 'Exterior']],
    ['Dark Cocoa', '#52382A', 'Dark', 'Cool Umber', ['Feature Wall', 'Living Room']],
    ['Espresso Roast', '#422D22', 'Dark', 'Neutral Dark', ['Study', 'Trim']],
    ['Rosewood Bark', '#36231C', 'Dark', 'Plum-Brown', ['Library', 'Doors']],
    ['Roasted Clove', '#2B1B15', 'Dark', 'Deepest Brown', ['Accent Wall', 'Exterior']],
  ],
  greys: [
    ['Paper Fog', '#F1F0F2', 'Light', 'Neutral Lavender', ['Living Room', 'Office'], true],
    ['Silver Breeze', '#E4E3E8', 'Light', 'Cool Grey', ['Bedroom', 'Kitchen']],
    ['Dove Stone', '#D6D4DB', 'Light', 'Soft Lilac-Grey', ['Living Room', 'Hallway']],
    ['Pewter Light', '#C5C2CB', 'Light', 'Muted Cool', ['Office', 'Exterior']],
    ['Concrete Calm', '#AEAAB4', 'Medium', 'Architectural', ['Living Room', 'Exterior'], true],
    ['Ash Limestone', '#98949E', 'Medium', 'Balanced Neutral', ['Study', 'Facade']],
    ['Storm Cloud', '#7D7984', 'Medium', 'Cool Slate', ['Exterior', 'Feature Wall']],
    ['Urban Graphite', '#64606B', 'Medium', 'Plum-Charcoal', ['Office', 'Dining Room']],
    ['Basalt Slate', '#4F4B56', 'Dark', 'Deep Grey', ['Exterior', 'Feature Wall'], true],
    ['Charcoal Velvet', '#3C3844', 'Dark', 'Violet-Grey', ['Study', 'Media Room']],
    ['Iron Shadow', '#2D2A33', 'Dark', 'Cool Dark', ['Exterior', 'Trims']],
    ['Obsidian Mist', '#201E26', 'Dark', 'Near Black', ['Feature Wall', 'Commercial']],
  ],
  'earthy-colours': [
    ['Chalk Mud', '#E9E0D4', 'Light', 'Limestone', ['Living Room', 'Courtyard'], true],
    ['Raw Cotton Clay', '#DED1C0', 'Light', 'Warm Neutral', ['Bedroom', 'Exterior']],
    ['Khadi Tan', '#CFBFA8', 'Light', 'Dry Grass', ['Living Room', 'Dining Room']],
    ['Desert Silt', '#C0A990', 'Light', 'Dusty Ochre', ['Exterior', 'Hallway']],
    ['Sienna Mist', '#B19178', 'Medium', 'Muted Terracotta', ['Living Room', 'Study'], true],
    ['Rammed Earth', '#A07E65', 'Medium', 'Mineral Clay', ['Courtyard', 'Exterior']],
    ['Kutch Clay', '#916D54', 'Medium', 'Warm Brick', ['Dining Room', 'Feature Wall']],
    ['Raw Umber', '#7C5D49', 'Medium', 'Grey-Brown', ['Study', 'Facade']],
    ['Red Soil', '#6E4C3B', 'Dark', 'Deep Clay', ['Exterior', 'Feature Wall'], true],
    ['Kiln Earth', '#5C3F31', 'Dark', 'Burnt Umber', ['Dining Room', 'Lobby']],
    ['Deccan Basalt', '#4D362B', 'Dark', 'Deep Mineral', ['Exterior', 'Study']],
    ['Volcanic Loam', '#3D2B22', 'Dark', 'Rich Earth', ['Feature Wall', 'Library']],
  ],
};

export const COLOUR_SHADES: ColourShade[] = COLOUR_FAMILIES.flatMap((family, familyIdx) => {
  const familyNumber = String(familyIdx + 1).padStart(2, '0');
  const rows = RAW_SHADES_BY_FAMILY[family.id] || [];
  return rows.map(([name, hex, tone, undertone, recommendedRooms, isPopular], shadeIdx) => {
    const shadeNumber = String(shadeIdx + 1).padStart(2, '0');
    const code = `OV-${familyNumber}${shadeNumber}`;
    return {
      id: `${family.id}-${shadeNumber}`,
      code,
      name,
      hex,
      familyId: family.id,
      familyName: family.name,
      tone,
      undertone,
      recommendedRooms: recommendedRooms || ['Living Room', 'Bedroom'],
      isPopular: Boolean(isPopular),
    };
  });
});

export const COLOUR_COLLECTIONS: ColourCollection[] = [
  {
    id: 'royal-deccan',
    name: 'Royal Deccan',
    subtitle: 'Quiet plums, warm alabaster, and antique stone',
    description:
      'Anchored by deep royal indigo and muted plum accents balanced against soft ivory walls — inspired by the Ovira brand palette.',
    shadeCodes: ['OV-0101', 'OV-0701', 'OV-0705', 'OV-0711', 'OV-0608'],
    heroHex: '#532B67',
  },
  {
    id: 'sunlit-courtyard',
    name: 'Sunlit Courtyard',
    subtitle: 'Terracotta clay, dune beige, and warm linen',
    description:
      'Sun-washed neutrals and earthy terracotta accents designed for bright Indian living rooms and welcoming verandas.',
    shadeCodes: ['OV-0201', 'OV-0205', 'OV-0406', 'OV-0409', 'OV-1205'],
    heroHex: '#AF532E',
  },
  {
    id: 'monsoon-serenity',
    name: 'Monsoon Serenity',
    subtitle: 'Dewy sage, coastal slate, and misty whites',
    description:
      'Cooling blue-greens and soft architectural greys that bring calm stillness to bedrooms, studies, and open kitchens.',
    shadeCodes: ['OV-0104', 'OV-0802', 'OV-0806', 'OV-0902', 'OV-0909'],
    heroHex: '#517494',
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    subtitle: 'Crisp fog, concrete calm, and sculptural basalt',
    description:
      'A disciplined tonal scale of architectural greys and warm chalk whites for contemporary apartments and studios.',
    shadeCodes: ['OV-0102', 'OV-1101', 'OV-1105', 'OV-1109', 'OV-1111'],
    heroHex: '#4F4B56',
  },
];

export function getShadeByCode(code: string): ColourShade | undefined {
  return COLOUR_SHADES.find((s) => s.code.toLowerCase() === code.toLowerCase());
}

export function getShadeById(id: string): ColourShade | undefined {
  return COLOUR_SHADES.find((s) => s.id === id);
}

export function getFamilyById(id: string): ColourFamily | undefined {
  return COLOUR_FAMILIES.find((f) => f.id === id);
}
