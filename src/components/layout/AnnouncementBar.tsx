import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { UI_COPY } from '../../data/i18n';
import { MARKET_COUNTRIES } from '../../data/siteConfig';
import { MarketCountryCode } from '../../types/jewellery';

export const AnnouncementBar: React.FC = () => {
  const { language, setLanguage, country, setCountry } = useStore();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#FAF8F4] border-b border-[#D8C3A0]/40 text-[#77716A] text-[11px] tracking-[0.14em] uppercase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <label htmlFor="header-country-select" className="sr-only">
            Select Market
          </label>
          <select
            id="header-country-select"
            value={country}
            onChange={(e) => setCountry(e.target.value as MarketCountryCode)}
            className="bg-transparent text-[11px] tracking-[0.12em] uppercase text-[#77716A] hover:text-[#25211E] focus:outline-none cursor-pointer"
          >
            {MARKET_COUNTRIES.map((m) => (
              <option key={m.code} value={m.code}>
                {language === 'ar' ? m.nameAr : m.name} ({m.currencyLabel})
              </option>
            ))}
          </select>
        </div>

        <p className="truncate text-center flex-1 font-normal text-[#77716A]">
          {UI_COPY[language].announcement}
        </p>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`transition-colors whitespace-nowrap ${
                language === 'en' ? 'text-[#25211E] font-semibold' : 'text-[#77716A] hover:text-[#25211E]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[#D8C3A0]">
              /
            </span>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`transition-colors whitespace-nowrap ${
                language === 'ar' ? 'text-[#25211E] font-semibold' : 'text-[#77716A] hover:text-[#25211E]'
              }`}
            >
              AR
            </button>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close announcement bar"
            className="text-[#77716A] hover:text-[#25211E] transition-colors p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
