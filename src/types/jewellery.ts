export type CollectionSlug =
  | 'gold-jewellery'
  | 'diamond-jewellery'
  | 'bridal-collection'
  | 'everyday-elegance'
  | 'traditional-jewellery'
  | 'contemporary-designs';

export type Language = 'en' | 'ar';

export type MarketCountryCode = 'QA' | 'AE' | 'SA' | 'KW' | 'BH' | 'OM';

export interface MarketCountry {
  code: MarketCountryCode;
  name: string;
  nameAr: string;
  currencyLabel: string;
  isDefault?: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  finish: string;
  purity: string;
  weightGrams: number;
  priceQAR: number;
  inStock: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  collection: CollectionSlug;
  categoryLabel: string;
  categoryLabelAr: string;
  priceQAR: number;
  shortDescription: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  specifications: ProductSpecification[];
  deliveryNote: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  createdAt: string;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  titleAr: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientLocation: string;
  collectionPurchased: string;
  quote: string;
}

export interface GalleryPost {
  id: string;
  image: string;
  caption: string;
  linkedProductSlug: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}
