import { BRAND_CONFIG } from '../config/brand';

export interface HeroSlide {
  id: string;
  kicker: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  image: string;
  primaryLabel: string;
  primaryRoute: string;
  secondaryLabel: string;
  secondaryRoute: string;
  accentShadeCode: string;
  accentShadeName: string;
  accentShadeHex: string;
}

export interface TextureFinish {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  idealFor: string[];
  variant:
    | 'marble'
    | 'concrete'
    | 'metallic'
    | 'sandstone'
    | 'rustic'
    | 'contemporary'
    | 'decorative';
  image?: string;
  sampleShadeCodes: string[];
}

export interface InspirationArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  body: string[];
  paletteCodes: string[];
}

export interface DealerLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  pinCode: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  /** Normalized position (0–100) for stylized interactive India map */
  mapX: number;
  mapY: number;
  lat: number;
  lng: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-living',
    kicker: 'Signature Living Collection',
    headlineLine1: 'Transform Your Walls.',
    headlineLine2: 'Transform Your World.',
    subtitle:
      'Discover the perfect colours, premium finishes and innovative paint solutions with OVIRA PAINTS.',
    image: BRAND_CONFIG.media.heroLivingRoom,
    primaryLabel: 'Explore Our Colours',
    primaryRoute: '/colours',
    secondaryLabel: 'Explore Our Products',
    secondaryRoute: '/products',
    accentShadeCode: 'OV-0710',
    accentShadeName: 'Eggplant Velvet',
    accentShadeHex: '#422253',
  },
  {
    id: 'slide-bedroom',
    kicker: 'Restful Sanctuaries',
    headlineLine1: 'Soft Neutrals.',
    headlineLine2: 'Quiet Depth.',
    subtitle:
      'Curated off-whites, muted lavenders, and dusty greys crafted to bring calm warmth to modern bedrooms.',
    image: BRAND_CONFIG.media.heroBedroomSuite,
    primaryLabel: 'Try Room Visualizer',
    primaryRoute: '/colours?tab=visualizer',
    secondaryLabel: 'View Bedroom Ideas',
    secondaryRoute: '/inspiration',
    accentShadeCode: 'OV-0705',
    accentShadeName: 'Dusty Mauve',
    accentShadeHex: '#A990BC',
  },
  {
    id: 'slide-exterior',
    kicker: 'Architectural Exteriors',
    headlineLine1: 'Timeless Facades',
    headlineLine2: 'Built for India.',
    subtitle:
      'Balanced limestone whites, warm stone beiges, and exterior paint systems designed to frame contemporary homes.',
    image: BRAND_CONFIG.media.heroExteriorVilla,
    primaryLabel: 'Exterior Paints',
    primaryRoute: '/products?category=exterior-paints',
    secondaryLabel: 'Find a Dealer',
    secondaryRoute: '/dealers',
    accentShadeCode: 'OV-0205',
    accentShadeName: 'Sandstone Glow',
    accentShadeHex: '#DFCCA8',
  },
  {
    id: 'slide-kitchen',
    kicker: 'Open Spaces & Kitchens',
    headlineLine1: 'Crafted Light',
    headlineLine2: 'In Every Corner.',
    subtitle:
      'Pair warm oak cabinetry and marble surfaces with calm chalk whites and breathable matte wall tones.',
    image: BRAND_CONFIG.media.roomKitchenModern,
    primaryLabel: 'Explore Designer Textures',
    primaryRoute: '/textures',
    secondaryLabel: 'Get a Quote',
    secondaryRoute: '/contact',
    accentShadeCode: 'OV-0102',
    accentShadeName: 'Chalk Pearl',
    accentShadeHex: '#F7F6F2',
  },
];

