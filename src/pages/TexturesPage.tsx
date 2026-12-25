import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { TEXTURE_FINISHES, TextureFinish } from '../data/content';
import { getShadeByCode } from '../data/colours';
import { TextureArtwork } from '../components/TextureArtwork';
import { useStore } from '../context/StoreContext';

export const TexturesPage: React.FC = () => {
  const { currentQuery, navigate, openEnquiryWith } = useStore();
  const [selectedFinish, setSelectedFinish] = useState<TextureFinish | null>(null);

  useEffect(() => {
    const finishId = currentQuery.get('finish');
    if (finishId) {
      const found = TEXTURE_FINISHES.find((t) => t.id === finishId);
      if (found) setSelectedFinish(found);
    }
  }, [currentQuery]);

  return (
    <div className="bg-white">
      {/* Editorial Hero */}
      <section className="bg-[#1A1046] text-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#E9007E] mb-3">
            Textures &amp; Designer Finishes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-tight max-w-3xl">
            Make Every Wall a Masterpiece.
          </h1>
          <p className="text-base text-white/75 mt-4 max-w-2xl leading-relaxed">
            Explore architectural finishes crafted to capture light, shadow, and tactile warmth — from Venetian marble plaster to sculpted concrete and brushed metallics.
          </p>
        </div>
      </section>

      {/* Large Gallery Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEXTURE_FINISHES.map((tex, idx) => (
            <article
              key={tex.id}
              className={`group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E6E0EC] hover:border-[#C9BBD6] hover:shadow-lg transition-all duration-200 ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedFinish(tex)}
                className={`block w-full text-left cursor-pointer ${
                  idx === 0 ? 'h-72 sm:h-96' : 'h-72'
                }`}
              >
                <TextureArtwork texture={tex} className="w-full h-full" />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#8A2A92]">{tex.category}</p>
                  <h2 className="font-display text-2xl text-[#1A1046] mt-1">{tex.name}</h2>
                  <p className="text-sm text-[#5E556F] mt-2 leading-relaxed">
                    {tex.description}
                  </p>
                  <p className="text-xs text-[#7A708B] mt-3">
                    Ideal for: {tex.idealFor.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EFEBF5] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    {tex.sampleShadeCodes.map((code) => {
                      const s = getShadeByCode(code);
                      return s ? (
                        <button
                          key={code}
                          type="button"
                          onClick={() => navigate(`/colours/${s.id}`)}
                          className="w-6 h-6 rounded-sm border border-black/15 cursor-pointer hover:scale-110 transition-transform"
                          style={{ backgroundColor: s.hex }}
                          title={`${s.name} (${s.code})`}
                        />
                      ) : null;
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedFinish(tex)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1046] hover:text-[#D6007B] cursor-pointer"
                  >
                    View Collection <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Texture Collection Modal */}
      {selectedFinish && (
        <div
          className="fixed inset-0 z-50 bg-[#120A33]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedFinish(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedFinish.name}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 shrink-0">
              <TextureArtwork texture={selectedFinish} className="w-full h-full" />
              <button
                type="button"
                onClick={() => setSelectedFinish(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-[#1A1046] hover:bg-white cursor-pointer"
                aria-label="Close texture preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#8A2A92]">
                  {selectedFinish.category}
                </p>
                <h3 className="font-display text-3xl text-[#1A1046] mt-1">
                  {selectedFinish.name}
                </h3>
                <p className="text-sm text-[#4B425C] mt-2 leading-relaxed">
                  {selectedFinish.description}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#3D3350] mb-2">
                  Recommended Companion Shades
                </p>
                <div className="flex flex-wrap gap-3">
                  {selectedFinish.sampleShadeCodes.map((code) => {
                    const s = getShadeByCode(code);
                    return s ? (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setSelectedFinish(null);
                          navigate(`/colours/${s.id}`);
                        }}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-md border border-[#E6E0EC] hover:border-[#8A2A92] cursor-pointer"
                      >
                        <span
                          className="w-6 h-6 rounded-sm border border-black/15"
                          style={{ backgroundColor: s.hex }}
                        />
                        <span className="text-left">
                          <span className="block text-xs font-semibold text-[#181129]">
                            {s.name}
                          </span>
                          <span className="block text-[10px] font-mono text-[#5E556F]">
                            {s.code}
                          </span>
                        </span>
                      </button>
                    ) : null;
                  })}
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedFinish.name;
                    setSelectedFinish(null);
                    openEnquiryWith({
                      productInterest: 'Textures & Decorative Finishes',
                      message: `I would like to request texture samples and dealer details for ${name}.`,
                    });
                  }}
                  className="px-5 py-2.5 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  Request Sample Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
