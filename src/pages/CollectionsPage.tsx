import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'motion/react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CollectionSlug } from '../types/jewellery';
import { ProductCard } from '../components/products/ProductCard';

type PriceRange = 'all' | 'under-4500' | '4500-12000' | 'above-12000';
type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export const CollectionsPage: React.FC<{ pageTitle?: string }> = ({
  pageTitle = 'Fine Jewellery & Collections',
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { language } = useStore();

  const initialCategory = (searchParams.get('category') as CollectionSlug | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<CollectionSlug | 'all'>(
    initialCategory
  );
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  useEffect(() => {
    const paramCat = (searchParams.get('category') as CollectionSlug | 'all') || 'all';
    const paramQ = searchParams.get('q') || '';
    setSelectedCategory(paramCat);
    setSearchQuery(paramQ);
  }, [searchParams]);

  const activeCollectionMeta = COLLECTIONS.find((c) => c.slug === selectedCategory);

  useDocumentTitle(
    activeCollectionMeta
      ? `${activeCollectionMeta.title} | AABHA by Gayathri`
      : `${pageTitle} | AABHA by Gayathri`,
    'Explore AABHA by Gayathri gold, diamond, bridal, everyday, traditional, and contemporary fine jewellery in Qatar.'
  );

  const handleCategoryChange = (slug: CollectionSlug | 'all') => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceRange('all');
    setSortBy('featured');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.collection !== selectedCategory) {
        return false;
      }
      if (priceRange === 'under-4500' && product.priceQAR >= 4500) {
        return false;
      }
      if (
        priceRange === '4500-12000' &&
        (product.priceQAR < 4500 || product.priceQAR > 12000)
      ) {
        return false;
      }
      if (priceRange === 'above-12000' && product.priceQAR <= 12000) {
        return false;
      }
      if (query) {
        const hay = `${product.name} ${product.nameAr} ${product.categoryLabel} ${product.shortDescription}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceQAR - b.priceQAR);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceQAR - a.priceQAR);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else {
      sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }
    return sorted;
  }, [selectedCategory, priceRange, sortBy, searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-[#FAF8F4] min-h-[75vh]"
    >
      {/* Editorial Header */}
      <section className="bg-[#F0EBE2]/70 border-b border-[#D8C3A0]/40 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl space-y-3">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
            AABHA Catalogue · Prices in QAR
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#25211E]">
            {activeCollectionMeta
              ? language === 'ar'
                ? activeCollectionMeta.titleAr
                : activeCollectionMeta.title
              : pageTitle}
          </h1>
          <p className="text-sm text-[#77716A] leading-relaxed">
            {activeCollectionMeta
              ? activeCollectionMeta.description
              : 'Curated fine gold, diamond, and heirloom bridal creations designed for effortless elegance.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter by collection"
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-[#D8C3A0]/40"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-2 text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors border ${
              selectedCategory === 'all'
                ? 'bg-[#25211E] text-white border-[#25211E]'
                : 'bg-white text-[#77716A] border-[#D8C3A0]/50 hover:text-[#25211E]'
            }`}
          >
            All Jewellery
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === col.slug}
              onClick={() => handleCategoryChange(col.slug)}
              className={`px-4 py-2 text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors border ${
                selectedCategory === col.slug
                  ? 'bg-[#25211E] text-white border-[#25211E]'
                  : 'bg-white text-[#77716A] border-[#D8C3A0]/50 hover:text-[#25211E]'
              }`}
            >
              {language === 'ar' ? col.titleAr : col.title}
            </button>
          ))}
        </div>

        {/* Search, Price Filter & Sort Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#77716A] absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Filter jewellery by keyword"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by piece name or style..."
              className="w-full bg-white border border-[#D8C3A0]/60 ps-10 pe-9 py-2.5 text-sm text-[#25211E] placeholder:text-[#77716A]/70 focus:outline-none focus:border-[#B89A65]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[#77716A] hover:text-[#25211E] p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#77716A]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B89A65]" />
              <label htmlFor="price-filter" className="whitespace-nowrap">
                Price:
              </label>
              <select
                id="price-filter"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                className="bg-white border border-[#D8C3A0]/60 px-3 py-2 text-xs text-[#25211E] focus:outline-none focus:border-[#B89A65]"
              >
                <option value="all">All Prices</option>
                <option value="under-4500">Under QAR 4,500</option>
                <option value="4500-12000">QAR 4,500 – QAR 12,000</option>
                <option value="above-12000">Above QAR 12,000</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#77716A]">
              <label htmlFor="sort-order" className="whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#D8C3A0]/60 px-3 py-2 text-xs text-[#25211E] focus:outline-none focus:border-[#B89A65]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Creations</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <span className="text-xs text-[#77716A] tabular-nums ms-1">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-white border border-[#D8C3A0]/40 space-y-4">
            <h2 className="font-serif text-2xl text-[#25211E]">No Matching Jewellery Found</h2>
            <p className="text-sm text-[#77716A] max-w-md mx-auto">
              Adjust your collection filter, price range, or search phrase to explore more AABHA
              pieces.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase hover:bg-[#a68854] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
