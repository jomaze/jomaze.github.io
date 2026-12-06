import { es } from './copy.es';
import { en } from './copy.en';
import type { Lang } from './routes';
import { SITE } from '../config';

export const COPY = { es, en } as const;
export const t = (lang: Lang) => COPY[lang];

/** Where booking buttons go: the booking page once configured, otherwise an email. */
export const bookingHref = (lang: Lang) =>
  SITE.bookingUrl ||
  `mailto:${SITE.email}?subject=${encodeURIComponent(`Jomaze · ${COPY[lang].bookingMailSubject}`)}`;

export const mailHref = () => `mailto:${SITE.email}`;