export const TEXTURE_FINISHES: TextureFinish[] = [
  {
    id: 'marble-finishes',
    name: 'Marble Finishes',
    category: 'Venetian Mineral',
    tagline: 'Whisper-thin mineral veining with a hand-burnished glow.',
    description:
      'Inspired by natural travertine and Venetian limewash plaster, bringing soft luminous depth to feature walls, foyers, and double-height living spaces.',
    idealFor: ['Feature Walls', 'Double-Height Foyers', 'Master Suites'],
    variant: 'marble',
    image: BRAND_CONFIG.media.textureMarblePlaster,
    sampleShadeCodes: ['OV-0101', 'OV-0703', 'OV-1102'],
  },
  {
    id: 'concrete-finishes',
    name: 'Concrete Finishes',
    category: 'Architectural Stone',
    tagline: 'Calm urban minimalism with subtle trowelled stone texture.',
    description:
      'Delivers the quiet poise of fair-faced architectural concrete without structural weight — suited for contemporary studios, galleries, and living rooms.',
    idealFor: ['Modern Apartments', 'Studios & Offices', 'TV Feature Walls'],
    variant: 'concrete',
    sampleShadeCodes: ['OV-1104', 'OV-1105', 'OV-1109'],
  },
  {
    id: 'metallic-finishes',
    name: 'Metallic Finishes',
    category: 'Lustrous Accent',
    tagline: 'Soft brushed sheen that shifts gracefully across daylight.',
    description:
      'Refined champagne, plum-bronze, and pearl metallic washes formulated for statement dining rooms, boutique hospitality spaces, and alcoves.',
    idealFor: ['Dining Alcoves', 'Hospitality Lobbies', 'Statement Headboards'],
    variant: 'metallic',
    sampleShadeCodes: ['OV-0707', 'OV-0608', 'OV-0309'],
  },
  {
    id: 'sandstone-textures',
    name: 'Sandstone Textures',
    category: 'Natural Earth',
    tagline: 'Tactile warmth reminiscent of sculpted courtyard stone.',
    description:
      'Warm sandy striations that capture late-afternoon shadows across interior verandas, staircases, and sunlit dining walls.',
    idealFor: ['Verandas & Corridors', 'Dining Rooms', 'Stairwell Walls'],
    variant: 'sandstone',
    sampleShadeCodes: ['OV-0205', 'OV-0208', 'OV-1203'],
  },
  {
    id: 'rustic-finishes',
    name: 'Rustic Finishes',
    category: 'Artisanal Plaster',
    tagline: 'Organic hand-applied relief steeped in timeless craft.',
    description:
      'Layered earthen movement evoking limewashed courtyards, terracotta walls, and artisanal Indian residences.',
    idealFor: ['Courtyards', 'Ethnic Living Rooms', 'Boutique Cafes'],
    variant: 'rustic',
    sampleShadeCodes: ['OV-0406', 'OV-0409', 'OV-1206'],
  },
  {
    id: 'contemporary-textures',
    name: 'Contemporary Designer',
    category: 'Linear Relief',
    tagline: 'Crisp fluted rhythm and geometric shadow play.',
    description:
      'Structured linear and directional combed textures crafted for disciplined modern interiors seeking tactile contrast.',
    idealFor: ['Executive Cabins', 'Entryways', 'Media Walls'],
    variant: 'contemporary',
    sampleShadeCodes: ['OV-0711', 'OV-1108', 'OV-0810'],
  },
  {
    id: 'luxury-decorative',
    name: 'Luxury Decorative',
    category: 'Velvet Silk',
    tagline: 'Cloud-soft pearlescent drape for intimate interiors.',
    description:
      'Silk-inspired tonal finishes combining deep royal indigo, plum, and soft rose undertones for an unmistakable gallery feel.',
    idealFor: ['Master Bedrooms', 'Formal Lounges', 'Dressing Suites'],
    variant: 'decorative',
    sampleShadeCodes: ['OV-0709', 'OV-0609', 'OV-0109'],
  },
];

