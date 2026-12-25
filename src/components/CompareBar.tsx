import React from 'react';
import { X, ArrowRight, Scale } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getShadeById } from '../data/colours';
import { PRODUCTS } from '../data/products';
import { formatRgb, getTextColorForBg } from '../utils/color';
import { ProductVisual } from './ProductVisual';

export const CompareBarAndModal: React.FC = () => {
  const {
    compareShadeIds,
    toggleCompareShade,
    clearCompareShades,
    compareProductIds,
    toggleCompareProduct,
    clearCompareProducts,
    compareModalOpen,
    setCompareModalOpen,
    compareModalTab,
    setCompareModalTab,
    navigate,
    openEnquiryWith,
  } = useStore();

  const shades = compareShadeIds.map((id) => getShadeById(id)).filter(Boolean);
  const products = compareProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const totalCount = shades.length + products.length;

  return (
    <>
      {/* Subtle sticky bottom tray when user has items queued for comparison */}
      {totalCount > 0 && !compareModalOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl bg-[#1A1046] text-white rounded-lg shadow-2xl px-4 py-3 flex items-center justify-between gap-4 animate-fade-up">
          <div className="flex items-center gap-3 min-w-0">
            <Scale className="w-4 h-4 text-[#E9007E] shrink-0" />
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                {shades.length > 0 && `${shades.length} Shade${shades.length > 1 ? 's' : ''}`}
                {shades.length > 0 && products.length > 0 && ' · '}
                {products.length > 0 &&
                  `${products.length} Product${products.length > 1 ? 's' : ''}`}
              </span>
              {shades.length > 0 && (
                <div className="hidden sm:flex items-center gap-1">
                  {shades.map((s) =>
                    s ? (
                      <span
                        key={s.id}
                        className="w-5 h-5 rounded-sm border border-white/30"
                        style={{ backgroundColor: s.hex }}
                        title={s.name}
                      />
                    ) : null,
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setCompareModalTab(
                  shades.length > 0 ? 'colours' : 'products',
                );
                setCompareModalOpen(true);
              }}
              className="px-3.5 py-1.5 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              Compare Now
            </button>
            <button
              type="button"
              onClick={() => {
                clearCompareShades();
                clearCompareProducts();
              }}
              className="p-1.5 text-white/70 hover:text-white cursor-pointer"
              aria-label="Clear comparison list"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#120A33]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCompareModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Compare Colours and Products"
        >
          <div
            className="w-full max-w-5xl bg-white rounded-xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E6E0EC] flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <h2 className="font-display text-xl text-[#1A1046]">Compare</h2>
                <div className="flex items-center gap-1 p-1 bg-[#F3EFF7] rounded-md">
                  <button
                    type="button"
                    onClick={() => setCompareModalTab('colours')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      compareModalTab === 'colours'
                        ? 'bg-white text-[#1A1046] shadow-sm'
                        : 'text-[#5E556F] hover:text-[#1A1046]'
                    }`}
                  >
                    Colours ({shades.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareModalTab('products')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      compareModalTab === 'products'
                        ? 'bg-white text-[#1A1046] shadow-sm'
                        : 'text-[#5E556F] hover:text-[#1A1046]'
                    }`}
                  >
                    Products ({products.length})
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F3EFF7] text-[#3D3350] cursor-pointer"
                aria-label="Close comparison"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              {compareModalTab === 'colours' ? (
                shades.length === 0 ? (
                  <div className="py-14 text-center">
                    <p className="font-display text-lg text-[#1A1046]">No shades selected yet</p>
                    <p className="text-sm text-[#5E556F] mt-1">
                      Select the compare button on up to four colour swatches to view them side by side.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCompareModalOpen(false);
                        navigate('/colours');
                      }}
                      className="mt-5 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-sm font-semibold cursor-pointer"
                    >
                      Open Colour Studio
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Edge-to-edge live swatch strip so undertone differences stand out */}
                    <div className="grid rounded-lg overflow-hidden border border-black/10 h-44 sm:h-52"
                      style={{ gridTemplateColumns: `repeat(${shades.length}, minmax(0, 1fr))` }}
                    >
                      {shades.map((s) =>
                        s ? (
                          <div
                            key={s.id}
                            className="p-4 flex flex-col justify-between"
                            style={{
                              backgroundColor: s.hex,
                              color: getTextColorForBg(s.hex),
                            }}
                          >
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => toggleCompareShade(s.id)}
                                className="p-1 rounded-full bg-black/15 hover:bg-black/25 text-current cursor-pointer"
                                aria-label={`Remove ${s.name} from comparison`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div>
                              <p className="text-xs font-mono opacity-85">{s.code}</p>
                              <p className="font-display text-lg leading-tight mt-0.5">{s.name}</p>
                            </div>
                          </div>
                        ) : null,
                      )}
                    </div>

                    <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${shades.length}, minmax(160px, 1fr))` }}>
                      {shades.map((s) =>
                        s ? (
                          <div key={`meta-${s.id}`} className="space-y-2 text-xs">
                            <div className="flex justify-between border-b border-[#EFEBF5] pb-1.5">
                              <span className="text-[#5E556F]">HEX</span>
                              <span className="font-mono font-medium text-[#181129]">{s.hex}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#EFEBF5] pb-1.5">
                              <span className="text-[#5E556F]">RGB</span>
                              <span className="font-mono tabular-nums text-[#181129]">
                                {formatRgb(s.hex)}
                              </span>
                            </div>
                            <div className="flex justify-between border-b border-[#EFEBF5] pb-1.5">
                              <span className="text-[#5E556F]">Family</span>
                              <span className="font-medium text-[#181129] text-right">{s.familyName}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#EFEBF5] pb-1.5">
                              <span className="text-[#5E556F]">Tone</span>
                              <span className="font-medium text-[#181129]">{s.tone}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#EFEBF5] pb-1.5">
                              <span className="text-[#5E556F]">Undertone</span>
                              <span className="font-medium text-[#181129] text-right">{s.undertone}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setCompareModalOpen(false);
                                navigate(`/colours?tab=visualizer&shade=${s.code}`);
                              }}
                              className="w-full mt-2 py-2 rounded-md border border-[#1A1046] text-[#1A1046] hover:bg-[#1A1046] hover:text-white font-semibold transition-colors cursor-pointer"
                            >
                              Preview in Room
                            </button>
                          </div>
                        ) : null,
                      )}
                    </div>
                  </div>
                )
              ) : products.length === 0 ? (
                <div className="py-14 text-center">
                  <p className="font-display text-lg text-[#1A1046]">No products selected yet</p>
                  <p className="text-sm text-[#5E556F] mt-1">
                    Add up to three products from the catalogue to compare features, finishes, and pack sizes.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCompareModalOpen(false);
                      navigate('/products');
                    }}
                    className="mt-5 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-sm font-semibold cursor-pointer"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse min-w-[600px]">
                    <thead>
                      <tr>
                        <th className="text-left text-xs font-semibold text-[#5E556F] w-36 pb-4 align-bottom">
                          Attribute
                        </th>
                        {products.map((p) =>
                          p ? (
                            <th key={p.id} className="text-left px-3 pb-4 align-top">
                              <div className="relative">
                                <button
                                  type="button"
                                  onClick={() => toggleCompareProduct(p.id)}
                                  className="absolute top-2 right-2 z-10 p-1 rounded-full bg-white/90 text-[#3D3350] hover:text-[#D6007B] cursor-pointer"
                                  aria-label={`Remove ${p.name}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                                <ProductVisual product={p} compact className="aspect-[4/3] rounded-md mb-3" />
                                <p className="text-xs font-normal text-[#5E556F]">{p.categoryName}</p>
                                <p className="font-display text-base text-[#1A1046]">{p.name}</p>
                              </div>
                            </th>
                          ) : null,
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFEBF5]">
                      <tr>
                        <td className="py-3 text-xs text-[#5E556F] font-medium">Finish</td>
                        {products.map((p) => (
                          <td key={`fin-${p?.id}`} className="py-3 px-3 font-medium text-[#181129]">
                            {p?.finish}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3 text-xs text-[#5E556F] font-medium">Pack Sizes</td>
                        {products.map((p) => (
                          <td key={`pk-${p?.id}`} className="py-3 px-3 text-[#181129] tabular-nums">
                            {p?.packSizes.join(' · ')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3 text-xs text-[#5E556F] font-medium align-top">Applications</td>
                        {products.map((p) => (
                          <td key={`app-${p?.id}`} className="py-3 px-3 text-xs text-[#4B425C] align-top">
                            {p?.applications.join(', ')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-3 text-xs text-[#5E556F] font-medium align-top">Key Highlights</td>
                        {products.map((p) => (
                          <td key={`feat-${p?.id}`} className="py-3 px-3 text-xs text-[#4B425C] align-top">
                            <ul className="space-y-1">
                              {p?.features.slice(0, 3).map((f) => (
                                <li key={f}>• {f}</li>
                              ))}
                            </ul>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-4" />
                        {products.map((p) =>
                          p ? (
                            <td key={`act-${p.id}`} className="py-4 px-3">
                              <button
                                type="button"
                                onClick={() => {
                                  setCompareModalOpen(false);
                                  openEnquiryWith({
                                    productInterest: p.categoryName,
                                    message: `Enquiry about ${p.name}`,
                                  });
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1046] hover:text-[#D6007B] cursor-pointer"
                              >
                                Enquire Now <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          ) : null,
                        )}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
