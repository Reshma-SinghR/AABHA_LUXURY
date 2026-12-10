import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { IMAGES } from '../../data/catalog';
import { UI_COPY } from '../../data/i18n';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../common/SafeImage';

export const HeroSection: React.FC = () => {
  const { language } = useStore();
  const copy = UI_COPY[language];

  return (
    <section className="relative overflow-hidden bg-[#FAF8F4] min-h-[76vh] sm:min-h-[82vh] flex items-center justify-center">
      {/* Full-width luminous jewellery backdrop */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroPearlGold}
          alt="AABHA by Gayathri 18k gold and luminous pearl necklace"
          loading="eager"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Soft warm-ivory radial veil matching the reference luxury aesthetic & ensuring >7:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/88 via-[#FAF8F4]/78 to-[#FAF8F4]/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,248,244,0.86)_0%,rgba(250,248,244,0.35)_70%)]"
        />
      </div>

      {/* Centered Editorial Focal Anchor */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#77716A]">
            {copy.heroEyebrow}
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] font-normal text-[#25211E] leading-[1.08] tracking-tight">
            {copy.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-[#5e5852] max-w-xl mx-auto leading-relaxed">
            {copy.heroSubtitle}
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/collections"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#B89A65] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#a68854] transition-colors shadow-xs whitespace-nowrap"
            >
              {copy.exploreCollection}
            </Link>
            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-3.5 bg-white/75 backdrop-blur-xs border border-[#D8C3A0] text-[#77716A] hover:text-[#25211E] hover:border-[#25211E] text-xs tracking-[0.16em] uppercase transition-colors whitespace-nowrap"
            >
              {copy.discoverStory}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