export const INSPIRATION_ARTICLES: InspirationArticle[] = [
  {
    id: 'living-room-calm',
    category: 'Living Room Inspiration',
    title: 'Pairing Warm Ivory Walls with Deep Plum Accents',
    excerpt:
      'How a balanced contrast between sunlit off-white envelopes and a single muted plum wall anchors open-plan Indian living rooms.',
    readTime: '4 min read',
    image: BRAND_CONFIG.media.heroLivingRoom,
    body: [
      'A spacious living room benefits from restraint: allow three walls to breathe in a luminous warm alabaster or jasmine silk tone, letting natural daylight travel cleanly across the floor.',
      'Introduce depth on a single architectural plane—such as the wall behind the main sofa—using a muted plum or smoky indigo hue that flatters brass lamps, cream linen upholstery, and dark teak furniture.',
      'Repeat the accent quietly through cushions, ceramic vessels, or framed artwork so the palette feels curated from the ground up rather than painted as an afterthought.',
    ],
    paletteCodes: ['OV-0103', 'OV-0201', 'OV-0710', 'OV-1006'],
  },
  {
    id: 'bedroom-sanctuary',
    category: 'Bedroom Inspiration',
    title: 'Quiet Lavender-Greys for Restful Master Suites',
    excerpt:
      'Moving beyond stark white with dusty mauve and pale alabaster hues that soften morning and evening light.',
    readTime: '3 min read',
    image: BRAND_CONFIG.media.heroBedroomSuite,
    body: [
      'Master bedrooms transform when undertones align with warm wood floors and sheer linen curtains. Pale alabaster keeps the room spacious while a dusty lavender-grey wall behind the reading chair introduces calm elegance.',
      'Choose lower-sheen matte finishes in sleeping quarters to soften artificial glare from bedside sconces and create an enveloping evening atmosphere.',
    ],
    paletteCodes: ['OV-0106', 'OV-0701', 'OV-0705', 'OV-1105'],
  },
  {
    id: 'exterior-timeless',
    category: 'Exterior House Colours',
    title: 'Choosing Enduring Stone Tones for Modern Facades',
    excerpt:
      'Why architectural off-whites paired with sandstone greiges and warm teak louvers stand the test of bright sun and monsoon skies.',
    readTime: '5 min read',
    image: BRAND_CONFIG.media.heroExteriorVilla,
    body: [
      'Indian sunlight intensifies bright colours outdoors, so selecting shades one or two steps softer than they appear on a swatch card yields a refined facade.',
      'Pairing crisp architectural white overhangs with muted sandstone or limestone mid-tones lets natural timber louvers and courtyard greenery take centre stage.',
    ],
    paletteCodes: ['OV-0108', 'OV-0205', 'OV-0208', 'OV-1109'],
  },
  {
    id: 'modern-kitchen',
    category: 'Modern Home Colours',
    title: 'Open Kitchen Palettes Around Marble and Fluted Oak',
    excerpt:
      'Balancing pale neutral paint surfaces with tactile wood cabinetry and matte black hardware for effortless visual flow.',
    readTime: '3 min read',
    image: BRAND_CONFIG.media.roomKitchenModern,
    body: [
      'In open-plan homes, the kitchen wall belongs to the living room visually. Chalk pearl or soft salt mist keeps transitions seamless from cooking island to dining table.',
      'Pair warm oak lowers with cool-neutral stone countertops and minimal dark lighting fixtures so the painted wall remains a crisp gallery backdrop.',
    ],
    paletteCodes: ['OV-0102', 'OV-0107', 'OV-0902', 'OV-1110'],
  },
  {
    id: 'luxury-textures',
    category: 'Luxury Interior Ideas',
    title: 'Working With Hand-Trowelled Mineral Feature Walls',
    excerpt:
      'Where to place Venetian marble limewash so raking sunlight reveals movement without crowding the room.',
    readTime: '4 min read',
    image: BRAND_CONFIG.media.textureMarblePlaster,
    body: [
      'Decorative textures shine brightest opposite a side window where low angled sunlight grazes the surface throughout the afternoon.',
      'Frame mineral plaster with crisp matte white ceilings and minimalist skirting so the artisanal texture reads as an architectural centerpiece.',
    ],
    paletteCodes: ['OV-0101', 'OV-0703', 'OV-1102', 'OV-0206'],
  },
  {
    id: 'office-focus',
    category: 'Office Spaces',
    title: 'Calm Colour Schemes for Productive Studios & Offices',
    excerpt:
      'Using muted slate blues, eucalyptus greens, and soft architectural greys to reduce visual fatigue across long workdays.',
    readTime: '4 min read',
    image: BRAND_CONFIG.media.heroBedroomSuite,
    body: [
      'Creative offices and home studies perform best with balanced mid-tone coolness—such as coastal slate or cardamom leaf—that reduces glare on monitors while staying inviting on video calls.',
    ],
    paletteCodes: ['OV-0806', 'OV-0905', 'OV-1101', 'OV-1105'],
  },
  {
    id: 'kids-room-joy',
    category: 'Kids Room Inspiration',
    title: 'Playful Yet Timeless Palettes That Grow With Children',
    excerpt:
      'Soft pearl blush, sky cotton, and buttercream accents that feel cheerful today and adapt effortlessly through the years.',
    readTime: '3 min read',
    image: BRAND_CONFIG.media.heroLivingRoom,
    body: [
      'Rather than saturated primary walls that quickly feel dated, ground kids’ rooms in soft sky cotton or pearl blush and introduce vibrant colour through books, bedding, and removable wall art.',
    ],
    paletteCodes: ['OV-0601', 'OV-0801', 'OV-0301', 'OV-0901'],
  },
];

