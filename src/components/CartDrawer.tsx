import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    updateCartQty,
    removeCartItem,
    clearCart,
    openEnquiryWith,
    navigate,
  } = useStore();

  if (!cartOpen) return null;

  const handleProceedEnquiry = () => {
    const productList = cartItems
      .map(
        (i) =>
          `${i.productName} (${i.packSize}${i.shadeCode ? `, Shade ${i.shadeCode} - ${i.shadeName}` : ''}) × ${i.quantity}`,
      )
      .join('\n');
    setCartOpen(false);
    openEnquiryWith({
      productInterest: cartItems[0]?.categoryName || 'Multiple Products',
      shadeReference: cartItems
        .filter((i) => i.shadeCode)
        .map((i) => `${i.shadeCode} (${i.shadeName})`)
        .join(', '),
      message: `Enquiry for shortlisted items:\n${productList}`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120A33]/50 backdrop-blur-[2px] flex justify-end"
      onClick={() => setCartOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Shortlist"
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6E0EC] flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl text-[#1A1046]">Enquiry Shortlist</h2>
            <p className="text-xs text-[#5E556F] mt-0.5">
              Pricing &amp; availability confirmed via dealer quote
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-full hover:bg-[#F3EFF7] text-[#3D3350] cursor-pointer"
            aria-label="Close enquiry shortlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#F3EFF7] flex items-center justify-center text-[#8A2A92] mb-4">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <p className="font-display text-lg text-[#1A1046]">Your shortlist is empty</p>
              <p className="text-sm text-[#5E556F] mt-1.5 max-w-xs">
                Add paints, primers, or preferred pack sizes from the catalogue to request a consolidated quote.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/products');
                }}
                className="mt-6 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-sm font-semibold hover:bg-[#311A66] transition-colors cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFEBF5]">
              {cartItems.map((item, idx) => (
                <li key={`${item.productId}-${item.packSize}-${item.shadeCode || ''}`} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-[#5E556F]">{item.categoryName}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setCartOpen(false);
                          navigate(`/products/${item.productSlug}`);
                        }}
                        className="text-sm font-semibold text-[#181129] hover:text-[#D6007B] text-left cursor-pointer"
                      >
                        {item.productName}
                      </button>
                      <p className="text-xs text-[#5E556F] mt-1 tabular-nums">
                        Pack size: <span className="font-medium text-[#181129]">{item.packSize}</span>
                      </p>
                      {item.shadeCode && (
                        <div className="mt-1.5 flex items-center gap-2 text-xs text-[#5E556F]">
                          <span
                            className="w-4 h-4 rounded-sm border border-black/15 shrink-0"
                            style={{ backgroundColor: item.shadeHex || '#EFEBF5' }}
                          />
                          <span className="font-mono">{item.shadeCode}</span>
                          <span>· {item.shadeName}</span>
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem(idx)}
                      className="p-1.5 text-[#8E849C] hover:text-[#C21873] cursor-pointer"
                      aria-label={`Remove ${item.productName}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="inline-flex items-center border border-[#E6E0EC] rounded-md">
                      <button
                        type="button"
                        onClick={() => updateCartQty(idx, -1)}
                        className="px-2.5 py-1.5 text-[#3D3350] hover:bg-[#FAF8FC] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold tabular-nums text-[#181129]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(idx, 1)}
                        className="px-2.5 py-1.5 text-[#3D3350] hover:bg-[#FAF8FC] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E6E0EC] bg-[#FAF8FC] space-y-3">
            <p className="text-xs text-[#5E556F] leading-relaxed">
              This is a quote shortlist — no online payment is collected. Official product pricing and delivery details are provided by an OVIRA dealer.
            </p>
            <button
              type="button"
              onClick={handleProceedEnquiry}
              className="w-full py-3 px-4 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Request Quote for Shortlist
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="w-full py-1.5 text-xs font-medium text-[#5E556F] hover:text-[#D6007B] cursor-pointer"
            >
              Clear Shortlist
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
