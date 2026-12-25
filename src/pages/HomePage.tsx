import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Palette,
  Layers,
  ShieldCheck,
  Home as HomeIcon,
  HeartHandshake,
} from 'lucide-react';
import { HERO_SLIDES, TEXTURE_FINISHES, INSPIRATION_ARTICLES, BRAND_VALUES } from '../data/content';
import { COLOUR_FAMILIES } from '../data/colours';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { TextureArtwork } from '../components/TextureArtwork';
import { ProductCard } from '../components/ProductCard';
import { RoomVisualizer } from '../components/RoomVisualizer';

const VALUE_ICONS = [Palette, ShieldCheck, Layers, HomeIcon, HeartHandshake];

export const HomePage: React.FC = () => {
  const { navigate } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <div className="bg-white">
      {/* 1. BREATHTAKING FULL-WIDTH HERO CAROUSEL */}
      <section className="relative h-[560px] sm:h-[640px] lg:h-[700px] overflow-hidden bg-[#1A1046]">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === slideIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!active}
            >
              <SafeImage
                src={slide.image}
                alt={`${slide.headlineLine1} ${slide.headlineLine2}`}
                className="w-full h-full object-cover"
              />
              {/* Measured dark contrast scrim ensuring >= 4.5:1 text legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(92deg, rgba(18,10,51,0.82) 0%, rgba(18,10,51,0.52) 45%, rgba(18,10,51,0.12) 100%)',
                }}
              />
              {/* Subtle animated brand colour wash */}
              <div
                className="pointer-events-none absolute -top-28 -left-28 w-[480px] h-[480px] rounded-full blur-[120px] animate-subtle-wash"
                style={{
                  background: 'radial-gradient(circle, #D6007B 0%, rgba(138,42,146,0.3) 50%, transparent 75%)',
                }}
              />
            </div>
          );
        })}

        {/* Hero Foreground Copy */}
        <div className="relative z-20 max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="max-w-2xl animate-fade-up" key={currentSlide.id}>
            <p className="text-xs sm:text-sm font-medium text-white/85 tracking-wide mb-3">
              {currentSlide.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold text-white leading-[1.08] tracking-tight">
              <span className="block">{currentSlide.headlineLine1}</span>
              <span className="block">{currentSlide.headlineLine2}</span>
            </h1>
            <p className="mt-5 text-[15px] sm:text-lg text-white/85 max-w-xl leading-relaxed">
              {currentSlide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate(currentSlide.primaryRoute)}
                className="px-6 py-3 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                {currentSlide.primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(currentSlide.secondaryRoute)}
                className="px-6 py-3 rounded-md bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/40 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {currentSlide.secondaryLabel}
              </button>
            </div>
          </div>

          {/* Bottom Carousel Controls & Featured Shade Tag */}
          <div className="absolute bottom-6 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`View slide ${idx + 1}: ${s.kicker}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx
                      ? 'w-9 bg-[#E9007E]'
                      : 'w-4 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
              <div className="hidden sm:flex items-center gap-1 ml-2">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="p-1.5 rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="p-1.5 rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate(`/colours?tab=visualizer&shade=${currentSlide.accentShadeCode}`)
              }
              className="hidden sm:flex items-center gap-3 bg-white/95 hover:bg-white text-[#181129] px-3.5 py-2 rounded-md shadow-lg transition-colors cursor-pointer"
            >
              <span
                className="w-6 h-6 rounded-sm border border-black/15 shrink-0"
                style={{ backgroundColor: currentSlide.accentShadeHex }}
              />
              <span className="text-left">
                <span className="block text-[11px] font-semibold leading-tight">
                  {currentSlide.accentShadeName}
                </span>
                <span className="block text-[10px] font-mono text-[#5E556F] leading-tight">
                  {currentSlide.accentShadeCode} · Featured wall tone
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE COLOURS — INTERACTIVE COLOUR FAMILIES */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#8A2A92] mb-2">Interactive Colour Studio</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1A1046] leading-tight">
              Explore colours by mood and family
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5E556F] mt-2 leading-relaxed">
              Twelve curated families spanning 144 sample shades — from luminous off-whites to signature Ovira purples and magentas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/colours')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1046] hover:text-[#D6007B] whitespace-nowrap cursor-pointer"
          >
            Open Colour Studio
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {COLOUR_FAMILIES.map((family) => (
            <button
              key={family.id}
              type="button"
              onClick={() => navigate(`/colours?family=${family.id}`)}
              className="group text-left rounded-lg overflow-hidden border border-[#EAE4EF] bg-white hover:border-[#C9BBD6] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <div
                className="h-24 sm:h-28 relative overflow-hidden"
                style={{ backgroundColor: family.swatchHex }}
              >
                <div
                  className="absolute inset-x-0 bottom-0 h-5 opacity-60 transition-transform duration-300 group-hover:translate-y-1"
                  style={{ backgroundColor: family.accentHex }}
                />
              </div>
              <div className="p-3">
                <p className="text-[13px] font-semibold text-[#181129] group-hover:text-[#D6007B] transition-colors truncate">
                  {family.name}
                </p>
                <p className="text-[11px] text-[#5E556F] mt-0.5 truncate">{family.mood}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. VIRTUAL ROOM COLOUR VISUALIZER */}
      <section className="bg-[#FAF8FC] border-y border-[#EAE4EF] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#8A2A92] mb-2">Virtual Room Visualizer</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#1A1046] leading-tight">
                Preview every shade before you paint
              </h2>
              <p className="text-sm sm:text-[15px] text-[#5E556F] mt-2 leading-relaxed">
                Switch between living rooms, bedrooms, kitchens, exteriors, and children&rsquo;s rooms. Slide to compare original and painted walls side by side.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/colours?tab=visualizer')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1046] hover:text-[#D6007B] whitespace-nowrap cursor-pointer"
            >
              Open Full Studio
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <RoomVisualizer />
        </div>
      </section>

      {/* 4. FEATURED PRODUCT COLLECTION */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#8A2A92] mb-2">Our Product Collection</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1A1046] leading-tight">
              Solutions crafted for every surface
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5E556F] mt-2 leading-relaxed">
              Placeholder catalogue spanning interior emulsions, exterior protection, waterproofing, enamels, primers, putty, and wood coatings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1046] hover:text-[#D6007B] whitespace-nowrap cursor-pointer"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. TEXTURES & DESIGNER FINISHES */}
      <section className="bg-[#1A1046] text-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#E9007E] mb-2">
                Textures &amp; Designer Finishes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight">
                Make Every Wall a Masterpiece.
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 mt-2 leading-relaxed">
                From hand-burnished Venetian marble plaster to sculpted concrete, brushed metallics, and warm earthen finishes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/textures')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#E9007E] whitespace-nowrap cursor-pointer"
            >
              Explore All Finishes
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEXTURE_FINISHES.slice(0, 4).map((texture, idx) => (
              <button
                key={texture.id}
                type="button"
                onClick={() => navigate(`/textures?finish=${texture.id}`)}
                className={`group relative rounded-lg overflow-hidden text-left cursor-pointer ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-2 h-80' : 'h-80'
                }`}
              >
                <TextureArtwork texture={texture} className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A33]/90 via-[#120A33]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs text-white/75 font-medium">{texture.category}</p>
                  <h3 className="font-display text-2xl text-white mt-1">{texture.name}</h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1.5 line-clamp-2">
                    {texture.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F487C2] group-hover:translate-x-1 transition-transform">
                    View Collection <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INSPIRATION & IDEAS — MAGAZINE LAYOUT */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#8A2A92] mb-2">Inspiration &amp; Ideas</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1A1046] leading-tight">
              Stories from beautifully painted spaces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/inspiration')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1046] hover:text-[#D6007B] whitespace-nowrap cursor-pointer"
          >
            All Inspiration Articles
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Lead Editorial Story */}
          <button
            type="button"
            onClick={() => navigate(`/inspiration?article=${INSPIRATION_ARTICLES[0].id}`)}
            className="lg:col-span-7 group flex flex-col text-left cursor-pointer"
          >
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#EFEBF5] mb-4">
              <SafeImage
                src={INSPIRATION_ARTICLES[0].image}
                alt={INSPIRATION_ARTICLES[0].title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <p className="text-xs text-[#5E556F]">
              {INSPIRATION_ARTICLES[0].category} · {INSPIRATION_ARTICLES[0].readTime}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#1A1046] group-hover:text-[#D6007B] transition-colors mt-1.5 leading-snug">
              {INSPIRATION_ARTICLES[0].title}
            </h3>
            <p className="text-sm text-[#5E556F] mt-2 leading-relaxed max-w-2xl">
              {INSPIRATION_ARTICLES[0].excerpt}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1046] group-hover:text-[#D6007B]">
              Explore More <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* Secondary Stories */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#EAE4EF]">
            {INSPIRATION_ARTICLES.slice(1, 4).map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => navigate(`/inspiration?article=${art.id}`)}
                className="group flex items-start gap-4 py-5 first:pt-0 last:pb-0 text-left cursor-pointer"
              >
                <div className="w-28 sm:w-36 aspect-[4/3] rounded-lg overflow-hidden bg-[#EFEBF5] shrink-0">
                  <SafeImage
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-[#5E556F]">
                    {art.category} · {art.readTime}
                  </p>
                  <h4 className="font-display text-lg text-[#1A1046] group-hover:text-[#D6007B] transition-colors mt-1 leading-snug">
                    {art.title}
                  </h4>
                  <p className="text-xs text-[#5E556F] mt-1 line-clamp-2">{art.excerpt}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE OVIRA PAINTS */}
      <section className="bg-[#FAF8FC] border-t border-[#EAE4EF] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#8A2A92] mb-2">Why Choose OVIRA PAINTS</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1A1046] leading-tight">
              More Than Paint. A New Way to Experience Colours.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="pt-5 border-t border-[#D8CFE3] flex flex-col"
                >
                  <Icon className="w-5 h-5 text-[#D6007B] mb-3.5" strokeWidth={1.75} />
                  <h3 className="text-[15px] font-semibold text-[#1A1046] leading-snug">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#5E556F] mt-2 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quiet CTA Banner */}
          <div className="mt-14 pt-10 border-t border-[#E6E0EC] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#1A1046]">
                Planning a home or commercial painting project?
              </h3>
              <p className="text-sm text-[#5E556F] mt-1.5">
                Locate a nearby dealer partner or send us your requirements for a tailored quote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/dealers')}
                className="px-5 py-2.5 rounded-md border border-[#1A1046] text-[#1A1046] hover:bg-[#1A1046] hover:text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Find a Dealer
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-5 py-2.5 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
