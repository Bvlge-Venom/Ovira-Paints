export type ProductCategoryId =
  | 'interior-paints'
  | 'exterior-paints'
  | 'waterproofing'
  | 'enamels'
  | 'primers-putty'
  | 'wood-finishes';

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  description: string;
  accentColor: string;
  surfaceTag: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: ProductCategoryId;
  categoryName: string;
  finish: string;
  shortDescription: string;
  description: string;
  applications: string[];
  features: string[];
  packSizes: string[];
  technicalInfo: { label: string; value: string }[];
  brochureAvailable: boolean;
  isFeatured?: boolean;
  accentHex: string;
}

/**
 * NOTE: Placeholder product catalogue.
 * Do not publish unverified technical specifications, prices, warranties, or certifications.
 * Update pack sizes, technical data sheets, and brochure URLs with official OVIRA PAINTS information.
 */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'interior-paints',
    name: 'Interior Paints',
    shortName: 'Interior',
    description: 'Smooth emulsions and distempers tailored for living rooms, bedrooms, ceilings, and interiors.',
    accentColor: '#3A1F63',
    surfaceTag: 'Interior Walls & Ceilings',
  },
  {
    id: 'exterior-paints',
    name: 'Exterior Paints',
    shortName: 'Exterior',
    description: 'Protective architectural coatings formulated for exterior masonry facades and boundary walls.',
    accentColor: '#5B3A82',
    surfaceTag: 'Exterior Facades',
  },
  {
    id: 'waterproofing',
    name: 'Waterproofing Solutions',
    shortName: 'Waterproofing',
    description: 'Moisture-barrier coatings and damp protection systems for walls, terraces, and roofs.',
    accentColor: '#2E5B78',
    surfaceTag: 'Roofs, Terraces & Walls',
  },
  {
    id: 'enamels',
    name: 'Enamels',
    shortName: 'Enamels',
    description: 'Smooth gloss and satin enamels suited for doors, grilles, metal gates, and wooden trims.',
    accentColor: '#A11D6A',
    surfaceTag: 'Metal & Wood Surfaces',
  },
  {
    id: 'primers-putty',
    name: 'Primers & Putty',
    shortName: 'Primers & Putty',
    description: 'Essential base-coat primers and smoothing wall putty to prepare surfaces before painting.',
    accentColor: '#665E73',
    surfaceTag: 'Surface Preparation',
  },
  {
    id: 'wood-finishes',
    name: 'Wood Finishes',
    shortName: 'Wood Finishes',
    description: 'Decorative polishes and clear coatings that highlight the natural grain of interior woodwork.',
    accentColor: '#7B5139',
    surfaceTag: 'Furniture & Timber',
  },
];

