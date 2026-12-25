import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { COLOUR_SHADES } from '../data/colours';
import { PRODUCTS } from '../data/products';
import { TEXTURE_FINISHES, INSPIRATION_ARTICLES } from '../data/content';
import { useStore } from '../context/StoreContext';

export const SearchOverlay: React.FC = () => {
  const { searchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        shades: COLOUR_SHADES.filter((s) => s.isPopular).slice(0, 6),
        products: PRODUCTS.filter((p) => p.isFeatured).slice(0, 4),
        textures: TEXTURE_FINISHES.slice(0, 3),
        articles: INSPIRATION_ARTICLES.slice(0, 2),
      };
    }

    return {
      shades: COLOUR_SHADES.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.hex.toLowerCase().includes(q) ||
          s.familyName.toLowerCase().includes(q),
      ).slice(0, 8),
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.finish.toLowerCase().includes(q),
      ).slice(0, 6),
      textures: TEXTURE_FINISHES.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q),
      ).slice(0, 4),
      articles: INSPIRATION_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q),
      ).slice(0, 4),
    };
  }, [query]);

  if (!searchOpen) return null;

  const hasAny =
    results.shades.length > 0 ||
    results.products.length > 0 ||
    results.textures.length > 0 ||
    results.articles.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120A33]/55 backdrop-blur-sm flex items-start justify-center pt-10 sm:pt-16 px-4"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search OVIRA PAINTS"
    >
      <div
        className="w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[82vh] flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E6E0EC]">
          <Search className="w-5 h-5 text-[#8A2A92] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search colours (name, OV code, or HEX), products, textures, or rooms..."
            className="w-full text-[15px] text-[#181129] placeholder:text-[#8E849C] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#5E556F] hover:text-[#1A1046] px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#F3EFF7] text-[#3D3350] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {!hasAny ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl text-[#1A1046]">No matching results</p>
              <p className="text-sm text-[#5E556F] mt-1">
                Try searching for a colour family like &ldquo;Purples&rdquo;, a shade code like &ldquo;OV-0707&rdquo;, or &ldquo;Interior&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {results.shades.length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold text-[#5E556F] tracking-wide">
                      {query ? 'Matching Colours' : 'Popular Shades'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => navigate('/colours')}
                      className="text-xs font-semibold text-[#8A2A92] hover:text-[#D6007B] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Colour Studio <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {results.shades.map((shade) => (
                      <button
                        key={shade.id}
                        type="button"
                        onClick={() => navigate(`/colours/${shade.id}`)}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FAF8FC] text-left transition-colors cursor-pointer"
                      >
                        <span
                          className="w-10 h-10 rounded-md shrink-0 border border-black/10"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[#181129] truncate">
                            {shade.name}
                          </span>
                          <span className="block text-xs text-[#5E556F] font-mono tabular-nums">
                            {shade.code} · {shade.hex}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.products.length > 0 && (
                <section className="pt-4 border-t border-[#EFEBF5]">
                  <h4 className="text-xs font-semibold text-[#5E556F] tracking-wide mb-3">
                    {query ? 'Matching Products' : 'Featured Products'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {results.products.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => navigate(`/products/${prod.slug}`)}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-lg hover:bg-[#FAF8FC] text-left transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#181129] truncate">
                            {prod.name}
                          </p>
                          <p className="text-xs text-[#5E556F]">
                            {prod.categoryName} · {prod.finish}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8A2A92] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.textures.length > 0 && (
                <section className="pt-4 border-t border-[#EFEBF5]">
                  <h4 className="text-xs font-semibold text-[#5E556F] tracking-wide mb-3">
                    Textures &amp; Finishes
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {results.textures.map((tex) => (
                      <button
                        key={tex.id}
                        type="button"
                        onClick={() => navigate(`/textures?finish=${tex.id}`)}
                        className="px-3.5 py-2 rounded-md bg-[#FAF8FC] hover:bg-[#F3EFF7] text-xs font-medium text-[#181129] transition-colors cursor-pointer"
                      >
                        {tex.name} · <span className="text-[#5E556F]">{tex.category}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.articles.length > 0 && (
                <section className="pt-4 border-t border-[#EFEBF5]">
                  <h4 className="text-xs font-semibold text-[#5E556F] tracking-wide mb-3">
                    Inspiration &amp; Ideas
                  </h4>
                  <div className="space-y-2">
                    {results.articles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => navigate(`/inspiration?article=${art.id}`)}
                        className="w-full flex items-center justify-between gap-3 p-2 rounded-md hover:bg-[#FAF8FC] text-left cursor-pointer"
                      >
                        <span className="text-sm font-medium text-[#181129] truncate">
                          {art.title}
                        </span>
                        <span className="text-xs text-[#5E556F] shrink-0">
                          {art.category}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
