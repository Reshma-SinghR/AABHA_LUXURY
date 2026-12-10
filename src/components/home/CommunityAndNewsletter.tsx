import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { GALLERY_POSTS, TESTIMONIALS } from '../../data/catalog';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../common/SafeImage';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
            Client Stories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
            Cherished Across Doha
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="p-8 bg-[#FAF8F4] border border-[#D8C3A0]/45 flex flex-col justify-between space-y-6"
            >
              <p className="font-serif text-lg sm:text-xl text-[#25211E] leading-relaxed italic">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="pt-4 border-t border-[#D8C3A0]/40 space-y-0.5">
                <p className="text-sm font-medium text-[#25211E]">{item.clientName}</p>
                <p className="text-xs text-[#77716A]">
                  {item.clientLocation} · {item.collectionPurchased}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export const InstagramGallerySection: React.FC = () => {
  return (
    <section className="py-20 bg-[#FAF8F4] border-t border-[#D8C3A0]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
              Journal &amp; Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
              Styled by AABHA
            </h2>
          </div>

          <a
            href={SITE_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#25211E] hover:text-[#B89A65] transition-colors"
          >
            <Instagram className="w-4 h-4 stroke-[1.5]" />
            <span>Follow {SITE_CONFIG.contact.instagramHandle}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {GALLERY_POSTS.map((post) => (
            <Link
              key={post.id}
              to={`/product/${post.linkedProductSlug}`}
              className="group relative aspect-square bg-[#F0EBE2] overflow-hidden block"
            >
              <SafeImage
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#25211E]/75 via-[#25211E]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-xs text-[#FAF8F4] leading-snug">{post.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const NewsletterSection: React.FC = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Thank you for joining the AABHA private journal.', 'success');
  };

  return (
    <section className="py-20 bg-[#FFFFFF] border-t border-[#D8C3A0]/40">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
          Private Invitations
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#25211E]">
          Join the AABHA Journal
        </h2>
        <p className="text-sm text-[#77716A] leading-relaxed">
          Receive early previews of new gold and bridal releases, private Doha trunk show
          invitations, and care notes.
        </p>

        {subscribed ? (
          <div className="p-4 bg-[#FAF8F4] border border-[#B89A65]/40 text-sm text-[#25211E]">
            Thank you. Your email has been noted for AABHA by Gayathri updates.
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-2 max-w-md mx-auto space-y-2">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email address"
                className="flex-1 bg-[#FAF8F4] border border-[#D8C3A0]/70 px-4 py-3 text-sm text-[#25211E] placeholder:text-[#77716A] focus:outline-none focus:border-[#B89A65]"
              />
              <button
                type="submit"
                className="px-7 py-3 bg-[#25211E] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#B89A65] transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
            {error && <p className="text-xs text-rose-700 text-start">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
};