export const PRODUCTS: Product[] = [
  // A. INTERIOR PAINTS
  {
    id: 'prod-int-1',
    slug: 'luxury-interior-emulsion',
    name: 'Luxury Interior Emulsion',
    categoryId: 'interior-paints',
    categoryName: 'Interior Paints',
    finish: 'Soft Sheen',
    shortDescription: 'A refined interior wall emulsion designed for smooth, rich colour expression in modern living spaces.',
    description:
      'Placeholder description: Our flagship interior emulsion range intended for feature living rooms, master suites, and architectural interiors where balanced light reflection and smooth film appearance matter most.',
    applications: ['Living room walls', 'Master bedrooms', 'Dining spaces', 'Corridors and foyers'],
    features: [
      'Wide shade compatibility across the Ovira colour catalogue',
      'Refined low-glare soft sheen appearance',
      'Designed for smooth roller and brush application',
      'Suitable for properly primed plaster and drywall interiors',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Base Type', value: 'Water-based emulsion (Placeholder)' },
      { label: 'Finish', value: 'Soft Sheen (Confirm with official TDS)' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
      { label: 'Drying / Recoat Time', value: 'To be updated from official TDS' },
      { label: 'Dilution Ratio', value: 'To be updated from official TDS' },
      { label: 'Warranty / Certifications', value: 'Pending official documentation' },
    ],
    brochureAvailable: false,
    isFeatured: true,
    accentHex: '#3A1F63',
  },
  {
    id: 'prod-int-2',
    slug: 'premium-interior-emulsion',
    name: 'Premium Interior Emulsion',
    categoryId: 'interior-paints',
    categoryName: 'Interior Paints',
    finish: 'Smooth Matte',
    shortDescription: 'Everyday elegance with a calm matte finish for bedrooms, study rooms, and contemporary offices.',
    description:
      'Placeholder description: A balanced interior emulsion offering crisp coverage and understated matte texture across residential and light commercial rooms.',
    applications: ['Bedrooms', 'Home offices', 'Ceilings', 'Commercial interiors'],
    features: [
      'Understated contemporary matte finish',
      'Pairs easily with accent texture walls',
      'Available across light, medium, and deep shade families',
      'Smooth levelling on prepared putty surfaces',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Base Type', value: 'Water-based acrylic emulsion (Placeholder)' },
      { label: 'Finish', value: 'Smooth Matte (Confirm with official TDS)' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
      { label: 'Drying / Recoat Time', value: 'To be updated from official TDS' },
      { label: 'Dilution Ratio', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    isFeatured: true,
    accentHex: '#5B3A82',
  },
  {
    id: 'prod-int-3',
    slug: 'premium-acrylic-distemper',
    name: 'Premium Acrylic Distemper',
    categoryId: 'interior-paints',
    categoryName: 'Interior Paints',
    finish: 'Matte',
    shortDescription: 'Practical water-based matte wall finish ideal for interior repainting and fresh budgets.',
    description:
      'Placeholder description: Designed for clean, even wall refreshes in rental apartments, utility zones, and spacious interior rooms.',
    applications: ['Interior plastered walls', 'Utility rooms', 'Ceilings', 'Budget renovations'],
    features: [
      'Classic chalk-smooth matte look',
      'Simple application workflow for interior refreshes',
      'Curated selection of pastel and neutral shades',
    ],
    packSizes: ['1 kg', '5 kg', '10 kg', '20 kg'],
    technicalInfo: [
      { label: 'Base Type', value: 'Acrylic distemper (Placeholder)' },
      { label: 'Finish', value: 'Matte' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#7A688F',
  },
  {
    id: 'prod-int-4',
    slug: 'economy-interior-paint',
    name: 'Economy Interior Paint',
    categoryId: 'interior-paints',
    categoryName: 'Interior Paints',
    finish: 'Flat Matte',
    shortDescription: 'Dependable interior wall finish created for practical, everyday residential spaces.',
    description:
      'Placeholder description: A value-conscious interior wall coating meant to keep walls bright and fresh across large areas and routine repaint cycles.',
    applications: ['Interior walls', 'Storerooms', 'Service areas', 'Rental spaces'],
    features: [
      'Straightforward tintable base palette',
      'Even flat appearance that helps soften minor surface variations',
      'Compatible with standard interior primers',
    ],
    packSizes: ['4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Base Type', value: 'Water-based interior finish (Placeholder)' },
      { label: 'Finish', value: 'Flat Matte' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#8E849C',
  },

  // B. EXTERIOR PAINTS
  {
    id: 'prod-ext-1',
    slug: 'premium-exterior-emulsion',
    name: 'Premium Exterior Emulsion',
    categoryId: 'exterior-paints',
    categoryName: 'Exterior Paints',
    finish: 'Soft Exterior Sheen',
    shortDescription: 'Architectural exterior emulsion crafted for modern facades, villas, and building elevations.',
    description:
      'Placeholder description: Formulated for exterior masonry surfaces where balanced sheen and clean architectural tones define the look of your home from the street.',
    applications: ['Villa elevations', 'Residential exteriors', 'Compound walls', 'Balconies'],
    features: [
      'Curated neutral, stone, and earthy exterior palette',
      'Pairs with matching exterior primers and putty systems',
      'Clean finish suited for contemporary and traditional architecture',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Base Type', value: 'Exterior acrylic emulsion (Placeholder)' },
      { label: 'Finish', value: 'Soft Exterior Sheen (Confirm with TDS)' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
      { label: 'Warranty / Certifications', value: 'Pending official documentation' },
    ],
    brochureAvailable: false,
    isFeatured: true,
    accentHex: '#2F1F5C',
  },
  {
    id: 'prod-ext-2',
    slug: 'weather-protection-paint',
    name: 'Weather Protection Paint',
    categoryId: 'exterior-paints',
    categoryName: 'Exterior Paints',
    finish: 'Matte Sheen',
    shortDescription: 'Exterior facade coating designed with changing Indian seasonal conditions in mind.',
    description:
      'Placeholder description: Created as an exterior wall system for sun-exposed walls and monsoon-facing elevations. Official performance ratings to be supplied by OVIRA PAINTS.',
    applications: ['Exterior masonry walls', 'Exposed side walls', 'Terrace parapets', 'Commercial facades'],
    features: [
      'Recommended as part of a primed exterior painting system',
      'Available in subtle stone whites, beiges, and greys',
      'Designed for brush, roller, or spray application',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Base Type', value: 'Exterior protective emulsion (Placeholder)' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
      { label: 'Application Notes', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    isFeatured: true,
    accentHex: '#46377A',
  },
  {
    id: 'prod-ext-3',
    slug: 'exterior-acrylic-paint',
    name: 'Exterior Acrylic Paint',
    categoryId: 'exterior-paints',
    categoryName: 'Exterior Paints',
    finish: 'Matte',
    shortDescription: 'Clean matte exterior paint for boundary walls, residential blocks, and exterior trims.',
    description:
      'Placeholder description: A versatile matte exterior wall finish for everyday facade refreshes and compound structures.',
    applications: ['Boundary walls', 'Courtyard walls', 'Apartment exteriors'],
    features: [
      'Non-reflective matte exterior look',
      'Practical pack size options for large facade projects',
      'Easy coordination with interior shade schemes',
    ],
    packSizes: ['4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Base Type', value: 'Water-based exterior acrylic (Placeholder)' },
      { label: 'Finish', value: 'Matte' },
    ],
    brochureAvailable: false,
    accentHex: '#635390',
  },

  // C. WATERPROOFING
  {
    id: 'prod-wp-1',
    slug: 'roof-waterproofing-coating',
    name: 'Roof Waterproofing Coating',
    categoryId: 'waterproofing',
    categoryName: 'Waterproofing Solutions',
    finish: 'Protective Matte',
    shortDescription: 'Protective coating solution intended for flat terraces, roofs, and parapet surfaces.',
    description:
      'Placeholder description: Designed as a barrier layer for residential and commercial roof surfaces prior to final finishing. Official technical specifications pending.',
    applications: ['Terraces and flat roofs', 'Roof parapets', 'Sunshades'],
    features: [
      'Structured as part of a multi-coat waterproofing preparation workflow',
      'Suitable for concrete and cementitious roof substrates',
      'Dealer consultation recommended before site application',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'System Type', value: 'Waterproofing coating (Placeholder)' },
      { label: 'Surface Prep', value: 'To be updated from official TDS' },
      { label: 'Warranty / Certifications', value: 'Pending official documentation' },
    ],
    brochureAvailable: false,
    isFeatured: true,
    accentHex: '#2E5B78',
  },
  {
    id: 'prod-wp-2',
    slug: 'damp-protection-solution',
    name: 'Damp Protection Solution',
    categoryId: 'waterproofing',
    categoryName: 'Waterproofing Solutions',
    finish: 'Base Coat',
    shortDescription: 'Undercoat barrier designed to help address damp-prone interior and exterior masonry areas.',
    description:
      'Placeholder description: A dedicated preparatory coating intended for walls exposed to moisture prior to putty and emulsion application.',
    applications: ['Interior damp-prone walls', 'Bath-adjacent walls', 'Lower plinth areas'],
    features: [
      'Fits between surface preparation and topcoat painting',
      'Site inspection advised to resolve source moisture first',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'System Type', value: 'Damp barrier undercoat (Placeholder)' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#3B6F8F',
  },
  {
    id: 'prod-wp-3',
    slug: 'wall-waterproofing-system',
    name: 'Wall Waterproofing System',
    categoryId: 'waterproofing',
    categoryName: 'Waterproofing Solutions',
    finish: 'Protective Finish',
    shortDescription: 'Exterior vertical wall barrier designed to sit beneath decorative exterior topcoats.',
    description:
      'Placeholder description: Supports exterior facade longevity by adding a protective moisture-barrier layer on vertical masonry walls.',
    applications: ['Exterior vertical walls', 'Monsoon-facing elevations', 'Chajjas'],
    features: [
      'Pairs with Ovira exterior emulsions',
      'Available in multiple project pack sizes',
    ],
    packSizes: ['4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'System Type', value: 'Vertical wall barrier (Placeholder)' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#224760',
  },

  // D. ENAMELS
  {
    id: 'prod-en-1',
    slug: 'premium-gloss-enamel',
    name: 'Premium Gloss Enamel',
    categoryId: 'enamels',
    categoryName: 'Enamels',
    finish: 'High Gloss',
    shortDescription: 'Rich high-gloss enamel designed for doors, window frames, railings, and decorative metal.',
    description:
      'Placeholder description: Crafted to deliver a crisp lustrous sheen across interior and exterior wooden doors and mild steel fixtures.',
    applications: ['Wooden doors & frames', 'Metal grilles', 'Balcony railings', 'Gates'],
    features: [
      'Mirror-like smooth gloss finish',
      'Broad selection of heritage and contemporary trim shades',
      'Designed to pair with wood or metal primers',
    ],
    packSizes: ['500 ml', '1 L', '4 L', '20 L'],
    technicalInfo: [
      { label: 'Finish', value: 'High Gloss (Confirm with official TDS)' },
      { label: 'Dilution / Drying', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    isFeatured: true,
    accentHex: '#A11D6A',
  },
  {
    id: 'prod-en-2',
    slug: 'synthetic-enamel',
    name: 'Synthetic Enamel',
    categoryId: 'enamels',
    categoryName: 'Enamels',
    finish: 'Gloss',
    shortDescription: 'Versatile enamel coating suited for everyday wood and metal painting projects.',
    description:
      'Placeholder description: A balanced utility enamel intended for trims, shutters, utility grilles, and furniture accents.',
    applications: ['Window shutters', 'Metal cupboards', 'Interior doors', 'Utility fixtures'],
    features: [
      'Smooth brushability on primed metal and wood',
      'Available in convenient small and bulk packs',
    ],
    packSizes: ['500 ml', '1 L', '4 L', '10 L'],
    technicalInfo: [
      { label: 'Finish', value: 'Gloss' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#842068',
  },

  // E. PRIMERS & PUTTY
  {
    id: 'prod-pr-1',
    slug: 'interior-wall-primer',
    name: 'Interior Primer',
    categoryId: 'primers-putty',
    categoryName: 'Primers & Putty',
    finish: 'Matte Base',
    shortDescription: 'Preparatory undercoat that creates a balanced foundation for interior emulsion paints.',
    description:
      'Placeholder description: Helps seal porous interior plaster and putty surfaces so topcoat shades appear uniform and true.',
    applications: ['Fresh plastered walls', 'Putty-finished walls', 'Interior repainting'],
    features: [
      'Creates a clean neutral base for true shade appearance',
      'Recommended prior to all Ovira interior emulsions',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Application', value: 'Interior base coat' },
      { label: 'Recoat Time', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#665E73',
  },
  {
    id: 'prod-pr-2',
    slug: 'exterior-wall-primer',
    name: 'Exterior Primer',
    categoryId: 'primers-putty',
    categoryName: 'Primers & Putty',
    finish: 'Matte Base',
    shortDescription: 'Masonry primer built to prepare exterior facades for protective topcoats.',
    description:
      'Placeholder description: Forms the first essential layer on exterior plaster and concrete prior to applying exterior emulsion finishes.',
    applications: ['Exterior masonry', 'Boundary walls', 'Concrete elevations'],
    features: [
      'Supports uniform topcoat finish on exterior walls',
      'Works across textured and smooth plaster substrates',
    ],
    packSizes: ['1 L', '4 L', '10 L', '20 L'],
    technicalInfo: [
      { label: 'Application', value: 'Exterior base coat' },
      { label: 'Coverage Estimate', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#524B5E',
  },
  {
    id: 'prod-pr-3',
    slug: 'wall-putty',
    name: 'Wall Putty',
    categoryId: 'primers-putty',
    categoryName: 'Primers & Putty',
    finish: 'Smooth Base',
    shortDescription: 'Fine smoothing base compound to prepare plastered walls before primer and paint.',
    description:
      'Placeholder description: Levels minor surface undulations and creates a clean white canvas ready for primer and decorative topcoats.',
    applications: ['Interior cement plaster', 'Exterior masonry prep', 'Ceiling smoothing'],
    features: [
      'Fine mineral texture for clean sanding',
      'Creates a bright, even base under light pastel colours',
    ],
    packSizes: ['1 kg', '5 kg', '20 kg', '40 kg'],
    technicalInfo: [
      { label: 'Form', value: 'Powder / Paste (Confirm with official TDS)' },
      { label: 'Surface Prep', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#7A7385',
  },

  // F. WOOD FINISHES
  {
    id: 'prod-wd-1',
    slug: 'decorative-wood-coatings',
    name: 'Decorative Wood Coatings',
    categoryId: 'wood-finishes',
    categoryName: 'Wood Finishes',
    finish: 'Satin / Gloss Options',
    shortDescription: 'Protective clear and tinted wood finishes designed to celebrate natural timber grain.',
    description:
      'Placeholder description: Formulated to enrich teak, walnut, and oak interiors, furniture pieces, wall panelling, and entrance doors.',
    applications: ['Solid wood doors', 'Dining tables & cabinets', 'Timber panelling'],
    features: [
      'Available in matte, satin, and gloss visual directions',
      'Enhances the warmth of natural wood grains',
    ],
    packSizes: ['500 ml', '1 L', '4 L'],
    technicalInfo: [
      { label: 'Finish Options', value: 'Matte / Satin / Gloss (Placeholder)' },
      { label: 'Technical Specs', value: 'To be updated from official TDS' },
    ],
    brochureAvailable: false,
    accentHex: '#7B5139',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryById(id: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.id === id);
}
