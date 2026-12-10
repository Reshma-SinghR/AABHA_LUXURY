import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { IMAGES } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SafeImage } from '../components/common/SafeImage';

export const AboutPage: React.FC = () => {
  useDocumentTitle(
    'About Us | AABHA by Gayathri',
    'Discover the philosophy, design inspiration, and fine craftsmanship behind AABHA by Gayathri in Qatar.'
  );

  const values = [
    {
      title: 'Timeless Restraint',
      text: 'We design jewellery that whispers luxury—balancing refined proportions, clean lines, and luminous surfaces that remain relevant decade after decade.',
    },
    {
      title: 'Artisanal Integrity',
      text: 'Every gold and diamond piece reflects careful attention to setting security, smooth inner finishes, and enduring wearability.',
    },
    {
      title: 'Personal Resonance',
      text: 'Jewellery marks life’s quiet joys and grand milestones alike. Our Doha client experience honours each wearer’s personal story.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="bg-[#FAF8F4]"
    >
      {/* Editorial Intro */}
      <section className="py-16 sm:py-24 border-b border-[#D8C3A0]/40 bg-[#F0EBE2]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <SafeImage
            src={SITE_CONFIG.logoPath}
            alt="AABHA by Gayathri Official Emblem"
            loading="eager"
            className="w-28 h-28 mx-auto object-contain mix-blend-multiply"
          />
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#B89A65]">
            The Maison · Qatar
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#25211E] leading-[1.12]">
            A Celebration of Quiet Radiance &amp; Timeless Adornment
          </h1>
          <p className="text-base text-[#77716A] max-w-2xl mx-auto leading-relaxed">
            Welcome to AABHA by Gayathri. Conceived as a sanctuary for refined gold, diamond, and
            bridal jewellery in Qatar, our brand celebrates grace, poise, and enduring beauty.
          </p>
        </div>
      </section>

      {/* Brand Philosophy & Inspiration (Editable Story Placeholder) */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 bg-[#F0EBE2] overflow-hidden min-h-[380px]">
            <SafeImage
              src={IMAGES.editorialLifestyle}
              alt="AABHA by Gayathri editorial portrait"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
                Brand Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
                Rooted in Craft, Styled for Today
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
              The word <em>Aabha</em> evokes natural light and inner glow. Our philosophy centres on
              creating fine jewellery that complements the wearer rather than overpowering her—pieces
              with fluid ergonomics, balanced weight, and luminous gold tones.
            </p>

            <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
              Drawing inspiration from architectural harmony, heirloom South Asian filigree, and the
              warm light of Doha, our collections bridge ceremonial tradition and effortless
              contemporary elegance.
            </p>

            <div className="p-5 bg-[#F0EBE2]/70 border border-[#D8C3A0]/50 text-xs text-[#77716A] leading-relaxed">
              <strong className="text-[#25211E] font-medium block mb-1">
                Editorial Story Note (Editable Section)
              </strong>
              This narrative section is structured for verified brand heritage, founder message
              from Gayathri, and official atelier milestones once finalized by the brand team.
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Showcase */}
      <section className="py-20 bg-[#FFFFFF] border-y border-[#D8C3A0]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
              Jewellery Craftsmanship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
              Precision in Every Detail
            </h2>
            <p className="text-sm text-[#77716A] leading-relaxed">
              From hand-planished 22k gold cuffs to delicate 18k diamond settings, every stage of
              finishing prioritises structural longevity, smooth clasps, and radiant surface clarity.
            </p>
            <p className="text-sm text-[#77716A] leading-relaxed">
              Whether selecting an everyday diamond pendant or commissioning a bridal suite, every
              creation undergoes thoughtful inspection before reaching your hands.
            </p>
            <div className="pt-2">
              <Link
                to="/collections"
                className="inline-block px-7 py-3.5 bg-[#B89A65] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#a68854] transition-colors"
              >
                Explore Our Creations
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6 order-1 lg:order-2">
            <div className="aspect-[4/3] bg-[#F0EBE2] overflow-hidden">
              <SafeImage
                src={IMAGES.goldBangles}
                alt="Handcrafted 22k gold filigree and hammered cuff"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] bg-[#F0EBE2] overflow-hidden">
              <SafeImage
                src={IMAGES.diamondPendant}
                alt="Precision set diamond solitaire pendant"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-12 space-y-2">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">Our Values</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
              Guided by Poise &amp; Purpose
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, i) => (
              <div key={val.title} className="p-8 bg-white border border-[#D8C3A0]/45 space-y-3">
                <span className="font-serif text-2xl text-[#B89A65]">0{i + 1}.</span>
                <h3 className="font-serif text-2xl text-[#25211E]">{val.title}</h3>
                <p className="text-sm text-[#77716A] leading-relaxed">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
