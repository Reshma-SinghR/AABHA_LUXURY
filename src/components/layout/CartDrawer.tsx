import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { UI_COPY } from '../../data/i18n';
import { buildWhatsAppUrl, SITE_CONFIG } from '../../data/siteConfig';
import { formatQAR } from '../../utils/currency';
import { SafeImage } from '../common/SafeImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotalQAR,
    language,
    showToast,
  } = useStore();
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const copy = UI_COPY[language];

  const detailedItems = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      return {
        ...item,
        product,
        variant,
        unitPrice: variant ? variant.priceQAR : product.priceQAR,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const handleConciergeInquiry = () => {
    setInquirySubmitted(true);
    showToast('Your selection summary is ready for boutique concierge review.', 'success');
  };

  const whatsAppSummary = detailedItems
    .map(
      (i) =>
        `• ${i.product.name} (${i.variant?.name ?? 'Standard'}) x${i.quantity} — ${formatQAR(
          i.unitPrice * i.quantity
        )}`
    )
    .join('\n');

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#25211E]/40 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={copy.shoppingBag}
            initial={{ x: language === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: language === 'ar' ? '-100%' : '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF8F4] h-full flex flex-col shadow-2xl border-s border-[#D8C3A0]/40"
          >
            <div className="px-6 py-5 bg-white border-b border-[#D8C3A0]/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#B89A65]" />
                <h2 className="font-serif text-xl tracking-wide text-[#25211E]">
                  {copy.shoppingBag}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setInquirySubmitted(false);
                }}
                aria-label="Close shopping bag"
                className="p-2 text-[#77716A] hover:text-[#25211E] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {detailedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-5">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#F0EBE2] text-[#B89A65]">
                    <ShoppingBag className="w-6 h-6 stroke-[1.4]" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-serif text-xl text-[#25211E]">{copy.emptyBag}</p>
                    <p className="text-sm text-[#77716A] max-w-xs">
                      Explore our gold, diamond, and bridal creations crafted for timeless wear.
                    </p>
                  </div>
                  <Link
                    to="/collections"
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-3 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase hover:bg-[#a68854] transition-colors"
                  >
                    {copy.exploreCollection}
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {detailedItems.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex gap-4 pb-6 border-b border-[#D8C3A0]/40"
                    >
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="w-20 h-24 bg-[#F0EBE2] shrink-0 overflow-hidden"
                      >
                        <SafeImage
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-serif text-base text-[#25211E] hover:text-[#B89A65] transition-colors leading-snug"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.variantId)}
                              aria-label={`Remove ${item.product.name}`}
                              className="text-[#77716A] hover:text-[#25211E] p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {item.variant && (
                            <p className="text-xs text-[#77716A] mt-0.5">{item.variant.name}</p>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#D8C3A0]/70 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.variantId, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#77716A] hover:text-[#25211E]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs tabular-nums text-[#25211E]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.variantId, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#77716A] hover:text-[#25211E]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="text-sm font-medium tabular-nums text-[#25211E]">
                            {formatQAR(item.unitPrice * item.quantity, language)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {detailedItems.length > 0 && (
              <div className="p-6 bg-white border-t border-[#D8C3A0]/50 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#77716A]">{copy.subtotal}</span>
                  <span className="font-serif text-xl tabular-nums text-[#25211E]">
                    {formatQAR(cartSubtotalQAR, language)}
                  </span>
                </div>

                <p className="text-[11px] leading-relaxed text-[#77716A]">
                  {SITE_CONFIG.policies.paymentNotice}
                </p>

                {inquirySubmitted ? (
                  <div className="p-4 bg-[#F0EBE2] border border-[#B89A65]/40 space-y-3">
                    <p className="text-xs text-[#25211E] leading-relaxed">
                      Your selection summary is prepared. Connect directly with our Doha concierge
                      via WhatsApp or clear your bag to begin anew.
                    </p>
                    <div className="flex flex-col gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello AABHA by Gayathri,\nI would like to inquire about my selected pieces:\n${whatsAppSummary}\nSubtotal: ${formatQAR(
                            cartSubtotalQAR
                          )}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 bg-[#25211E] text-white text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 hover:bg-[#3a342f] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Selection via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          clearCart();
                          setInquirySubmitted(false);
                        }}
                        className="text-xs text-[#77716A] hover:text-[#25211E] underline py-1"
                      >
                        Clear Selection
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleConciergeInquiry}
                      className="w-full py-3.5 px-6 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase hover:bg-[#a68854] transition-colors"
                    >
                      Prepare Boutique Order Inquiry
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello AABHA by Gayathri,\nI would like to inquire about:\n${whatsAppSummary}\nEstimated Total: ${formatQAR(
                          cartSubtotalQAR
                        )}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-6 border border-[#25211E]/20 text-[#25211E] text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 hover:border-[#25211E] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Inquire via WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
