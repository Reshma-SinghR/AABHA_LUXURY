import { MarketCountry } from '../types/jewellery';

/**
 * Editable boutique configuration for AABHA by Gayathri (Qatar).
 * Replace placeholder contact details, social handles, and delivery policies
 * once final verified business details are confirmed.
 */
export const SITE_CONFIG = {
  brandName: 'AABHA',
  brandFullName: 'AABHA by Gayathri',
  logoPath: '/assets/aistudio/aabha_e72e0a1e.jpg',
  defaultMarket: 'Qatar',
  currencyCode: 'QAR',
  contact: {
    phonePlaceholder: '+974 0000 0000 (Placeholder — Update with Boutique Phone)',
    whatsappNumberRaw: '97400000000',
    whatsappDisplay: '+974 0000 0000',
    emailPlaceholder: 'concierge@aabha-placeholder.qa',
    addressLine1: 'Boutique Address Placeholder, Doha',
    addressLine2: 'State of Qatar',
    hoursPlaceholder: 'Saturday – Thursday · Appointment Hours Editable',
    instagramHandle: '@aabha.qatar',
    instagramUrl: 'https://instagram.com',
  },
  policies: {
    shippingNotice:
      'Delivery timelines, courier coverage across Doha and Qatar, and complimentary insured dispatch thresholds are editable and confirmed at concierge inquiry.',
    paymentNotice:
      'This storefront showcase prepares your selection for personal boutique inquiry. Online payment gateways and live inventory synchronization will be connected in the next phase.',
    returnsNotice:
      'Exchange, resizing, and care policies are tailored per collection and confirmed by our Doha client advisory team prior to order finalisation.',
  },
} as const;

export const MARKET_COUNTRIES: MarketCountry[] = [
  { code: 'QA', name: 'Qatar', nameAr: 'قطر', currencyLabel: 'QAR', isDefault: true },
  { code: 'AE', name: 'United Arab Emirates', nameAr: 'الإمارات', currencyLabel: 'QAR (Ref)' },
  { code: 'SA', name: 'Saudi Arabia', nameAr: 'السعودية', currencyLabel: 'QAR (Ref)' },
  { code: 'KW', name: 'Kuwait', nameAr: 'الكويت', currencyLabel: 'QAR (Ref)' },
  { code: 'BH', name: 'Bahrain', nameAr: 'البحرين', currencyLabel: 'QAR (Ref)' },
  { code: 'OM', name: 'Oman', nameAr: 'عُمان', currencyLabel: 'QAR (Ref)' },
];

export function buildWhatsAppUrl(customMessage: string): string {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumberRaw}?text=${encoded}`;
}
