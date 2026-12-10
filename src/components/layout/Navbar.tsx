import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { UI_COPY } from '../../data/i18n';
import { MARKET_COUNTRIES, SITE_CONFIG } from '../../data/siteConfig';
import { MarketCountryCode } from '../../types/jewellery';
import { SafeImage } from '../common/SafeImage';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    language,
    setLanguage,
    country,
    setCountry,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const copy = UI_COPY[language];

  const navItems = [
    { to: '/', label: copy.navHome },
    { to: '/collections', label: copy.navCollections },
    { to: '/jewellery', label: copy.navJewellery },
    { to: '/about', label: copy.navAbout },
    { to: '/contact', label: copy.navContact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#D8C3A0]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Crest */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A65]"
          aria-label={SITE_CONFIG.brandFullName}
        >
          <SafeImage
            src={SITE_CONFIG.logoPath}
            alt="AABHA by Gayathri Logo"
            loading="eager"
            className="h-9 w-9 object-contain mix-blend-multiply"
          />
          <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-medium text-[#25211E] uppercase">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.06em] text-[#77716A]"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#25211E] ${
                  isActive
                    ? 'text-[#25211E] font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#B89A65]'
                    : ''
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Interactive Boutique Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search jewellery"
            className="p-2.5 text-[#25211E] hover:text-[#B89A65] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A65]"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.5]" />
          </button>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            aria-label={`Open wishlist (${wishlist.length} saved)`}
            className="relative p-2.5 text-[#25211E] hover:text-[#B89A65] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A65]"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.5]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 end-1 text-[10px] font-medium tabular-nums text-[#B89A65]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative p-2.5 text-[#25211E] hover:text-[#B89A65] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A65]"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute top-1 end-0.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-[#25211E] text-white text-[10px] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 text-[#25211E] hover:text-[#B89A65] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#FAF8F4] border-t border-[#D8C3A0]/40"
          >
            <nav aria-label="Mobile navigation" className="px-6 py-5 flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-1.5 text-base font-serif tracking-wide transition-colors ${
                      isActive ? 'text-[#B89A65] font-medium' : 'text-[#25211E]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-4 mt-2 border-t border-[#D8C3A0]/40 flex flex-wrap items-center justify-between gap-4 text-xs text-[#77716A]">
                <select
                  aria-label="Select Market"
                  value={country}
                  onChange={(e) => setCountry(e.target.value as MarketCountryCode)}
                  className="bg-white border border-[#D8C3A0]/60 px-3 py-2 text-[#25211E]"
                >
                  {MARKET_COUNTRIES.map((m) => (
                    <option key={m.code} value={m.code}>
                      {language === 'ar' ? m.nameAr : m.name} ({m.currencyLabel})
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-2 border ${
                      language === 'en'
                        ? 'border-[#25211E] bg-[#25211E] text-white'
                        : 'border-[#D8C3A0]/60 text-[#25211E]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('ar')}
                    className={`px-3 py-2 border ${
                      language === 'ar'
                        ? 'border-[#25211E] bg-[#25211E] text-white'
                        : 'border-[#D8C3A0]/60 text-[#25211E]'
                    }`}
                  >
                    العربية
                  </button>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
