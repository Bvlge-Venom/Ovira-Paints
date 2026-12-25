import React, { useMemo, useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS, ProductCategoryId } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductsPage: React.FC = () => {
  const { currentQuery } = useStore();
  const initialCat = (currentQuery.get('category') as 'all' | ProductCategoryId) || 'all';

  const [category, setCategory] = useState<'all' | ProductCategoryId>(initialCat);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const qCat = currentQuery.get('category') as ProductCategoryId | null;
    if (qCat) setCategory(qCat);
  }, [currentQuery]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (category !== 'all') {
      list = list.filter((p) => p.categoryId === category);
    }
    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.finish.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      );
    }
    return list;
  }, [category, searchTerm]);

  const activeCategory =
    category !== 'all' ? PRODUCT_CATEGORIES.find((c) => c.id === category) : undefined;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E6E0EC]">
        <p className="text-xs font-semibold text-[#8A2A92] mb-2">Product Catalogue</p>
        <h1 className="font-display text-3xl sm:text-5xl text-[#1A1046] leading-tight">
          {activeCategory ? activeCategory.name : 'Paint & Coating Solutions'}
        </h1>
        <p className="text-sm sm:text-base text-[#5E556F] mt-2.5 max-w-2xl leading-relaxed">
          {activeCategory
            ? activeCategory.description
            : 'Explore our structured product range spanning interior emulsions, exterior protection, waterproofing, enamels, primers, putty, and wood finishes.'}
        </p>
        <p className="text-xs text-[#7A708B] mt-3">
          Placeholder catalogue names and pack sizes — official technical data sheets, pricing, and certifications will be updated once supplied.
        </p>
      </div>

      {/* Category & Search Toolbar */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              category === 'all'
                ? 'border-[#1A1046] bg-[#1A1046] text-white'
                : 'border-[#E6E0EC] bg-white text-[#4B425C] hover:border-[#8A2A92]'
            }`}
          >
            All Categories ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1A1046] bg-[#1A1046] text-white'
                    : 'border-[#E6E0EC] bg-white text-[#4B425C] hover:border-[#8A2A92]'
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#8E849C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter products..."
            className="w-full pl-10 pr-4 py-2 rounded-md border border-[#D8CFE3] text-sm text-[#181129] placeholder:text-[#8E849C] focus:border-[#8A2A92] focus:outline-none"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-[#FAF8FC] rounded-xl border border-[#EAE4EF]">
          <p className="font-display text-2xl text-[#1A1046]">No matching products</p>
          <p className="text-sm text-[#5E556F] mt-1.5">
            Try clearing your search or selecting another product category.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchTerm('');
            }}
            className="mt-5 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-xs font-semibold cursor-pointer"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
