import { ROUTES } from './routes';

/** Primary navigation. Labels are i18n keys. */
export const MAIN_NAV = [
  { key: 'nav.home', to: ROUTES.home, end: true },
  { key: 'nav.gold', to: ROUTES.category('gold') },
  { key: 'nav.diamond', to: ROUTES.category('diamond') },
  { key: 'nav.silver', to: ROUTES.category('silver') },
  { key: 'nav.bridal', to: ROUTES.bridal },
  { key: 'nav.newArrivals', to: ROUTES.newArrivals },
  { key: 'nav.about', to: ROUTES.about },
  { key: 'nav.contact', to: ROUTES.contact },
];

export const FOOTER_NAV = {
  collections: [
    { key: 'nav.gold', to: ROUTES.category('gold') },
    { key: 'nav.diamond', to: ROUTES.category('diamond') },
    { key: 'nav.silver', to: ROUTES.category('silver') },
    { key: 'nav.temple', to: ROUTES.category('temple') },
    { key: 'nav.bridal', to: ROUTES.bridal },
    { key: 'nav.newArrivals', to: ROUTES.newArrivals },
  ],
  quickLinks: [
    { key: 'nav.allJewellery', to: ROUTES.allJewellery },
    { key: 'nav.about', to: ROUTES.about },
    { key: 'nav.craftsmanship', to: ROUTES.craftsmanship },
    { key: 'nav.wishlist', to: ROUTES.wishlist },
    { key: 'nav.contact', to: ROUTES.contact },
  ],
  support: [
    { key: 'nav.appointment', to: ROUTES.appointment },
    { key: 'nav.privacy', to: ROUTES.privacy },
    { key: 'nav.terms', to: ROUTES.terms },
  ],
};
