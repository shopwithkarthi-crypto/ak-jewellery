/** Central route builders so URLs stay consistent and SEO-friendly. */
export const ROUTES = {
  home: '/',
  allJewellery: '/jewellery',
  category: (slug) => `/jewellery/${slug}`,
  collection: (slug) => `/collections/${slug}`,
  product: (slug) => `/product/${slug}`,
  newArrivals: '/new-arrivals',
  bridal: '/bridal',
  craftsmanship: '/craftsmanship',
  about: '/about',
  contact: '/contact',
  appointment: '/book-appointment',
  wishlist: '/wishlist',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
};
