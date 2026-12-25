import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { Product } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductVisualProps {
  product: Product;
  className?: string;
  compact?: boolean;
}

/**
 * Presents our studio-photographed Ovira paint bucket mockup with a clean,
 * understated category-keyed colour strip and minimal label stamp aligned
 * naturally over the blank front label area of the studio tin photograph.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = '',
  compact = false,
}) => {
  return (
    <div
      className={`relative overflow-hidden bg-[#F5F2F0] ${className}`}
    >
      <SafeImage
        src={BRAND_CONFIG.media.productPaintTin}
        alt={`${product.name} — OVIRA PAINTS studio mockup`}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      {/* Subtle category tint band at bottom edge to distinguish ranges cleanly */}
      <div
        className="absolute inset-x-0 bottom-0 h-1"
        style={{ backgroundColor: product.accentHex }}
        aria-hidden="true"
      />
      {/* Minimal clean studio label aligned to the tin's front plate */}
      {!compact && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="flex flex-col items-center justify-center text-center px-2 py-1"
            style={{
              width: '26%',
              marginTop: '-3.5%',
              marginLeft: '0.5%',
            }}
          >
            <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.18em] text-[#1A1046] leading-tight">
              OVIRA
            </span>
            <span
              className="mt-1 h-[2px] w-6 rounded-full"
              style={{ backgroundColor: product.accentHex }}
            />
            <span className="mt-1 text-[7px] font-medium text-[#5E556F] leading-tight line-clamp-2">
              {product.finish}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
