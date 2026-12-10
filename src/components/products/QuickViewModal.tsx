import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { UI_COPY } from '../../data/i18n';
import { formatQAR } from '../../utils/currency';
import { SafeImage } from '../common/SafeImage';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    setIsCartOpen,
    toggleWishlist,
    isInWishlist,
    language,
  } = useStore();

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const copy = UI_COPY[language];

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0]?.id ?? '');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeVariant =
    quickViewProduct.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct.variants[0];

  const saved = isInWishlist(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-[#25211E]/50 backdrop-blur-[2px]"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-3xl bg-[#FAF8F4] shadow-2xl border border-[#D8C3A0]/60 grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-3 end-3 z-20 p-2 bg-white/90 text-[#25211E] hover:text-[#B89A65] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="bg-[#F0EBE2] aspect-[4/3] md:aspect-auto md:h-full">
            <SafeImage
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#77716A]">
                {quickViewProduct.categoryLabel}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#25211E]">
                {quickViewProduct.name}
              </h2>
              <p className="text-lg font-medium tabular-nums text-[#B89A65]">
                {formatQAR(activeVariant ? activeVariant.priceQAR : quickViewProduct.priceQAR, language)}
              </p>
              <p className="text-sm text-[#77716A] leading-relaxed">
                {quickViewProduct.shortDescription}
              </p>
            </div>

            {quickViewProduct.variants.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs tracking-[0.12em] uppercase text-[#77716A] block">
                  Select Specification
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-3 py-2 text-xs border transition-colors ${
                        activeVariant?.id === variant.id
                          ? 'border-[#25211E] bg-[#25211E] text-white'
                          : 'border-[#D8C3A0] bg-white text-[#25211E] hover:border-[#B89A65]'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, activeVariant?.id, 1);
                    setQuickViewProduct(null);
                    setIsCartOpen(true);
                  }}
                  className="flex-1 py-3.5 px-5 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 hover:bg-[#a68854] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{copy.addToBag}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className="p-3.5 border border-[#D8C3A0] bg-white hover:border-[#25211E] transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      saved ? 'fill-[#B89A65] text-[#B89A65]' : 'text-[#25211E]'
                    }`}
                  />
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="block text-center text-xs tracking-[0.14em] uppercase text-[#25211E] hover:text-[#B89A65] underline underline-offset-4 py-1"
              >
                {copy.viewDetails}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
