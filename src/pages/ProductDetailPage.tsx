import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ShoppingBag,
  FileText,
  Scale,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { COLOUR_SHADES } from '../data/colours';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const {
    navigate,
    addToCart,
    openEnquiryWith,
    compareProductIds,
    toggleCompareProduct,
    showToast,
  } = useStore();

  const product = getProductBySlug(slug);
  const [selectedPack, setSelectedPack] = useState<string>(
    product?.packSizes[1] || product?.packSizes[0] || '4 L',
  );
  const [selectedShadeCode, setSelectedShadeCode] = useState<string>('');

  useEffect(() => {
    setSelectedPack(product?.packSizes[1] || product?.packSizes[0] || '4 L');
    setSelectedShadeCode('');
  }, [slug, product]);

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl text-[#1A1046]">Product not found</h1>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="mt-6 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-sm font-semibold cursor-pointer"
        >
          Browse All Products
        </button>
      </div>
    );
  }

  const isComparing = compareProductIds.includes(product.id);
  const related = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id,
  ).slice(0, 3);
  const popularShades = COLOUR_SHADES.filter((s) => s.isPopular).slice(0, 8);
  const chosenShade = selectedShadeCode
    ? COLOUR_SHADES.find((s) => s.code === selectedShadeCode)
    : undefined;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => navigate(`/products?category=${product.categoryId}`)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E556F] hover:text-[#1A1046] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {product.categoryName}
      </button>

      {/* Contiguous PDP Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Sticky Product Visual */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <ProductVisual
            product={product}
            className="aspect-[4/3] rounded-xl border border-[#E6E0EC] shadow-sm"
          />
          <p className="text-xs text-[#7A708B] mt-3">
            Studio mockup placeholder featuring OVIRA visual direction. Final pack artwork to be updated with production photography.
          </p>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#8A2A92]">
              {product.categoryName} · {product.finish}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#1A1046] mt-1.5 leading-tight">
              {product.name}
            </h1>
            <p className="text-[15px] text-[#4B425C] mt-3 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Pack Size Selector */}
          <div className="pt-4 border-t border-[#EFEBF5]">
            <p className="text-xs font-semibold text-[#3D3350] mb-2.5">
              Select Pack Size (Placeholder Options)
            </p>
            <div className="flex flex-wrap gap-2">
              {product.packSizes.map((size) => {
                const active = selectedPack === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedPack(size)}
                    className={`px-4 py-2 rounded-md border text-xs font-mono font-medium transition-colors tabular-nums cursor-pointer ${
                      active
                        ? 'border-[#1A1046] bg-[#1A1046] text-white'
                        : 'border-[#D8CFE3] bg-white text-[#181129] hover:border-[#8A2A92]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Shade Pairing */}
          {(product.categoryId === 'interior-paints' ||
            product.categoryId === 'exterior-paints' ||
            product.categoryId === 'enamels') && (
            <div className="pt-4 border-t border-[#EFEBF5]">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-semibold text-[#3D3350]">
                  Attach Preferred Shade (Optional)
                </p>
                {chosenShade && (
                  <button
                    type="button"
                    onClick={() => setSelectedShadeCode('')}
                    className="text-xs text-[#8A2A92] hover:text-[#D6007B] cursor-pointer"
                  >
                    Clear shade
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {popularShades.map((s) => {
                  const active = s.code === selectedShadeCode;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedShadeCode(s.code)}
                      className={`w-9 h-9 rounded-md border transition-transform cursor-pointer ${
                        active
                          ? 'ring-2 ring-[#D6007B] ring-offset-2 scale-105 border-black/20'
                          : 'border-black/10 hover:scale-105'
                      }`}
                      style={{ backgroundColor: s.hex }}
                      title={`${s.name} (${s.code})`}
                      aria-label={`Select shade ${s.name}`}
                    />
                  );
                })}
              </div>
              {chosenShade && (
                <p className="text-xs text-[#5E556F] mt-2 font-mono">
                  Selected: {chosenShade.name} ({chosenShade.code} · {chosenShade.hex})
                </p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    productId: product.id,
                    productSlug: product.slug,
                    productName: product.name,
                    categoryName: product.categoryName,
                    packSize: selectedPack,
                    shadeCode: chosenShade?.code,
                    shadeName: chosenShade?.name,
                    shadeHex: chosenShade?.hex,
                  })
                }
                className="flex-1 py-3 px-5 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Enquiry Shortlist
              </button>

              <button
                type="button"
                onClick={() =>
                  openEnquiryWith({
                    productInterest: product.categoryName,
                    shadeReference: chosenShade
                      ? `${chosenShade.code} — ${chosenShade.name}`
                      : undefined,
                    message: `Quote request for ${product.name} (${selectedPack} pack).`,
                  })
                }
                className="py-3 px-5 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                Enquire Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => toggleCompareProduct(product.id)}
                className={`px-4 py-2 rounded-md border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isComparing
                    ? 'border-[#1A1046] bg-[#F3EFF7] text-[#1A1046]'
                    : 'border-[#D8CFE3] text-[#4B425C] hover:border-[#1A1046]'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                {isComparing ? 'Added to Compare' : 'Compare Product'}
              </button>

              <button
                type="button"
                onClick={() =>
                  showToast(
                    'Official product brochure will be downloadable once supplied by OVIRA PAINTS.',
                  )
                }
                className="px-4 py-2 rounded-md border border-[#D8CFE3] text-xs font-semibold text-[#5E556F] hover:text-[#1A1046] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Brochure (Coming Soon)
              </button>
            </div>
          </div>

          {/* Features & Applications */}
          <div className="pt-6 border-t border-[#E6E0EC] grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm font-semibold text-[#1A1046] mb-3">Key Features</h2>
              <ul className="space-y-2 text-sm text-[#4B425C]">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D6007B] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#1A1046] mb-3">Applications</h2>
              <ul className="space-y-2 text-sm text-[#4B425C]">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2">
                    <span className="text-[#8A2A92] font-bold" aria-hidden="true">·</span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Information (Honest Placeholders) */}
          <div className="pt-6 border-t border-[#E6E0EC]">
            <h2 className="text-sm font-semibold text-[#1A1046] mb-3">
              Technical Information (Placeholder)
            </h2>
            <dl className="divide-y divide-[#EFEBF5] border-y border-[#EFEBF5] text-sm">
              {product.technicalInfo.map((row) => (
                <div key={row.label} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5E556F]">{row.label}</dt>
                  <dd className="text-[#181129] font-medium text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[#E6E0EC]">
          <h2 className="font-display text-2xl sm:text-3xl text-[#1A1046] mb-8">
            More in {product.categoryName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
