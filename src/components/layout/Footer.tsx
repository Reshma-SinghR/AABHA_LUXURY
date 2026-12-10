import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { COLLECTIONS } from '../../data/catalog';
import { buildWhatsAppUrl, MARKET_COUNTRIES, SITE_CONFIG } from '../../data/siteConfig';
import { useStore } from '../../context/StoreContext';
import { MarketCountryCode } from '../../types/jewellery';
import { SafeImage } from '../common/SafeImage';

export const Footer: React.FC = () => {
  const { language, setLanguage, country, setCountry } = useStore();

  return (
    <footer className="bg-[#F0EBE2] border-t border-[#D8C3A0]/50 text-[#25211E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <SafeImage
                src={SITE_CONFIG.logoPath}
                alt="AABHA by Gayathri Emblem"
                className="w-16 h-16 object-contain mix-blend-multiply"
              />
              <div>
                <p className="font-serif text-2xl tracking-[0.2em] uppercase text-[#25211E]">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#77716A]">
                  by Gayathri · Qatar
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#77716A] leading-relaxed max-w-sm">
              Fine gold, diamond, and bridal jewellery crafted to celebrate individuality and
              timeless elegance across Qatar and the region.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(
                  'Hello AABHA by Gayathri, I would like to inquire about your fine jewellery collection.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#25211E] hover:text-[#B89A65] transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                <span>WhatsApp Concierge</span>
              </a>
              <span aria-hidden="true" className="text-[#D8C3A0]">
                ·
              </span>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#25211E] hover:text-[#B89A65] transition-colors"
              >
                <Instagram className="w-4 h-4 stroke-[1.5]" />
                <span>{SITE_CONFIG.contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Collections Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg tracking-wide text-[#25211E]">Collections</h3>
            <ul className="space-y-2.5 text-sm text-[#77716A]">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    to={`/collections?category=${col.slug}`}
                    className="hover:text-[#25211E] transition-colors"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg tracking-wide text-[#25211E]">The Maison</h3>
            <ul className="space-y-2.5 text-sm text-[#77716A]">
              <li>
                <Link to="/collections" className="hover:text-[#25211E] transition-colors">
                  All Jewellery
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#25211E] transition-colors">
                  About AABHA
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#25211E] transition-colors">
                  Private Appointments
                </Link>
              </li>
              <li>
                <Link to="/contact#policies" className="hover:text-[#25211E] transition-colors">
                  Delivery &amp; Care Policies
                </Link>
              </li>
            </ul>
          </div>

          {/* Qatar Boutique & Preferences */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg tracking-wide text-[#25211E]">Doha Concierge</h3>
            <div className="space-y-2 text-sm text-[#77716A]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B89A65] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}
                </span>
              </p>
              <p className="text-xs">{SITE_CONFIG.contact.phonePlaceholder}</p>
              <p className="text-xs">{SITE_CONFIG.contact.emailPlaceholder}</p>
            </div>

            <div className="pt-2 space-y-2.5">
              <div className="flex items-center gap-2">
                <label htmlFor="footer-country" className="text-xs text-[#77716A]">
                  Region:
                </label>
                <select
                  id="footer-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value as MarketCountryCode)}
                  className="bg-[#FAF8F4] border border-[#D8C3A0]/70 px-2.5 py-1.5 text-xs text-[#25211E] focus:outline-none focus:border-[#B89A65]"
                >
                  {MARKET_COUNTRIES.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.name} ({m.currencyLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#77716A]">
                <span>Language:</span>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 transition-colors ${
                    language === 'en'
                      ? 'bg-[#25211E] text-white'
                      : 'bg-[#FAF8F4] text-[#25211E] hover:bg-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ar')}
                  className={`px-2 py-1 transition-colors ${
                    language === 'ar'
                      ? 'bg-[#25211E] text-white'
                      : 'bg-[#FAF8F4] text-[#25211E] hover:bg-white'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#D8C3A0]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77716A]">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandFullName}. All rights reserved ·
            State of Qatar.
          </p>
          <p className="text-center sm:text-end max-w-md">
            {SITE_CONFIG.policies.shippingNotice}
          </p>
        </div>
      </div>
    </footer>
  );
};
