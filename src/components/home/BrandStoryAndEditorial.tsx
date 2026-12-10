import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES, WHY_CHOOSE_PILLARS } from '../../data/catalog';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SafeImage } from '../common/SafeImage';

export const BrandStorySection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 bg-[#F0EBE2] overflow-hidden min-h-[360px]">
            <SafeImage
              src={IMAGES.bridalChoker}
              alt="Intricate AABHA by Gayathri gold and pearl bridal craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
            <div className="flex items-center gap-4">
              <SafeImage
                src={SITE_CONFIG.logoPath}
                alt="AABHA by Gayathri Emblem"
                className="w-16 h-16 object-contain mix-blend-multiply"
              />
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
                  Our Heritage &amp; Vision
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
                  AABHA by Gayathri
                </h2>
              </div>
            </div>

            <p className="text-base text-[#25211E]/90 leading-relaxed">
              Rooted in the quiet grace of fine adornment, AABHA by Gayathri brings together
              refined craftsmanship, sculptural goldwork, and luminous gemstones crafted to
              honour individuality.
            </p>

            <p className="text-sm text-[#77716A] leading-relaxed">
              Every necklace, bangle, and bridal heirloom is conceived for discerning women in
              Qatar who value enduring elegance over fleeting trends—pieces meant to be worn with
              ease today and treasured for generations.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-block px-7 py-3.5 bg-[#25211E] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#B89A65] transition-colors"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const EditorialBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#25211E] min-h-[440px] lg:min-h-[520px] flex items-center">
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.editorialLifestyle}
          alt="A Little Sparkle. A Lifetime of Memories. Editorial lifestyle photography"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#25211E]/80 via-[#25211E]/55 to-[#25211E]/25"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-xl space-y-5 text-white">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#D8C3A0]">
            Editorial Showcase · Qatar
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.15]">
            A Little Sparkle. A Lifetime of Memories.
          </h2>
          <p className="text-sm sm:text-base text-[#FAF8F4]/85 leading-relaxed">
            From intimate daily rituals to luminous milestone celebrations, discover fine
            creations proportioned to move effortlessly with you.
          </p>
          <div className="pt-2">
            <Link
              to="/collections?category=bridal-collection"
              className="inline-block px-7 py-3.5 bg-[#B89A65] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#a68854] transition-colors"
            >
              Explore Bridal &amp; Occasion
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F0EBE2]/60 border-b border-[#D8C3A0]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-12 space-y-2">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
            The AABHA Standard
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
            Why Choose AABHA
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="pt-6 border-t border-[#D8C3A0] space-y-3"
            >
              <span className="font-serif text-2xl text-[#B89A65] block">
                {pillar.number}.
              </span>
              <h3 className="font-serif text-xl text-[#25211E]">{pillar.title}</h3>
              <p className="text-sm text-[#77716A] leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
