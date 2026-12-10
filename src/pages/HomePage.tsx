import React from 'react';
import { motion } from 'motion/react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { BestSellersSection } from '../components/home/BestSellersSection';
import {
  BrandStorySection,
  EditorialBanner,
  WhyChooseSection,
} from '../components/home/BrandStoryAndEditorial';
import {
  InstagramGallerySection,
  NewsletterSection,
  TestimonialsSection,
} from '../components/home/CommunityAndNewsletter';

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'AABHA by Gayathri | Luxury Fine Jewellery in Qatar',
    'Discover timeless gold, diamond, and bridal fine jewellery crafted to celebrate your unique beauty in Qatar.'
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <FeaturedCollections />
      <BestSellersSection />
      <BrandStorySection />
      <EditorialBanner />
      <WhyChooseSection />
      <TestimonialsSection />
      <InstagramGallerySection />
      <NewsletterSection />
    </motion.div>
  );
};
