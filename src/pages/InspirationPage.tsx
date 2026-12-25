import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { INSPIRATION_ARTICLES, InspirationArticle } from '../data/content';
import { getShadeByCode } from '../data/colours';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';

export const InspirationPage: React.FC = () => {
  const { currentQuery, navigate } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<InspirationArticle | null>(null);

  const categories = ['All', ...Array.from(new Set(INSPIRATION_ARTICLES.map((a) => a.category)))];

  useEffect(() => {
    const id = currentQuery.get('article');
    if (id) {
      const found = INSPIRATION_ARTICLES.find((a) => a.id === id);
      if (found) setActiveArticle(found);
    }
  }, [currentQuery]);

  const filtered =
    selectedCategory === 'All'
      ? INSPIRATION_ARTICLES
      : INSPIRATION_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E6E0EC]">
        <p className="text-xs font-semibold text-[#8A2A92] mb-2">Inspiration &amp; Ideas</p>
        <h1 className="font-display text-3xl sm:text-5xl text-[#1A1046] leading-tight">
          Magazine &amp; Space Guides
        </h1>
        <p className="text-sm sm:text-base text-[#5E556F] mt-2.5 max-w-2xl leading-relaxed">
          Editorial colour stories across living rooms, master suites, exteriors, open kitchens, workspaces, and children&rsquo;s rooms.
        </p>
      </div>

      {/* Category Filter */}
      <div className="py-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'border-[#1A1046] bg-[#1A1046] text-white'
                  : 'border-[#E6E0EC] bg-white text-[#4B425C] hover:border-[#8A2A92]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Magazine Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((art, idx) => (
          <article
            key={art.id}
            className={`group flex flex-col cursor-pointer ${
              idx === 0 && selectedCategory === 'All' ? 'md:col-span-2' : ''
            }`}
            onClick={() => setActiveArticle(art)}
          >
            <div
              className={`relative rounded-xl overflow-hidden bg-[#EFEBF5] mb-4 ${
                idx === 0 && selectedCategory === 'All'
                  ? 'aspect-[16/9]'
                  : 'aspect-[4/3]'
              }`}
            >
              <SafeImage
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            <p className="text-xs text-[#5E556F]">
              {art.category} · {art.readTime}
            </p>
            <h2 className="font-display text-2xl text-[#1A1046] group-hover:text-[#D6007B] transition-colors mt-1.5 leading-snug">
              {art.title}
            </h2>
            <p className="text-sm text-[#5E556F] mt-2 leading-relaxed">
              {art.excerpt}
            </p>

            <div className="mt-4 flex items-center justify-between gap-4 pt-3 border-t border-[#EFEBF5]">
              <div className="flex items-center gap-1.5">
                {art.paletteCodes.map((code) => {
                  const s = getShadeByCode(code);
                  return s ? (
                    <span
                      key={code}
                      className="w-5 h-5 rounded-sm border border-black/15"
                      style={{ backgroundColor: s.hex }}
                      title={s.name}
                    />
                  ) : null;
                })}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1046] group-hover:text-[#D6007B]">
                Explore More <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#120A33]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 shrink-0">
              <SafeImage
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-[#1A1046] hover:bg-white cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              <div>
                <p className="text-xs font-medium text-[#8A2A92]">
                  {activeArticle.category} · {activeArticle.readTime}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#1A1046] mt-1.5">
                  {activeArticle.title}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] text-[#4B425C] leading-relaxed">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-[#E6E0EC]">
                <p className="text-xs font-semibold text-[#3D3350] mb-3">
                  Featured Palette in This Story
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {activeArticle.paletteCodes.map((code) => {
                    const s = getShadeByCode(code);
                    return s ? (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setActiveArticle(null);
                          navigate(`/colours/${s.id}`);
                        }}
                        className="text-left group cursor-pointer"
                      >
                        <span
                          className="block h-16 rounded-md border border-black/10 group-hover:scale-[1.03] transition-transform"
                          style={{ backgroundColor: s.hex }}
                        />
                        <span className="block text-xs font-semibold text-[#181129] mt-1.5">
                          {s.name}
                        </span>
                        <span className="block text-[10px] font-mono text-[#5E556F]">
                          {s.code}
                        </span>
                      </button>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
