import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  MapPin,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { OviraLogo } from './OviraLogo';
import { useStore } from '../context/StoreContext';
import { COLOUR_FAMILIES, COLOUR_COLLECTIONS } from '../data/colours';
import { PRODUCT_CATEGORIES } from '../data/products';
import { TEXTURE_FINISHES } from '../data/content';

type MegaKey = 'colours' | 'products' | 'textures' | null;

export const Header: React.FC = () => {
  const { currentPath, navigate, setSearchOpen, setCartOpen, cartCount } = useStore();
  const [openMenu, setOpenMenu] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaKey>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const handleEnter = (key: MegaKey) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenu(key);
  };

  const handleLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 160);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNav = (to: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(to);
  };

  const isActive = (prefix: string) => {
    if (prefix === '/') return currentPath === '/';
    return currentPath.startsWith(prefix);
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      active
        ? 'text-[#1A1046] border-b-2 border-[#D6007B]'
        : 'text-[#4B425C] hover:text-[#1A1046] border-b-2 border-transparent'
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleLeave}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E0EC]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Official OVIRA PAINTS logo */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center shrink-0 cursor-pointer focus-visible:outline-offset-4"
          aria-label="OVIRA PAINTS Home"
        >
          <OviraLogo height={34} className="sm:hidden" />
          <OviraLogo height={40} className="hidden sm:inline-flex" />
        </button>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0"
        >
          <button
            type="button"
            onClick={() => handleNav('/')}
            className={navLinkClass(isActive('/'))}
          >
            Home
          </button>

          <button
            type="button"
            onMouseEnter={() => handleEnter('colours')}
            onClick={() => handleNav('/colours')}
            className={navLinkClass(isActive('/colours'))}
            aria-expanded={openMenu === 'colours'}
          >
            Colours
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'colours' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onMouseEnter={() => handleEnter('products')}
            onClick={() => handleNav('/products')}
            className={navLinkClass(isActive('/products'))}
            aria-expanded={openMenu === 'products'}
          >
            Products
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'products' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onMouseEnter={() => handleEnter('textures')}
            onClick={() => handleNav('/textures')}
            className={navLinkClass(isActive('/textures'))}
            aria-expanded={openMenu === 'textures'}
          >
            <span className="xl:hidden">Textures</span>
            <span className="hidden xl:inline">Textures &amp; Finishes</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'textures' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onMouseEnter={() => handleEnter(null)}
            onClick={() => handleNav('/inspiration')}
            className={navLinkClass(isActive('/inspiration'))}
          >
            Inspiration
          </button>

          <button
            type="button"
            onMouseEnter={() => handleEnter(null)}
            onClick={() => handleNav('/about')}
            className={navLinkClass(isActive('/about'))}
          >
            About Us
          </button>

          <button
            type="button"
            onMouseEnter={() => handleEnter(null)}
            onClick={() => handleNav('/contact')}
            className={navLinkClass(isActive('/contact'))}
          >
            Contact Us
          </button>
        </nav>

        {/* Right: Utilities & Primary CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-full text-[#3D3350] hover:text-[#1A1046] hover:bg-[#F3EFF7] transition-colors cursor-pointer"
            aria-label="Search colours, products, and ideas"
            title="Search"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => handleNav('/dealers')}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-medium text-[#3D3350] hover:text-[#1A1046] hover:bg-[#F3EFF7] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Find a Dealer"
          >
            <MapPin className="w-4 h-4 text-[#8A2A92]" />
            <span className="hidden xl:inline">Find a Dealer</span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative p-2 rounded-full text-[#3D3350] hover:text-[#1A1046] hover:bg-[#F3EFF7] transition-colors cursor-pointer"
            aria-label={`Enquiry shortlist (${cartCount} items)`}
            title="Enquiry Shortlist"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D6007B] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className="hidden md:inline-flex items-center px-4 py-2 text-[13px] font-semibold text-white bg-[#1A1046] hover:bg-[#311A66] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-[#1A1046] hover:bg-[#F3EFF7] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panels */}
      {openMenu && (
        <div
          onMouseEnter={() => handleEnter(openMenu)}
          className="hidden lg:block absolute inset-x-0 top-full bg-white border-b border-[#E6E0EC] shadow-xl shadow-[#1A1046]/8 animate-fade-up"
        >
          <div className="max-w-[1440px] mx-auto px-8 py-8">
            {openMenu === 'colours' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-[#EFEBF5] pr-6">
                  <p className="text-xs font-semibold text-[#8A2A92] tracking-wide mb-4">
                    Colour Studio
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    {[
                      { label: 'Explore All Colours', to: '/colours' },
                      { label: 'Colour Families', to: '/colours?tab=families' },
                      { label: 'Colour Collections', to: '/colours?tab=collections' },
                      { label: 'Popular Shades', to: '/colours?tab=popular' },
                      { label: 'Room Colour Visualizer', to: '/colours?tab=visualizer' },
                      { label: 'Saved Favourites', to: '/colours?tab=favourites' },
                    ].map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => handleNav(link.to)}
                          className="text-[#2D2340] hover:text-[#D6007B] font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-6">
                  <p className="text-xs font-semibold text-[#5E556F] tracking-wide mb-4">
                    Browse Colour Families
                  </p>
                  <div className="grid grid-cols-3 gap-x-4 gap-y-2.5">
                    {COLOUR_FAMILIES.map((family) => (
                      <button
                        key={family.id}
                        type="button"
                        onClick={() => handleNav(`/colours?family=${family.id}`)}
                        className="flex items-center gap-3 p-1.5 -m-1.5 rounded-md hover:bg-[#FAF8FC] text-left transition-colors group cursor-pointer"
                      >
                        <span
                          className="w-7 h-7 rounded-sm shrink-0 border border-black/10"
                          style={{ backgroundColor: family.swatchHex }}
                        />
                        <span className="text-[13px] font-medium text-[#181129] group-hover:text-[#D6007B] truncate">
                          {family.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-3 pl-4">
                  <p className="text-xs font-semibold text-[#5E556F] tracking-wide mb-4">
                    Curated Palettes
                  </p>
                  <div className="space-y-3">
                    {COLOUR_COLLECTIONS.slice(0, 3).map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => handleNav(`/colours?tab=collections`)}
                        className="w-full text-left p-2.5 rounded-md hover:bg-[#FAF8FC] transition-colors flex items-center gap-3 cursor-pointer"
                      >
                        <span
                          className="w-9 h-9 rounded-sm shrink-0"
                          style={{ backgroundColor: col.heroHex }}
                        />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold text-[#181129]">
                            {col.name}
                          </span>
                          <span className="block text-xs text-[#5E556F] truncate">
                            {col.subtitle}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {openMenu === 'products' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-9">
                  <p className="text-xs font-semibold text-[#8A2A92] tracking-wide mb-4">
                    Product Categories
                  </p>
                  <div className="grid grid-cols-3 gap-6">
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleNav(`/products?category=${cat.id}`)}
                        className="text-left p-3 -m-3 rounded-md hover:bg-[#FAF8FC] transition-colors group cursor-pointer"
                      >
                        <span
                          className="block w-8 h-1 rounded-full mb-2.5"
                          style={{ backgroundColor: cat.accentColor }}
                        />
                        <span className="block text-sm font-semibold text-[#181129] group-hover:text-[#D6007B]">
                          {cat.name}
                        </span>
                        <span className="block text-xs text-[#5E556F] mt-1 leading-relaxed">
                          {cat.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="col-span-3 bg-[#FAF8FC] p-5 rounded-lg flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#8A2A92] mb-1.5">
                      Complete Catalogue
                    </p>
                    <p className="text-sm text-[#181129] font-medium leading-snug">
                      Compare interior, exterior, waterproofing, enamel, primer, and wood solutions side by side.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNav('/products')}
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1A1046] hover:text-[#D6007B] cursor-pointer"
                  >
                    View all products
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {openMenu === 'textures' && (
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-9">
                  <p className="text-xs font-semibold text-[#8A2A92] tracking-wide mb-4">
                    Textures &amp; Decorative Finishes
                  </p>
                  <div className="grid grid-cols-4 gap-4">
                    {TEXTURE_FINISHES.slice(0, 4).map((tex) => (
                      <button
                        key={tex.id}
                        type="button"
                        onClick={() => handleNav(`/textures?finish=${tex.id}`)}
                        className="text-left group cursor-pointer"
                      >
                        <div className="h-20 rounded-md overflow-hidden mb-2.5 bg-[#EFEBF5]">
                          {tex.image ? (
                            <img
                              src={tex.image}
                              alt={tex.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div
                              className="w-full h-full"
                              style={{
                                background:
                                  tex.variant === 'concrete'
                                    ? 'linear-gradient(135deg,#C7C4CC,#8A8692)'
                                    : tex.variant === 'metallic'
                                    ? 'linear-gradient(125deg,#3D224E,#B895A9,#4C2959)'
                                    : 'linear-gradient(145deg,#E7D5B9,#B6956B)',
                              }}
                            />
                          )}
                        </div>
                        <span className="block text-[13px] font-semibold text-[#181129] group-hover:text-[#D6007B]">
                          {tex.name}
                        </span>
                        <span className="block text-xs text-[#5E556F]">{tex.category}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="col-span-3 flex flex-col justify-between pl-4 border-l border-[#EFEBF5]">
                  <div>
                    <p className="text-xs font-semibold text-[#5E556F] mb-3">More Finishes</p>
                    <ul className="space-y-2 text-[13px]">
                      {TEXTURE_FINISHES.slice(4).map((tex) => (
                        <li key={tex.id}>
                          <button
                            type="button"
                            onClick={() => handleNav(`/textures?finish=${tex.id}`)}
                            className="text-[#2D2340] hover:text-[#D6007B] font-medium cursor-pointer"
                          >
                            {tex.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNav('/textures')}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1A1046] hover:text-[#D6007B] cursor-pointer"
                  >
                    Explore full collection
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E6E0EC] max-h-[calc(100vh-4rem)] overflow-y-auto animate-fade-up">
          <div className="px-4 py-5 space-y-1">
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="w-full text-left py-2.5 px-2 text-base font-medium text-[#181129] hover:text-[#D6007B]"
            >
              Home
            </button>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'colours' ? null : 'colours'))
                }
                className="w-full flex items-center justify-between py-2.5 px-2 text-base font-medium text-[#181129]"
              >
                Colours
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'colours' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'colours' && (
                <div className="pl-4 pb-2 space-y-2 text-sm text-[#5E556F]">
                  <button
                    type="button"
                    onClick={() => handleNav('/colours')}
                    className="block py-1 hover:text-[#D6007B]"
                  >
                    Explore All Colours
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('/colours?tab=visualizer')}
                    className="block py-1 hover:text-[#D6007B]"
                  >
                    Virtual Room Visualizer
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('/colours?tab=collections')}
                    className="block py-1 hover:text-[#D6007B]"
                  >
                    Colour Collections
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('/colours?tab=favourites')}
                    className="block py-1 hover:text-[#D6007B]"
                  >
                    Saved Favourites
                  </button>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'products' ? null : 'products'))
                }
                className="w-full flex items-center justify-between py-2.5 px-2 text-base font-medium text-[#181129]"
              >
                Products
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'products' && (
                <div className="pl-4 pb-2 space-y-2 text-sm text-[#5E556F]">
                  <button
                    type="button"
                    onClick={() => handleNav('/products')}
                    className="block py-1 font-medium text-[#1A1046]"
                  >
                    All Products
                  </button>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleNav(`/products?category=${cat.id}`)}
                      className="block py-1 hover:text-[#D6007B]"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('/textures')}
              className="w-full text-left py-2.5 px-2 text-base font-medium text-[#181129] hover:text-[#D6007B]"
            >
              Textures &amp; Finishes
            </button>

            <button
              type="button"
              onClick={() => handleNav('/inspiration')}
              className="w-full text-left py-2.5 px-2 text-base font-medium text-[#181129] hover:text-[#D6007B]"
            >
              Inspiration
            </button>

            <button
              type="button"
              onClick={() => handleNav('/about')}
              className="w-full text-left py-2.5 px-2 text-base font-medium text-[#181129] hover:text-[#D6007B]"
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleNav('/dealers')}
              className="w-full text-left py-2.5 px-2 text-base font-medium text-[#181129] hover:text-[#D6007B]"
            >
              Find a Dealer
            </button>

            <button
              type="button"
              onClick={() => handleNav('/contact')}
              className="w-full text-left py-2.5 px-2 text-base font-medium text-[#181129] hover:text-[#D6007B]"
            >
              Contact Us
            </button>

            <div className="pt-4 mt-3 border-t border-[#EFEBF5]">
              <button
                type="button"
                onClick={() => handleNav('/contact')}
                className="w-full py-3 rounded-md bg-[#1A1046] text-white text-sm font-semibold hover:bg-[#311A66] transition-colors"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
