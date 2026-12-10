import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/catalog';
import { UI_COPY } from '../../data/i18n';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../products/ProductCard';

export const BestSellersSection: React.FC = () => {
  const { language } = useStore();
  const copy = UI_COPY[language];
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#D8C3A0]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
              Best Sellers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
              {copy.bestSellersTitle}
            </h2>
            <p className="text-sm text-[#77716A] leading-relaxed">
              {copy.bestSellersSubtitle}
            </p>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#25211E] hover:text-[#B89A65] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore All Pieces</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
