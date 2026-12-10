import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { UI_COPY } from '../../data/i18n';
import { formatQAR } from '../../utils/currency';
import { SafeImage } from '../common/SafeImage';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, language } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const copy = UI_COPY[language];

  useEffect(() => {
    if (!isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed)
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/collections?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-[#25211E]/45 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Jewellery"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF8F4] shadow-2xl border border-[#D8C3A0]/60 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs tracking-[0.16em] uppercase text-[#77716A]">
                Search AABHA Creations
              </span>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-[#77716A] hover:text-[#25211E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="relative flex items-center">
              <Search className="w-4 h-4 text-[#77716A] absolute start-3.5" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full bg-white border border-[#D8C3A0]/70 ps-10 pe-24 py-3 text-sm text-[#25211E] placeholder:text-[#77716A]/70 focus:outline-none focus:border-[#B89A65]"
              />
              <button
                type="submit"
                className="absolute end-1.5 px-4 py-1.5 bg-[#25211E] text-white text-xs tracking-wider uppercase hover:bg-[#B89A65] transition-colors"
              >
                Search
              </button>
            </form>

            <div className="mt-6">
              <p className="text-xs tracking-[0.12em] uppercase text-[#77716A] mb-3">
                {query.trim() ? 'Matching Creations' : 'Curated Highlights'}
              </p>

              {matches.length === 0 ? (
                <p className="text-sm text-[#77716A] py-6 text-center">
                  No pieces found matching &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate(`/product/${item.slug}`);
                      }}
                      className="flex items-center gap-3 p-2.5 bg-white border border-[#D8C3A0]/40 hover:border-[#B89A65] transition-colors text-start group"
                    >
                      <div className="w-14 h-14 bg-[#F0EBE2] shrink-0 overflow-hidden">
                        <SafeImage
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-base text-[#25211E] truncate">{item.name}</p>
                        <p className="text-xs text-[#77716A] tabular-nums">
                          {item.categoryLabel} · {formatQAR(item.priceQAR, language)}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#B89A65] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
