import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COLLECTIONS } from '../../data/catalog';
import { UI_COPY } from '../../data/i18n';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../common/SafeImage';

export const FeaturedCollections: React.FC = () => {
  const { language } = useStore();
  const copy = UI_COPY[language];

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
              The Collections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
              {copy.featuredCollectionsTitle}
            </h2>
            <p className="text-sm text-[#77716A] leading-relaxed">
              {copy.featuredCollectionsSubtitle}
            </p>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#25211E] hover:text-[#B89A65] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/collections?category=${col.slug}`}
                className="group block bg-white border border-[#D8C3A0]/35 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-18px_rgba(37,33,30,0.16)]"
              >
                <div className="aspect-[4/3] bg-[#F0EBE2] overflow-hidden">
                  <SafeImage
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 space-y-1.5">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#77716A]">
                    {col.subtitle}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl text-[#25211E] group-hover:text-[#B89A65] transition-colors">
                      {language === 'ar' ? col.titleAr : col.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#B89A65] opacity-70 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-[#77716A] leading-relaxed line-clamp-2 pt-1">
                    {col.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
