import React from 'react';
import { Scale, ArrowRight } from 'lucide-react';
import { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, openEnquiryWith, compareProductIds, toggleCompareProduct } = useStore();
  const isComparing = compareProductIds.includes(product.id);

  return (
    <article className="group flex flex-col bg-white rounded-lg overflow-hidden border border-[#E8E2EE] hover:border-[#C9BBD6] hover:shadow-lg hover:shadow-[#1A1046]/6 hover:-translate-y-0.5 transition-all duration-200 h-full">
      <div className="relative">
        <button
          type="button"
          onClick={() => navigate(`/products/${product.slug}`)}
          className="block w-full text-left cursor-pointer"
          aria-label={`View details for ${product.name}`}
        >
          <ProductVisual product={product} className="aspect-[4/3]" />
        </button>

        <button
          type="button"
          onClick={() => toggleCompareProduct(product.id)}
          className={`absolute top-3 right-3 px-2.5 py-1.5 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer backdrop-blur-sm ${
            isComparing
              ? 'bg-[#1A1046] text-white'
              : 'bg-white/90 text-[#1A1046] hover:bg-white'
          }`}
          title={isComparing ? 'Remove from compare' : 'Compare product'}
        >
          <Scale className="w-3 h-3" />
          {isComparing ? 'Comparing' : 'Compare'}
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        {/* Clean unboxed metadata */}
        <p className="text-[12px] font-medium text-[#8A2A92]">
          {product.categoryName} · {product.finish}
        </p>

        <button
          type="button"
          onClick={() => navigate(`/products/${product.slug}`)}
          className="text-left mt-1.5 cursor-pointer"
        >
          <h3 className="font-display text-xl text-[#1A1046] group-hover:text-[#D6007B] transition-colors leading-snug">
            {product.name}
          </h3>
        </button>

        <p className="text-sm text-[#5E556F] mt-2 leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <ul className="mt-4 space-y-1.5 text-xs text-[#4B425C]">
          {product.features.slice(0, 2).map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <span className="text-[#D6007B] font-bold leading-4" aria-hidden="true">·</span>
              <span className="line-clamp-1">{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 border-t border-[#EFEBF5] space-y-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#5E556F]">Packs (Placeholder)</span>
            <span className="font-mono font-medium text-[#181129] tabular-nums">
              {product.packSizes.join(' / ')}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(`/products/${product.slug}`)}
              className="flex-1 py-2.5 px-3 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                openEnquiryWith({
                  productInterest: product.categoryName,
                  message: `I would like to enquire about ${product.name} (${product.finish}).`,
                })
              }
              className="py-2.5 px-3.5 rounded-md border border-[#1A1046]/25 hover:border-[#D6007B] hover:text-[#D6007B] text-[#1A1046] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
