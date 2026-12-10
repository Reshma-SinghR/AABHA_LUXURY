import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatQAR } from '../utils/currency';
import { SafeImage } from '../components/common/SafeImage';
import { ProductCard } from '../components/products/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, setIsCartOpen, toggleWishlist, isInWishlist, language } = useStore();
  const copy = UI_COPY[language];

  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug), [slug]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useDocumentTitle(
    product ? `${product.name} | AABHA by Gayathri` : 'Creation Not Found | AABHA by Gayathri',
    product?.shortDescription
  );

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-28 text-center space-y-5">
        <h1 className="font-serif text-4xl text-[#25211E]">Creation Not Found</h1>
        <p className="text-sm text-[#77716A]">
          The piece you are looking for may have moved to another collection.
        </p>
        <Link
          to="/collections"
          className="inline-block px-7 py-3.5 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const displayPrice = activeVariant ? activeVariant.priceQAR : product.priceQAR;
  const saved = isInWishlist(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.collection === product.collection
  )
    .concat(PRODUCTS.filter((p) => p.id !== product.id && p.collection !== product.collection))
    .slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-[#FAF8F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77716A] mb-8">
          <Link to="/" className="hover:text-[#25211E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/collections?category=${product.collection}`} className="hover:text-[#25211E]">
            {product.categoryLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#25211E] truncate">{product.name}</span>
        </nav>

        {/* Sticky Left Gallery + Sticky Right Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-[4/3] bg-[#F0EBE2] overflow-hidden border border-[#D8C3A0]/40 group">
              <SafeImage
                src={product.images[activeImageIndex] ?? product.images[0]}
                alt={`${product.name} view ${activeImageIndex + 1}`}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View gallery image ${idx + 1}`}
                  className={`aspect-[4/3] bg-[#F0EBE2] overflow-hidden border transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#25211E] ring-1 ring-[#25211E]'
                      : 'border-[#D8C3A0]/40 opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#D8C3A0]/45 p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-[#F0EBE2] pb-5">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89A65]">
                {product.categoryLabel}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#25211E] leading-tight">
                {language === 'ar' ? product.nameAr : product.name}
              </h1>
              <p className="text-2xl font-serif tabular-nums text-[#25211E] pt-1">
                {formatQAR(displayPrice, language)}
              </p>
            </div>

            <p className="text-sm text-[#77716A] leading-relaxed">{product.description}</p>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div className="space-y-2.5">
                <span className="text-xs tracking-[0.14em] uppercase text-[#25211E] block">
                  Metal &amp; Specification
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-3.5 py-2.5 text-xs border transition-colors text-start ${
                        activeVariant?.id === variant.id
                          ? 'border-[#25211E] bg-[#25211E] text-white'
                          : 'border-[#D8C3A0] bg-[#FAF8F4] text-[#25211E] hover:border-[#B89A65]'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
                {activeVariant && (
                  <p className="text-xs text-[#77716A] tabular-nums">
                    {activeVariant.purity} · Approx. {activeVariant.weightGrams} g ·{' '}
                    {activeVariant.inStock ? 'Available for Inquiry' : 'Made to Order'}
                  </p>
                )}
              </div>
            )}

            {/* Quantity & Primary Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#D8C3A0] bg-[#FAF8F4]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-3 text-[#77716A] hover:text-[#25211E]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm tabular-nums text-[#25211E]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3.5 py-3 text-[#77716A] hover:text-[#25211E]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, activeVariant?.id, quantity);
                    setIsCartOpen(true);
                  }}
                  className="flex-1 py-3.5 px-6 bg-[#B89A65] text-white text-xs tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-[#a68854] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{copy.addToBag}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="p-3.5 border border-[#D8C3A0] bg-white hover:border-[#25211E] transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      saved ? 'fill-[#B89A65] text-[#B89A65]' : 'text-[#25211E]'
                    }`}
                  />
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello AABHA by Gayathri, I am interested in ${product.name} (${
                    activeVariant?.name ?? 'Standard'
                  }) priced at ${formatQAR(displayPrice)}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 border border-[#25211E]/25 text-[#25211E] text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 hover:border-[#25211E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask Doha Concierge on WhatsApp</span>
              </a>
            </div>

            {/* Specifications */}
            <div className="pt-4 border-t border-[#F0EBE2] space-y-3">
              <h2 className="text-xs tracking-[0.16em] uppercase text-[#25211E] font-medium">
                Specifications
              </h2>
              <dl className="divide-y divide-[#F0EBE2] text-xs">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#77716A]">{spec.label}</dt>
                    <dd className="text-[#25211E] font-medium text-end">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Delivery & Qatar Advisory Notice */}
            <div className="pt-4 border-t border-[#F0EBE2] space-y-3 text-xs text-[#77716A]">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#B89A65] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#25211E] font-medium mb-0.5">
                    Qatar Delivery &amp; Handover
                  </p>
                  <p className="leading-relaxed">{product.deliveryNote}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#B89A65] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{SITE_CONFIG.policies.shippingNotice}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-16 border-t border-[#D8C3A0]/40">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
                Complementary Pieces
              </p>
              <h2 className="font-serif text-3xl text-[#25211E]">You May Also Cherish</h2>
            </div>
            <Link
              to="/collections"
              className="text-xs tracking-[0.14em] uppercase text-[#25211E] hover:text-[#B89A65]"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
};
