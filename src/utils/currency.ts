import { Language } from '../types/jewellery';

/**
 * Formats prices in Qatari Riyal (QAR) using Intl.NumberFormat.
 * Keeps tabular alignment clean across product cards, drawers, and PDPs.
 */
export function formatQAR(amount: number, language: Language = 'en'): string {
  const formattedNumber = new Intl.NumberFormat(
    language === 'ar' ? 'ar-QA' : 'en-QA',
    {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }
  ).format(amount);

  return language === 'ar' ? `${formattedNumber} ر.ق` : `QAR ${formattedNumber}`;
}
