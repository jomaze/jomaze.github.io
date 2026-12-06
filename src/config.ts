/**
 * Site-wide settings. Change values here, not in the pages.
 */
export const SITE = {
  name: 'Jomaze',
  /** Public URL. Switch to 'https://jomaze.de' once the custom domain points here. */
  url: 'https://jomaze.github.io',
  person: 'Josefina Mata Zetina',
  email: 'josefinamatazetina@gmail.com',
  locality: 'Wolfratshausen',
  region: 'Bayern',
  country: 'DE',
  /**
   * Setmore (or other) booking page. While empty, booking buttons open an
   * email to Josefina instead.
   */
  bookingUrl: '',
  /**
   * Draft mode: pages carry `noindex`, robots.txt blocks crawlers and the
   * legal pages show a "pending legal review" note. Set to false only once
   * the Impressum, privacy policy, terms and fees have been completed and
   * reviewed (see README).
   */
  draft: true,
} as const;
