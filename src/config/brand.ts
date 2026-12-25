export const BRAND_CONFIG = {
  name: 'OVIRA PAINTS',
  shortName: 'Ovira',
  tagline: 'Colours That Bring Life to Every Wall.',
  /**
   * Optional path or URL to override the rendered brand logo image directly.
   * Drop the original high-resolution PNG/SVG into /public/ovira-logo.png and
   * set logoUrl: '/ovira-logo.png' to swap it site-wide without changing code.
   */
  logoUrl: '' as string,
  /**
   * Editable official contact details (placeholders until official details are supplied).
   */
  contact: {
    address: '[Official Company Address — Street, City, State, PIN Code, India]',
    supportPhone: '+91 00000 00000',
    whatsappNumber: '910000000000', // Digits only with country code
    email: 'enquiry@ovirapaints.example',
    hours: 'Monday – Saturday · 9:30 AM – 6:30 PM IST (Placeholder)',
  },
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
    linkedin: 'https://linkedin.com/',
  },
  /**
   * Backend / integration endpoints (leave empty until connected).
   */
  integrations: {
    enquiryEndpoint: '',
    googleMapsApiKey: (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '',
  },
  /**
   * Generated studio & architectural photography stored in /src/assets/images.
   */
  media: {
    heroLivingRoom: '/src/assets/images/hero_living_room_1798209565408.jpg',
    heroBedroomSuite: '/src/assets/images/hero_bedroom_suite_1798209564287.jpg',
    heroExteriorVilla: '/src/assets/images/hero_exterior_villa_1798209564757.jpg',
    productPaintTin: '/src/assets/images/product_paint_tin_1798209566331.jpg',
    textureMarblePlaster: '/src/assets/images/texture_marble_plaster_1798209565940.jpg',
    roomKitchenModern: '/src/assets/images/room_kitchen_modern_1798209567738.jpg',
  },
};
