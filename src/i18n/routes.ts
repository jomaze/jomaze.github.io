export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'es';

export const LANG_LABEL: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
};

/**
 * Every page of the site, with its path in each language.
 * Spanish is the default language and lives at the root; English under /en/.
 */
export const ROUTES = {
  home: { es: '/', en: '/en/' },
  practice: { es: '/consultoria-filosofica/', en: '/en/philosophical-counselling/' },
  media: {
    es: '/filosofia-crianza-alfabetizacion-mediatica/',
    en: '/en/philosophy-parenting-media-literacy/',
  },
  about: { es: '/sobre-mi/', en: '/en/about/' },
  approach: { es: '/metodologia/', en: '/en/approach/' },
  workshops: { es: '/workshops/', en: '/en/workshops/' },
  fees: { es: '/tarifas/', en: '/en/fees/' },
  faq: { es: '/preguntas-frecuentes/', en: '/en/faq/' },
  contact: { es: '/reservas-contacto/', en: '/en/booking-contact/' },
  terms: { es: '/condiciones/', en: '/en/terms/' },
  recordings: { es: '/grabaciones/', en: '/en/recordings/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  impressum: { es: '/impressum/', en: '/en/impressum/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof ROUTES;

export const route = (key: PageKey, lang: Lang) => ROUTES[key][lang];
