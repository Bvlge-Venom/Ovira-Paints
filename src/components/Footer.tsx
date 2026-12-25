import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { OviraLogo } from './OviraLogo';
import { BRAND_CONFIG } from '../config/brand';
import { PRODUCT_CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, setLegalModal } = useStore();
  const year = new Date().getFullYear();

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello OVIRA PAINTS, I would like to enquire about your paints and colours.',
  )}`;

  return (
    <footer className="bg-[#160D38] text-white mt-20">
      {/* Subtle magenta-purple hairline band */}
      <div
        className="h-1 w-full"
        style={{
          background: 'linear-gradient(90deg, #1A1046 0%, #8A2A92 50%, #D6007B 100%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="cursor-pointer inline-flex"
              aria-label="OVIRA PAINTS Home"
            >
              <OviraLogo height={38} onDark />
            </button>
            <p className="font-display text-xl text-white/95 leading-snug max-w-xs">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              A modern Indian paint brand bringing thoughtful colours, curated decorative finishes, and dependable coating solutions to homes and commercial spaces.
            </p>

            <div className="pt-1 flex items-center gap-4 text-xs font-medium text-white/75">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-white/30">·</span>
              <a
                href={BRAND_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-white/30">·</span>
              <a
                href={BRAND_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
              <span aria-hidden="true" className="text-white/30">·</span>
              <a
                href={BRAND_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-white/55 uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Products', to: '/products' },
                { label: 'Colours', to: '/colours' },
                { label: 'Textures & Finishes', to: '/textures' },
                { label: 'Inspiration', to: '/inspiration' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-white/55 uppercase mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/products?category=${cat.id}`)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white/55 uppercase mb-4">
                Customer Support
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/80 mb-5">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/dealers')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Find a Dealer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact?section=faq')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Product Enquiries
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 text-sm text-white/75 pt-4 border-t border-white/10">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E9007E] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E9007E] shrink-0" />
                <a
                  href={`tel:${BRAND_CONFIG.contact.supportPhone.replace(/\s+/g, '')}`}
                  className="hover:text-white tabular-nums"
                >
                  {BRAND_CONFIG.contact.supportPhone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E9007E] shrink-0" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-white"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/25 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#E9007E]" />
                  WhatsApp Enquiry (Configurable)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {year} OVIRA PAINTS. All rights reserved. Sample placeholder catalogue.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
