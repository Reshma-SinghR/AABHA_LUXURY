import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { UI_COPY } from '../../data/i18n';
import { formatQAR } from '../../utils/currency';
import { SafeImage } from '../common/SafeImage';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    setIsCartOpen,
    language,
  } = useStore();

  const copy = UI_COPY[language];
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-[#25211E]/40 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={copy.wishlist}
            initial={{ x: language === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: language === 'ar' ? '-100%' : '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF8F4] h-full flex flex-col shadow-2xl border-s border-[#D8C3A0]/40"
          >
            <div className="px-6 py-5 bg-white border-b border-[#D8C3A0]/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#B89A65]" />
                <h2 className="font-serif text-xl tracking-wide text-[#25211E]">
                  {copy.wishlist}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="p-2 text-[#77716A] hover:text-[#25211E] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-5">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#F0EBE2] text-[#B89A65]">
                    <Heart className="w-6 h-6 stroke-[1.4]" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-serif text-xl text-[#25211E]">{copy.emptyWishlist}</p>
                    <p className="text-sm text-[#77716A] max-w-xs">
                      Tap the heart icon on any creation to keep it close for future comparison.
                    </p>
                  </div>
                  <Link
                    to="/collections"
                    onClick={() => setIsWishlistOpen(false)}
                    className="px-6 py-3 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase hover:bg-[#a68854] transition-colors"
                  >
                    {copy.exploreCollection}
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  {savedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-4 pb-5 border-b border-[#D8C3A0]/40"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="w-20 h-24 bg-[#F0EBE2] shrink-0 overflow-hidden"
                      >
                        <SafeImage
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={() => setIsWishlistOpen(false)}
                              className="font-serif text-base text-[#25211E] hover:text-[#B89A65] transition-colors"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              aria-label={`Remove ${product.name} from wishlist`}
                              className="text-[#77716A] hover:text-[#25211E] p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-xs text-[#77716A] mt-0.5">
                            {product.categoryLabel} ·{' '}
                            <span className="tabular-nums text-[#25211E]">
                              {formatQAR(product.priceQAR, language)}
                            </span>
                          </p>
                        </div>

                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product.id, product.variants[0]?.id, 1);
                              setIsWishlistOpen(false);
                              setIsCartOpen(true);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] uppercase text-[#25211E] hover:text-[#B89A65] transition-colors"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Move to Bag</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
