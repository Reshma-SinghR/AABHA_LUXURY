import { Language } from '../types/jewellery';

interface Dictionary {
  announcement: string;
  navHome: string;
  navCollections: string;
  navJewellery: string;
  navAbout: string;
  navContact: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  exploreCollection: string;
  discoverStory: string;
  featuredCollectionsTitle: string;
  featuredCollectionsSubtitle: string;
  bestSellersTitle: string;
  bestSellersSubtitle: string;
  viewAll: string;
  viewDetails: string;
  quickView: string;
  addToBag: string;
  addedToBag: string;
  wishlist: string;
  shoppingBag: string;
  subtotal: string;
  emptyBag: string;
  emptyWishlist: string;
  searchPlaceholder: string;
}

export const UI_COPY: Record<Language, Dictionary> = {
  en: {
    announcement: 'Welcome to AABHA by Gayathri · Discover timeless elegance in Qatar',
    navHome: 'Home',
    navCollections: 'Collections',
    navJewellery: 'Jewellery',
    navAbout: 'About Us',
    navContact: 'Contact',
    heroEyebrow: 'AABHA by Gayathri · Doha, Qatar',
    heroTitle: 'Where Elegance Meets Eternity.',
    heroSubtitle: 'Discover timeless jewellery designed to celebrate your unique beauty.',
    exploreCollection: 'Explore Collection',
    discoverStory: 'Discover Our Story',
    featuredCollectionsTitle: 'Curated Collections',
    featuredCollectionsSubtitle: 'Six signature expressions of gold, diamond, and heirloom artistry.',
    bestSellersTitle: 'Signature Pieces',
    bestSellersSubtitle: 'Our most sought-after creations, crafted with enduring grace.',
    viewAll: 'View All Jewellery',
    viewDetails: 'View Details',
    quickView: 'Quick View',
    addToBag: 'Add to Bag',
    addedToBag: 'Added to your bag',
    wishlist: 'Wishlist',
    shoppingBag: 'Shopping Bag',
    subtotal: 'Subtotal',
    emptyBag: 'Your shopping bag is currently empty.',
    emptyWishlist: 'Your wishlist awaits your favourite pieces.',
    searchPlaceholder: 'Search necklaces, bangles, bridal pieces...',
  },
  ar: {
    announcement: 'مرحباً بكم في آبها باي غاياثري · اكتشفوا الأناقة الخالدة في قطر',
    navHome: 'الرئيسية',
    navCollections: 'المجموعات',
    navJewellery: 'المجوهرات',
    navAbout: 'قصتنا',
    navContact: 'تواصل معنا',
    heroEyebrow: 'آبها باي غاياثري · الدوحة، قطر',
    heroTitle: 'حيث تلتقي الأناقة بالأبدية.',
    heroSubtitle: 'اكتشفي مجوهرات خالدة صُممت للاحتفاء بجمالك الفريد.',
    exploreCollection: 'استكشفي المجموعة',
    discoverStory: 'اكتشفي قصتنا',
    featuredCollectionsTitle: 'مجموعات مختارة',
    featuredCollectionsSubtitle: 'ستة تعبيرات مميزة من الذهب والألماس وفن التراث.',
    bestSellersTitle: 'القطع الأكثر طلباً',
    bestSellersSubtitle: 'إبداعاتنا المفضلة المصاغة بأعلى درجات الإتقان.',
    viewAll: 'عرض جميع المجوهرات',
    viewDetails: 'عرض التفاصيل',
    quickView: 'معاينة سريعة',
    addToBag: 'أضيفي إلى الحقيبة',
    addedToBag: 'تمت الإضافة إلى الحقيبة',
    wishlist: 'المفضلة',
    shoppingBag: 'حقيبة التسوق',
    subtotal: 'المجموع الفرعي',
    emptyBag: 'حقيبة التسوق فارغة حالياً.',
    emptyWishlist: 'قائمة المفضلة بانتظار اختياراتك.',
    searchPlaceholder: 'ابحثي عن العقود، الأساور، مجوهرات الزفاف...',
  },
};
