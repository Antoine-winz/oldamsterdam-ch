import { Language } from './i18n';

/**
 * Liens vers le site principal de la marque.
 * - EN, FR, IT : oldamsterdam.com (pas de version française ni italienne)
 * - DE : oldamsterdam.de, dont les adresses sont en allemand
 *
 * Une page absente de la version allemande renvoie vers oldamsterdam.com
 * (aujourd'hui, seulement l'article sur les World Cheese Awards).
 * Adresses contrôlées le 22.12.2026.
 */
const COM = 'https://oldamsterdam.com';
const DE = 'https://oldamsterdam.de';

// Pages déplacées sur oldamsterdam.com (ancienne adresse -> nouvelle).
const COM_MOVED: Record<string, string> = {
  '/old-amsterdam-classic-wedges/': '/product-range/classic-wheel/',
  '/old-amsterdam-in-slices/': '/product-range/classic-wheel/',
  '/product-category/gift-boxes/': '/category/gift-boxes/',
  '/product-category/cheese/': '/category/individual-cheeses/',
  '/product-category/accessories/': '/category/accessories/',
  '/shipping-delivery-payment-methods/': '/shipping-payment-and-returns/',
  '/refund_returns/': '/refund-and-returns/',
  '/privacy-policy/': '/privacy-statement/',
};

// Même page sur oldamsterdam.de.
const DE_PATHS: Record<string, string> = {
  '/': '/',
  '/giftshop/': '/giftshop/',
  '/about-old-amsterdam/': '/ueber-old-amsterdam/',
  '/product-range/': '/sortiment/',
  '/recipes/': '/rezepte/',
  '/news/': '/aktuelles/',
  '/cheese-tasting/': '/kaeseverkostung/',
  '/business/': '/fur-unternehmen/',
  '/cheese-stores/': '/cheese-stores/',
  '/contact/': '/kontakt/',
  '/frequently-asked-questions/': '/haufig-gestellte-fragen/',
  '/general-terms-and-conditions/': '/allgemeine-geschaeftsbedingungen/',
  '/my-account/': '/mein-konto/',
  '/my-account/orders/': '/mein-konto/orders/',
  '/old-amsterdam-classic-wedges/': '/sortiment/stuck/',
  '/old-amsterdam-in-slices/': '/sortiment/das-original/',
  '/product-category/gift-boxes/': '/kategorie/geschenkboxen/',
  // Pas de page identique en allemand : la plus proche.
  '/product-category/cheese/': '/sortiment/',
  '/product-category/accessories/': '/giftshop/',
  '/shipping-delivery-payment-methods/': '/versand-lieferung-zahlung/',
  '/refund_returns/': '/rueckerstattungs-und-rueckgabebedingungen/',
  '/privacy-policy/': '/datenschutzerklaerung/',
};

export function getLocalizedUrl(url: string, language: Language): string {
  if (!url.startsWith(`${COM}/`)) return url;
  const path = url.slice(COM.length);
  if (language === 'de' && DE_PATHS[path]) return DE + DE_PATHS[path];
  return COM + (COM_MOVED[path] ?? path);
}