export const BRAND_VALUES = [
  {
    title: 'Beautiful Colour Choices',
    description:
      'Thoughtfully organized shade families—spanning calm neutrals, earthen warmth, and expressive royal accents—to help you shortlist with confidence.',
  },
  {
    title: 'Quality-Focused Solutions',
    description:
      'Clear painting systems spanning surface preparation, primers, interior and exterior emulsions, waterproofing, enamels, and wood finishes.',
  },
  {
    title: 'Modern Colour Collections',
    description:
      'Curated room combinations and artisanal decorative wall finishes designed around contemporary Indian homes and commercial interiors.',
  },
  {
    title: 'Solutions for Every Space',
    description:
      'Guidance tailored to living rooms, bedrooms, kitchens, offices, exteriors, doors, trims, and wooden furnishings.',
  },
  {
    title: 'Customer-Centric Service',
    description:
      'Interactive shade comparison, room previews, saved shortlists, and straightforward enquiry support from initial idea to final coat.',
  },
];

/**
 * NOTE: Placeholder dealer network for UI demonstration.
 * Replace with verified OVIRA PAINTS dealer records before going live.
 */
export const DEALER_LOCATIONS: DealerLocation[] = [
  {
    id: 'dlr-jaipur',
    name: 'Ovira Colour Studio — Jaipur (Sample)',
    city: 'Jaipur',
    state: 'Rajasthan',
    pinCode: '302001',
    address: 'Plot 12, MI Road Area, Jaipur, Rajasthan 302001 (Placeholder)',
    phone: '+91 00000 00101',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
    services: ['Tinting Desk', 'Shade Fan Decks', 'Texture Samples'],
    mapX: 34,
    mapY: 36,
    lat: 26.9124,
    lng: 75.7873,
  },
  {
    id: 'dlr-delhi',
    name: 'Ovira Design Gallery — New Delhi (Sample)',
    city: 'New Delhi',
    state: 'Delhi',
    pinCode: '110001',
    address: 'Connaught Place Extension, New Delhi 110001 (Placeholder)',
    phone: '+91 00000 00102',
    hours: 'Mon – Sat · 10:00 AM – 7:30 PM',
    services: ['Interior Consultation', 'Texture Studio', 'Bulk Enquiries'],
    mapX: 41,
    mapY: 28,
    lat: 28.6139,
    lng: 77.209,
  },
  {
    id: 'dlr-mumbai',
    name: 'Ovira Paints Partner — Mumbai (Sample)',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400001',
    address: 'Lower Parel Design District, Mumbai, Maharashtra 400001 (Placeholder)',
    phone: '+91 00000 00103',
    hours: 'Mon – Sat · 10:30 AM – 7:30 PM',
    services: ['Tinting Desk', 'Architect Support', 'Waterproofing Guidance'],
    mapX: 28,
    mapY: 57,
    lat: 19.076,
    lng: 72.8777,
  },
  {
    id: 'dlr-ahmedabad',
    name: 'Ovira Colour Point — Ahmedabad (Sample)',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pinCode: '380009',
    address: 'CG Road Commercial Enclave, Ahmedabad, Gujarat 380009 (Placeholder)',
    phone: '+91 00000 00104',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
    services: ['Tinting Desk', 'Exterior Systems', 'Shade Cards'],
    mapX: 25,
    mapY: 45,
    lat: 23.0225,
    lng: 72.5714,
  },
  {
    id: 'dlr-bengaluru',
    name: 'Ovira Studio — Bengaluru (Sample)',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560001',
    address: 'Indiranagar 100 Feet Road, Bengaluru, Karnataka 560001 (Placeholder)',
    phone: '+91 00000 00105',
    hours: 'Mon – Sun · 10:30 AM – 7:30 PM',
    services: ['Interior Consultation', 'Wood Finishes', 'Texture Samples'],
    mapX: 43,
    mapY: 75,
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    id: 'dlr-hyderabad',
    name: 'Ovira Paints Partner — Hyderabad (Sample)',
    city: 'Hyderabad',
    state: 'Telangana',
    pinCode: '500034',
    address: 'Banjara Hills Road No. 12, Hyderabad, Telangana 500034 (Placeholder)',
    phone: '+91 00000 00106',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
    services: ['Tinting Desk', 'Project Enquiries', 'Waterproofing'],
    mapX: 46,
    mapY: 62,
    lat: 17.385,
    lng: 78.4867,
  },
  {
    id: 'dlr-pune',
    name: 'Ovira Colour Desk — Pune (Sample)',
    city: 'Pune',
    state: 'Maharashtra',
    pinCode: '411004',
    address: 'FC Road Area, Shivajinagar, Pune, Maharashtra 411004 (Placeholder)',
    phone: '+91 00000 00107',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
    services: ['Tinting Desk', 'Interior Emulsions', 'Enamels'],
    mapX: 34,
    mapY: 60,
    lat: 18.5204,
    lng: 73.8567,
  },
  {
    id: 'dlr-kolkata',
    name: 'Ovira Paints Hub — Kolkata (Sample)',
    city: 'Kolkata',
    state: 'West Bengal',
    pinCode: '700016',
    address: 'Park Street Area, Kolkata, West Bengal 700016 (Placeholder)',
    phone: '+91 00000 00108',
    hours: 'Mon – Sat · 10:00 AM – 6:30 PM',
    services: ['Tinting Desk', 'Shade Fan Decks', 'Exterior Paints'],
    mapX: 68,
    mapY: 47,
    lat: 22.5726,
    lng: 88.3639,
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Are the shades shown online exact matches to physical paint?',
    answer:
      'Screen brightness, ambient lighting, and display calibration affect how digital colours appear. Always confirm your shortlisted OVIRA shade codes using physical shade cards or sample swatches at an authorized dealer before painting.',
  },
  {
    question: 'How do I save and compare my favourite colours?',
    answer:
      'Click the heart icon on any shade to save it to your browser-stored Favourites collection. Use the compare toggle to view up to four shades side by side or preview them inside the Virtual Room Colour Visualizer.',
  },
  {
    question: 'Are product specifications and pack prices final?',
    answer:
      'The current catalogue displays structured placeholder details so you can explore categories, finishes, and workflows. Official product specifications, technical data sheets, brochures, and pricing should be requested directly or updated once supplied.',
  },
  {
    question: 'Can I submit a quote enquiry directly through this website?',
    answer:
      'Yes, you can fill out the validated enquiry form to prepare a structured quote summary with your shortlisted colours or products. Once a backend email or CRM endpoint is configured, submissions will dispatch automatically; until then, you can copy the summary or open it via email or WhatsApp.',
  },
];
