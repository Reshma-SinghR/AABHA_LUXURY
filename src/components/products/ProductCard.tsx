import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { UI_COPY } from '../../data/i18n';
import { Product } from '../../types/jewellery';
import { formatQAR } from '../../utils/currency';
import { SafeImage } from '../common/SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isInWishlist, toggleWishlist, setQuickViewProduct, language } = useStore();
  const saved = isInWishlist(product.id);
  const copy = UI_COPY[language];

  return (
    <article className="group flex flex-col bg-white border border-[#D8C3A0]/35 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-18px_rgba(37,33,30,0.16)]">
      {/* Uniform 4:3 Studio Frame */}
      <div className="relative aspect-[4/3] bg-[#F0EBE2] overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 end-3 w-9 h-9 flex items-center justify-center bg-white/90 backdrop-blur-sm text-[#25211E] hover:text-[#B89A65] transition-colors shadow-xs"
        >
          <Heart
            className={`w-4 h-4 stroke-[1.6] ${
              saved ? 'fill-[#B89A65] text-[#B89A65]' : 'text-[#25211E]'
            }`}
          />
        </button>

        {/* Subtle Quick View Overlay CTA */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="w-full py-2.5 bg-white/95 backdrop-blur-sm text-[#25211E] text-[11px] tracking-[0.14em] uppercase flex items-center justify-center gap-1.5 hover:bg-[#25211E] hover:text-white transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{copy.quickView}</span>
          </button>
        </div>
      </div>

      {/* Consistent Card Metadata */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] tracking-[0.14em] uppercase text-[#77716A]">
            {language === 'ar' ? product.categoryLabelAr : product.categoryLabel}
            {product.isNewArrival ? ' · New' : ''}
          </p>
          <h3 className="font-serif text-lg sm:text-xl text-[#25211E] leading-snug">
            <Link
              to={`/product/${product.slug}`}
              className="hover:text-[#B89A65] transition-colors"
            >
              {language === 'ar' ? product.nameAr : product.name}
            </Link>
          </h3>
        </div>

        <div className="pt-2 border-t border-[#F0EBE2] flex items-center justify-between gap-2">
          <span className="text-sm font-medium tabular-nums text-[#25211E]">
            {formatQAR(product.priceQAR, language)}
          </span>
          <Link
            to={`/product/${product.slug}`}
            className="text-xs tracking-[0.1em] uppercase text-[#B89A65] hover:text-[#25211E] transition-colors whitespace-nowrap"
          >
            {copy.viewDetails}
          </Link>
        </div>
      </div>
    </article>
  );
};
